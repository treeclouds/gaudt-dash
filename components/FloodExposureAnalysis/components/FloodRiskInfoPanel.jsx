import { useMemo, useState } from "react";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import { CustomTooltip } from "../../../utils/formatter";
import {
  TRANSIT_MODE_COLORS,
  getTransitMode,
  ROUTE_NAME_ALIASES,
  ROUTE_LEGEND_COLORS,
  getRouteLegendColor,
  DEFAULT_RAIL_COLOR,
  RISK_LEVEL_COLORS,
} from "../constants";
import {
  PanelWrapper,
  Section,
  SectionTitleBar,
  SectionTitle,
  SectionTitleBlue,
  SectionBody,
  StatGrid,
  StatCard,
  StatLabel,
  StatValue,
  LineRow,
  LineSwatch,
  LineName,
  LineBarTrack,
  LineBarFill,
  LineScore,
  StatsList,
  StatsRow,
  StatsLabel,
  StatsValue,
  StationProfileDistance,
  StationProfileHeader,
  StationProfileName,
  HazardBadge,
  ProfileGrid,
  ProfileItem,
  ProfileLabel,
  ProfileValue,
  ProfileLoadingChip,
  ProfileSpinner,
  EmptyText,
  WeatherGrid,
  WeatherCell,
  WeatherBarTrack,
  WeatherBarFill,
  WeatherValue,
  WeatherLabel,
  VeryHighBanner,
  ExtremesSection,
  ExtremeRow,
  ExtremeLabel,
  ExtremeValue,
  ExtremeLineName,
  Tabs,
  Tab,
  PanelTable,
  PanelTh,
  PanelTd,
  PanelTableRank,
  PanelTableValue,
  EllipsisCell,
  TooltipLegendContainer,
  TooltipLegend,
  TooltipLegendRow,
  TooltipLegendSwatch,
  TooltipLegendBody,
  TooltipLegendNameRow,
  TooltipLegendNameText,
  TooltipLegendRange,
  TooltipLegendDesc,
  SectionAction,
  ResetButton,
  ClickableRow,
  TooltipLegendTitle,
  TransferHeading,
  TransferGrid,
  TransferCell,
  TransferBarTrack,
  TransferBarFill,
  TransferValue,
  TransferCode,
  TransferLegend,
  TransferLegendItem,
  TransferLegendSwatch,
  TransferLegendName,
  TransferNote,
} from "./element";

const fmt3 = (n) => (typeof n === "number" ? n.toFixed(3) : n);
const fmtNum = (n) => (typeof n === "number" ? n.toLocaleString() : "—");

const HAZARD_INFO =
  "Hazard Index shows how likely an area is to experience flooding and how severe the flooding could be. It considers factors such as rainfall, land elevation, and nearby rivers to help identify areas that may be at greater flood risk.";

const EXPOSURE_INFO =
  "Exposure Index measures how many people, facilities, and transportation assets are located in areas that could be affected by flooding. A higher score indicates that more people and important infrastructure may be exposed to potential flood impacts.";

const SCORE_BY_LINE_INFO =
  "Average exposure score per transit line, sorted descending. Bar length is proportional to the highest-scoring line.";

const TOP5_INFO =
  "Top stations and lines ranked by exposure. The Station tab lists the 5 highest-scoring stops (very_high level). The Line tab breaks down how many very_high stations sit on each transit line.";

const PROFILE_INFO =
  "Exposure breakdown for the clicked station within the buffer radius. The badge shows the station's exposure level; the box shows the raw exposure score that level is derived from. Hazard and vulnerability fields apply to integrated views only.";

const WEATHER_INFO =
  "Long-term annual weather summary used to characterise the flood-prone climate of this city. Average rainfall, total rainy days, and peak single-event precipitation are aggregated from historical observations.";

const RIDERSHIP_INFO =
  "Annual ridership per transit line. Rows come pre-sorted from the BE (highest first). route_id is the short token the BE uses; route_name is the human-readable name. total_transfer is the count of stations on the line that act as transfer points to other lines.";

const TRANSFER_INFO =
  "Per-line count of transfer stations (stops that connect to another line). Bar height is normalised to the line with the most transfers; the legend underneath maps each colour back to its line name.";

const WEATHER_METRICS = [
  {
    key: "average_rainfall",
    label: "Average Rainfall (mm)",
    color: "#3a8137",
  },
  {
    key: "number_of_rainfall_days",
    label: "Number of Rainfall Days",
    color: "#d97706",
  },
  {
    key: "max_precipitation",
    label: "Max Precipitation (mm)",
    color: "#2f54eb",
  },
];

const EXPOSURE_LEVEL_META = [
  {
    key: "very_high",
    name: "Very High",
    color: RISK_LEVEL_COLORS.very_high,
    description: "Highest exposure — transit assets most exposed to flooding",
  },
  {
    key: "high",
    name: "High",
    color: RISK_LEVEL_COLORS.high,
    description: "High exposure",
  },
  {
    key: "medium",
    name: "Medium",
    color: RISK_LEVEL_COLORS.medium,
    description: "Moderate exposure",
  },
  {
    key: "low",
    name: "Low",
    color: RISK_LEVEL_COLORS.low,
    description: "Low exposure",
  },
  {
    key: "very_low",
    name: "Very Low",
    color: RISK_LEVEL_COLORS.very_low,
    description: "Lowest exposure — transit assets least exposed to flooding",
  },
];

function buildExposureLevels(stats) {
  const { min, max } = stats ?? {};
  if (typeof min !== "number" || typeof max !== "number" || max <= min) {
    return EXPOSURE_LEVEL_META.map((level) => ({ ...level, range: "—" }));
  }
  const step = (max - min) / 5;
  const edge = (i) => min + step * i;
  return EXPOSURE_LEVEL_META.map((level, i) => ({
    ...level,
    range: `${edge(4 - i).toFixed(3)} – ${edge(5 - i).toFixed(3)}`,
  }));
}

function buildRouteMaps(railRoute) {
  const nameMap = {};
  const legendMap = {};
  const features = railRoute?.features;
  if (!Array.isArray(features)) return { nameMap, legendMap };
  for (const f of features) {
    const id = f.properties?.route_id;
    const name =
      f.properties?.route_long ||
      f.properties?.route_long_name ||
      f.properties?.name;
    const legend = f.properties?.route_legend;
    if (id && name && !nameMap[id]) nameMap[id] = name;
    if (id && legend && !legendMap[id]) legendMap[id] = legend;
  }
  return { nameMap, legendMap };
}

const colorForRouteId = (routeId, routeMaps) => {
  const { nameMap, legendMap } = routeMaps;

  // Bangkok: line_scores.route_id is already the agency code / route_legend.
  if (ROUTE_LEGEND_COLORS[routeId]) {
    return getRouteLegendColor(routeId);
  }

  // Kuala Lumpur: route_id -> route_legend via railRoute features.
  const legend = legendMap[routeId];
  if (legend) {
    return getRouteLegendColor(legend);
  }

  // Jakarta: line_scores.route_id is a free-text label (railroute has no
  // route_id), so extract the agency/mode from the string itself.
  const upper = String(routeId).toUpperCase();
  if (upper.includes("WHOOSH")) return getRouteLegendColor("Whoosh");
  if (upper.includes("MONORAIL")) return getRouteLegendColor("Monorail");
  if (upper.includes("BRT")) return getRouteLegendColor("BRT");
  if (upper.includes("LRT")) return getRouteLegendColor("LRT");
  if (upper.includes("MRT")) return getRouteLegendColor("MRT");
  if (upper.includes("KAI")) return getRouteLegendColor("KAI");

  // Last-resort fallback to the old mode-based palette.
  const fromGeo = nameMap[routeId];
  const candidates = [
    fromGeo,
    ROUTE_NAME_ALIASES[fromGeo],
    ROUTE_NAME_ALIASES[routeId],
    routeId,
  ];
  for (const name of candidates) {
    const mode = getTransitMode(name);
    if (mode) return TRANSIT_MODE_COLORS[mode] ?? DEFAULT_RAIL_COLOR;
  }
  return DEFAULT_RAIL_COLOR;
};

const nameForRouteId = (routeId, routeMaps) => {
  const { nameMap } = routeMaps;
  const fromGeo = nameMap[routeId];
  return (
    ROUTE_NAME_ALIASES[fromGeo] ??
    fromGeo ??
    ROUTE_NAME_ALIASES[routeId] ??
    routeId
  );
};

function InfoSection({
  title,
  infoText,
  titleColor = "default",
  action,
  children,
}) {
  const TitleTag = titleColor === "blue" ? SectionTitleBlue : SectionTitle;
  return (
    <Section>
      <SectionTitleBar>
        <TitleTag>
          {title}
          {infoText && (
            <CustomTooltip title={infoText} placement="top">
              <InfoOutlinedIcon
                sx={{
                  fontSize: 16,
                  color: titleColor === "blue" ? "#3b82f6" : "#98a2b3",
                  cursor: "help",
                }}
              />
            </CustomTooltip>
          )}
        </TitleTag>
        {action ? <SectionAction>{action}</SectionAction> : null}
      </SectionTitleBar>
      <SectionBody>{children}</SectionBody>
    </Section>
  );
}

export default function FloodRiskInfoPanel({
  dataSummary,
  railRoute,
  onSelectStation,
  onResetStation,
  profileLoading = false,
  pendingStopName = null,
  sharedValue,
}) {
  const routeMaps = useMemo(() => buildRouteMaps(railRoute), [railRoute]);
  const [top5Tab, setTop5Tab] = useState("station");
  const hazardStats = dataSummary?.hazardStats;
  const exposureStationLevels = dataSummary?.exposureStationLevels;
  const stationProfile = dataSummary?.stationProfileData;
  const canResetStation = Boolean(stationProfile) || profileLoading;
  const ridershipData = dataSummary?.ridershipData;
  const exposureStats = dataSummary?.exposureStats;
  const isDisplay = sharedValue !== "jakarta";

  const exposureLevels = useMemo(
    () => buildExposureLevels(exposureStats),
    [exposureStats],
  );

  const exposureLevelsTooltip = (
    <TooltipLegendContainer>
      <TooltipLegendTitle>Exposure Index Level</TooltipLegendTitle>
      <TooltipLegend>
        {exposureLevels.map((level) => (
          <TooltipLegendRow key={level.key}>
            <TooltipLegendSwatch $color={level.color} />
            <TooltipLegendBody>
              <TooltipLegendNameRow>
                <TooltipLegendNameText>{level.name}</TooltipLegendNameText>
                <TooltipLegendRange>{level.range}</TooltipLegendRange>
              </TooltipLegendNameRow>
              <TooltipLegendDesc>{level.description}</TooltipLegendDesc>
            </TooltipLegendBody>
          </TooltipLegendRow>
        ))}
      </TooltipLegend>
    </TooltipLegendContainer>
  );

  const floodRainRecord = Array.isArray(dataSummary?.floodRain)
    ? dataSummary.floodRain[0]
    : null;
  const lineScores = Array.isArray(exposureStationLevels?.line_scores)
    ? [...exposureStationLevels.line_scores].sort((a, b) => b.avg - a.avg)
    : [];

  const topRisky = Array.isArray(exposureStationLevels?.top_risky)
    ? [...exposureStationLevels.top_risky]
        .sort((a, b) => b.value - a.value)
        .slice(0, 5)
    : [];

  const highOnlyCount = exposureStationLevels?.levels?.high?.count ?? 0;
  const veryHighCount = exposureStationLevels?.levels?.very_high?.count ?? 0;

  const veryHighByLine = Array.isArray(
    exposureStationLevels?.levels?.very_high?.lines,
  )
    ? [...exposureStationLevels.levels.very_high.lines].sort(
        (a, b) => b.count - a.count,
      )
    : [];

  const highestStation = exposureStationLevels?.highest ?? null;
  const lowestStation = exposureStationLevels?.lowest ?? null;

  const transferLineRow = Array.isArray(ridershipData)
    ? ridershipData.find((r) => r.route_id === stationProfile?.route_id)
    : null;
  const transferLineLabel = transferLineRow?.route_name
    ? `Total Transfer Stations (${transferLineRow.route_name})`
    : "Total Transfer Stations";
  const transferLineValue =
    transferLineRow && typeof transferLineRow.total_transfer === "number"
      ? transferLineRow.total_transfer
      : "—";

  const maxLineAvg = lineScores.reduce((m, l) => (l.avg > m ? l.avg : m), 0);

  const hasAnyData =
    hazardStats ||
    exposureStats ||
    lineScores.length ||
    topRisky.length ||
    stationProfile ||
    (Array.isArray(ridershipData) && ridershipData.length);

  return (
    <PanelWrapper>
      {!hasAnyData && (
        <EmptyText>
          Loading data — sections will appear once the API responds.
        </EmptyText>
      )}

      {exposureStats && (
        <InfoSection
          title="Exposure Index"
          infoText={EXPOSURE_INFO}
          titleColor="blue"
        >
          <StatsList>
            <StatsRow>
              <StatsLabel>Min</StatsLabel>
              <StatsValue>{fmt3(exposureStats.min)}</StatsValue>
            </StatsRow>
            <StatsRow>
              <StatsLabel>Average</StatsLabel>
              <StatsValue>{fmt3(exposureStats.avg)}</StatsValue>
            </StatsRow>
            <StatsRow>
              <StatsLabel>Max</StatsLabel>
              <StatsValue>{fmt3(exposureStats.max)}</StatsValue>
            </StatsRow>
          </StatsList>

          <StatGrid>
            <StatCard>
              <StatLabel>Stations at High risk</StatLabel>
              <StatValue>{highOnlyCount}</StatValue>
            </StatCard>
            <StatCard>
              <StatLabel>Stations at Very High risk</StatLabel>
              <StatValue>{veryHighCount}</StatValue>
            </StatCard>
          </StatGrid>
        </InfoSection>
      )}

      {hazardStats && (
        <InfoSection
          title="Hazard Index"
          infoText={HAZARD_INFO}
          titleColor="blue"
        >
          <StatsList>
            <StatsRow>
              <StatsLabel>Min</StatsLabel>
              <StatsValue>{fmt3(hazardStats.min)}</StatsValue>
            </StatsRow>
            <StatsRow>
              <StatsLabel>Average</StatsLabel>
              <StatsValue>{fmt3(hazardStats.avg)}</StatsValue>
            </StatsRow>
            <StatsRow>
              <StatsLabel>Max</StatsLabel>
              <StatsValue>{fmt3(hazardStats.max)}</StatsValue>
            </StatsRow>
          </StatsList>

          <StatGrid>
            <StatCard>
              <StatLabel>Stations at High risk</StatLabel>
              <StatValue>{highOnlyCount}</StatValue>
            </StatCard>
            <StatCard>
              <StatLabel>Stations at Very High risk</StatLabel>
              <StatValue>{veryHighCount}</StatValue>
            </StatCard>
          </StatGrid>
        </InfoSection>
      )}

      <InfoSection
        title="Station Profile"
        infoText={PROFILE_INFO}
        action={
          <ResetButton
            type="button"
            onClick={() => onResetStation?.()}
            disabled={!canResetStation}
            title="Clear the selected station"
          >
            Reset
          </ResetButton>
        }
      >
        <StationProfileHeader>
          <StationProfileName>
            {profileLoading && pendingStopName
              ? pendingStopName
              : (stationProfile?.stop_name ?? "Click a rail stop on the map")}
            {!profileLoading && typeof stationProfile?.distance === "number" ? (
              <StationProfileDistance>
                {" - "}
                {stationProfile.distance}m
              </StationProfileDistance>
            ) : null}
          </StationProfileName>
          {profileLoading ? (
            <ProfileLoadingChip role="status" aria-live="polite">
              <ProfileSpinner />
              Loading…
            </ProfileLoadingChip>
          ) : (
            <HazardBadge $level={stationProfile?.exposure_level}>
              Exposure ·{" "}
              {stationProfile?.exposure_level
                ? String(stationProfile.exposure_level).replace(/_/g, " ")
                : "—"}
            </HazardBadge>
          )}
        </StationProfileHeader>

        {!stationProfile ? (
          <ProfileGrid $loading={profileLoading}>
            <ProfileItem>
              <ProfileLabel>Exposure Score</ProfileLabel>
              <ProfileValue>—</ProfileValue>
            </ProfileItem>
            <ProfileItem>
              <ProfileLabel>{transferLineLabel}</ProfileLabel>
              <ProfileValue>—</ProfileValue>
            </ProfileItem>
          </ProfileGrid>
        ) : (
          <ProfileGrid $loading={profileLoading}>
            <ProfileItem>
              <ProfileLabel>Exposure Score</ProfileLabel>
              <ProfileValue>
                {stationProfile.exposure == null
                  ? "—"
                  : fmt3(stationProfile.exposure)}
              </ProfileValue>
            </ProfileItem>
            <ProfileItem>
              <ProfileLabel>{transferLineLabel}</ProfileLabel>
              <ProfileValue>{transferLineValue}</ProfileValue>
            </ProfileItem>
          </ProfileGrid>
        )}
      </InfoSection>

      <InfoSection
        title="Exposure Score Levels"
        infoText={exposureLevelsTooltip}
      >
        {(highestStation || lowestStation) && (
          <ExtremesSection>
            {highestStation && (
              <ExtremeRow
                onClick={() =>
                  onSelectStation?.({
                    lat: highestStation.lat,
                    lng: highestStation.lng,
                    stop_name: highestStation.stop_name,
                    route_id: highestStation.route_id,
                    stop_id: highestStation.stop_id,
                  })
                }
                title="Click to locate on map"
                aria-label={`Locate highest exposure station ${highestStation.stop_name} on map`}
              >
                <ExtremeLabel>
                  <PlaceOutlinedIcon sx={{ fontSize: 12 }} />
                  Highest exposure
                </ExtremeLabel>
                <ExtremeValue>
                  {highestStation.stop_name}{" "}
                  <ExtremeLineName>
                    ({nameForRouteId(highestStation.route_id, routeMaps)})
                  </ExtremeLineName>
                  {" — "}
                  <strong>{fmt3(highestStation.value)}</strong>
                </ExtremeValue>
              </ExtremeRow>
            )}
            {lowestStation && (
              <ExtremeRow
                onClick={() =>
                  onSelectStation?.({
                    lat: lowestStation.lat,
                    lng: lowestStation.lng,
                    stop_name: lowestStation.stop_name,
                    route_id: lowestStation.route_id,
                    stop_id: lowestStation.stop_id,
                  })
                }
                title="Click to locate on map"
                aria-label={`Locate lowest exposure station ${lowestStation.stop_name} on map`}
              >
                <ExtremeLabel>
                  <PlaceOutlinedIcon sx={{ fontSize: 12 }} />
                  Lowest exposure
                </ExtremeLabel>
                <ExtremeValue>
                  {lowestStation.stop_name}{" "}
                  <ExtremeLineName>
                    ({nameForRouteId(lowestStation.route_id, routeMaps)})
                  </ExtremeLineName>
                  {" — "}
                  <strong>{fmt3(lowestStation.value)}</strong>
                </ExtremeValue>
              </ExtremeRow>
            )}
          </ExtremesSection>
        )}
      </InfoSection>

      <InfoSection title="Top 5 Station & Lines" infoText={TOP5_INFO}>
        {topRisky.length === 0 && veryHighByLine.length === 0 ? (
          <EmptyText>No high-risk stations.</EmptyText>
        ) : (
          <>
            <Tabs role="tablist" aria-label="Top 5 view toggle">
              <Tab
                type="button"
                role="tab"
                aria-selected={top5Tab === "station"}
                $active={top5Tab === "station"}
                onClick={() => setTop5Tab("station")}
              >
                Station
              </Tab>
              <Tab
                type="button"
                role="tab"
                aria-selected={top5Tab === "line"}
                $active={top5Tab === "line"}
                onClick={() => setTop5Tab("line")}
              >
                Line
              </Tab>
            </Tabs>

            {top5Tab === "station" ? (
              topRisky.length === 0 ? (
                <EmptyText>No high-risk stations.</EmptyText>
              ) : (
                <PanelTable>
                  <colgroup>
                    <col style={{ width: "28px" }} />
                    <col />
                    <col />
                    <col style={{ width: "56px" }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <PanelTh>#</PanelTh>
                      <PanelTh>Name</PanelTh>
                      <PanelTh>Station</PanelTh>
                      <PanelTh style={{ textAlign: "right" }}>Value</PanelTh>
                    </tr>
                  </thead>
                  <tbody>
                    {topRisky.map((s, i) => {
                      const lineName = nameForRouteId(s.route_id, routeMaps);
                      const handleSelect = () =>
                        onSelectStation?.({
                          lat: s.lat,
                          lng: s.lng,
                          stop_name: s.stop_name,
                          route_id: s.route_id,
                          stop_id: s.stop_id,
                        });
                      return (
                        <ClickableRow
                          key={`${s.route_id}-${s.stop_id}-${i}`}
                          onClick={handleSelect}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              handleSelect();
                            }
                          }}
                          tabIndex={0}
                          role="button"
                          aria-label={`Locate ${s.stop_name} on map`}
                          title="Click to locate on map"
                        >
                          <PanelTd>
                            <PanelTableRank>{i + 1}</PanelTableRank>
                          </PanelTd>
                          <PanelTd>
                            <EllipsisCell title={s.stop_name}>
                              {s.stop_name}
                            </EllipsisCell>
                          </PanelTd>
                          <PanelTd>
                            <EllipsisCell title={lineName}>
                              {lineName}
                            </EllipsisCell>
                          </PanelTd>
                          <PanelTd>
                            <PanelTableValue>{fmt3(s.value)}</PanelTableValue>
                          </PanelTd>
                        </ClickableRow>
                      );
                    })}
                  </tbody>
                </PanelTable>
              )
            ) : veryHighByLine.length === 0 ? (
              <EmptyText>No line breakdown available.</EmptyText>
            ) : (
              <>
                {veryHighCount > 0 && (
                  <VeryHighBanner>
                    <strong>{veryHighCount}</strong> stations are in the very
                    high exposure level.
                  </VeryHighBanner>
                )}
                <PanelTable>
                  <colgroup>
                    <col />
                    <col style={{ width: "96px" }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <PanelTh>Line</PanelTh>
                      <PanelTh style={{ textAlign: "right" }}>Stations</PanelTh>
                    </tr>
                  </thead>
                  <tbody>
                    {veryHighByLine.map((line) => {
                      const lineName = nameForRouteId(line.route_id, routeMaps);
                      return (
                        <tr key={line.route_id}>
                          <PanelTd>
                            <EllipsisCell title={lineName}>
                              {lineName}
                            </EllipsisCell>
                          </PanelTd>
                          <PanelTd>
                            <PanelTableValue>{line.count}</PanelTableValue>
                          </PanelTd>
                        </tr>
                      );
                    })}
                  </tbody>
                </PanelTable>
              </>
            )}
          </>
        )}
      </InfoSection>

      <InfoSection title="Score by Line" infoText={SCORE_BY_LINE_INFO}>
        {lineScores.length === 0 ? (
          <EmptyText>No line scores available.</EmptyText>
        ) : (
          lineScores.map((line) => {
            const color = colorForRouteId(line.route_id, routeMaps);
            const name = nameForRouteId(line.route_id, routeMaps);
            const pct =
              maxLineAvg > 0 ? Math.max(2, (line.avg / maxLineAvg) * 100) : 0;
            return (
              <LineRow key={line.route_id}>
                <LineSwatch $color={color} />
                <LineName title={name}>{name}</LineName>
                <LineBarTrack>
                  <LineBarFill $color={color} $pct={pct} />
                </LineBarTrack>
                <LineScore>{fmt3(line.avg)}</LineScore>
              </LineRow>
            );
          })
        )}
      </InfoSection>

      {Array.isArray(ridershipData) && ridershipData.length > 0 && (
        <InfoSection title="Ridership by Line" infoText={RIDERSHIP_INFO}>
          <PanelTable>
            <colgroup>
              <col style={{ width: "64px" }} />
              <col />
              <col style={{ width: "110px" }} />
              <col style={{ width: "76px" }} />
            </colgroup>
            <thead>
              <tr>
                <PanelTh>ID</PanelTh>
                <PanelTh>Route Name</PanelTh>
                <PanelTh style={{ textAlign: "right" }}>ridership</PanelTh>
                <PanelTh style={{ textAlign: "right" }}>transfer</PanelTh>
              </tr>
            </thead>
            <tbody>
              {ridershipData.map((row, i) => (
                <tr key={`${row.route_id}-${i}`}>
                  <PanelTd>
                    <EllipsisCell title={row.route_id}>
                      {row.route_id}
                    </EllipsisCell>
                  </PanelTd>
                  <PanelTd>
                    <EllipsisCell title={row.route_name}>
                      {row.route_name}
                    </EllipsisCell>
                  </PanelTd>
                  <PanelTd>
                    <PanelTableValue $plain>
                      {fmtNum(row.ridership)}
                    </PanelTableValue>
                  </PanelTd>
                  <PanelTd>
                    <PanelTableValue $plain>
                      {row.total_transfer}
                    </PanelTableValue>
                  </PanelTd>
                </tr>
              ))}
            </tbody>
          </PanelTable>
        </InfoSection>
      )}

      {floodRainRecord && (
        <InfoSection title="Annual Weather Criteria" infoText={WEATHER_INFO}>
          {(() => {
            const parsed = WEATHER_METRICS.map((m) => ({
              ...m,
              value: parseFloat(floodRainRecord[m.key]),
            })).filter((m) => Number.isFinite(m.value));
            const maxValue = parsed.reduce(
              (acc, m) => (m.value > acc ? m.value : acc),
              0,
            );

            if (parsed.length === 0 || maxValue <= 0) {
              return <EmptyText>No weather data available.</EmptyText>;
            }

            return (
              <WeatherGrid>
                {parsed.map((m) => (
                  <WeatherCell key={m.key}>
                    <WeatherBarTrack>
                      <WeatherBarFill
                        $pct={(m.value / maxValue) * 100}
                        $color={m.color}
                      />
                    </WeatherBarTrack>
                    <WeatherValue>{m.value}</WeatherValue>
                    <WeatherLabel>{m.label}</WeatherLabel>
                  </WeatherCell>
                ))}
              </WeatherGrid>
            );
          })()}
        </InfoSection>
      )}

      {Array.isArray(ridershipData) &&
        isDisplay &&
        ridershipData.length > 0 && (
          <InfoSection title="Total Transfer Stations" infoText={TRANSFER_INFO}>
            <TransferHeading>Total Transfer Stations by Line</TransferHeading>

            {(() => {
              const maxTransfer = ridershipData.reduce(
                (m, r) =>
                  typeof r.total_transfer === "number" && r.total_transfer > m
                    ? r.total_transfer
                    : m,
                0,
              );
              return (
                <TransferGrid $count={ridershipData.length}>
                  {ridershipData.map((row) => {
                    const color = colorForRouteId(row.route_id, routeMaps);
                    const transfer =
                      typeof row.total_transfer === "number"
                        ? row.total_transfer
                        : 0;
                    const pct =
                      maxTransfer > 0 ? (transfer / maxTransfer) * 100 : 0;
                    return (
                      <TransferCell key={row.route_id}>
                        <TransferBarTrack>
                          <TransferBarFill $pct={pct} $color={color} />
                        </TransferBarTrack>
                        <TransferValue>{transfer}</TransferValue>
                        <TransferCode>{row.route_id}</TransferCode>
                      </TransferCell>
                    );
                  })}
                </TransferGrid>
              );
            })()}

            <TransferLegend>
              {ridershipData.map((row) => {
                const color = colorForRouteId(row.route_id, routeMaps);
                const name = nameForRouteId(row.route_id, routeMaps);
                return (
                  <TransferLegendItem key={`legend-${row.route_id}`}>
                    <TransferLegendSwatch $color={color} />
                    <TransferLegendName title={name}>{name}</TransferLegendName>
                  </TransferLegendItem>
                );
              })}
            </TransferLegend>

            <TransferNote>
              Number of transfer stations per rail line.
            </TransferNote>
          </InfoSection>
        )}
    </PanelWrapper>
  );
}
