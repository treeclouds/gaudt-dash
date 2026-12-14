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
  SectionBody,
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
  StatGrid,
  StatCard,
  StatLabel,
  StatValue,
  StatsList,
  StatsRow,
  StatsLabel,
  StatsValue,
  SectionAction,
  ResetButton,
  LineRow,
  LineSwatch,
  LineName,
  LineBarTrack,
  LineBarFill,
  LineScore,
  Tabs,
  Tab,
  PanelTable,
  PanelTh,
  PanelTd,
  PanelTableRank,
  PanelTableValue,
  EllipsisCell,
  ClickableRow,
  VeryHighBanner,
  ExtremesSection,
  ExtremeRow,
  ExtremeLabel,
  ExtremeValue,
  ExtremeLineName,
  TooltipLegendContainer,
  TooltipLegendTitle,
  TooltipLegend,
  TooltipLegendRow,
  TooltipLegendSwatch,
  TooltipLegendBody,
  TooltipLegendNameRow,
  TooltipLegendNameText,
  TooltipLegendRange,
  TooltipLegendDesc,
} from "./element";

const fmt3 = (n) => (typeof n === "number" ? n.toFixed(3) : n);
const fmtScore = (n) => (typeof n === "number" ? n.toFixed(3) : "—");

const formatLevel = (level) =>
  typeof level === "string" && level
    ? level
        .split("_")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    : "—";

const PROFILE_INFO =
  "The clicked station's risk profile, sampled within the buffer radius shown next to the station name. The badge shows the overall integrated flood risk level; each pair of boxes gives the raw score and the level derived from it, for the integrated index and its three components — hazard, exposure and vulnerability. All values come from the single /haz/station_profile call made on click. A dash means the backend returned no value for that index at this stop.";

const SCORE_BY_LINE_INFO =
  "Average integrated flood risk score per transit line, sorted descending. Bar length is proportional to the highest-scoring line.";

const TOP5_INFO =
  "Top stations and lines ranked by integrated flood risk. The Station tab lists the 5 highest-scoring stops (very_high level). The Line tab breaks down how many very_high stations sit on each transit line.";


const INTEGRATED_FLOOD_RISK_INFO =
  "It considers Hazard, Exposure, and Vulnerability together to provide a more reliable overall assessment of flood risk.";

const INTEGRATED_LEVEL_META = [
  {
    key: "very_high",
    name: "Very High",
    color: RISK_LEVEL_COLORS.very_high,
    description: "Highest integrated risk — greatest overall flood risk",
  },
  {
    key: "high",
    name: "High",
    color: RISK_LEVEL_COLORS.high,
    description: "High integrated risk",
  },
  {
    key: "medium",
    name: "Medium",
    color: RISK_LEVEL_COLORS.medium,
    description: "Moderate integrated risk",
  },
  {
    key: "low",
    name: "Low",
    color: RISK_LEVEL_COLORS.low,
    description: "Low integrated risk",
  },
  {
    key: "very_low",
    name: "Very Low",
    color: RISK_LEVEL_COLORS.very_low,
    description: "Lowest integrated risk — least impact",
  },
];

function buildIntegratedLevels(stats) {
  const { min, max } = stats ?? {};
  if (typeof min !== "number" || typeof max !== "number" || max <= min) {
    return INTEGRATED_LEVEL_META.map((level) => ({ ...level, range: "—" }));
  }
  const step = (max - min) / 5;
  const edge = (i) => min + step * i;
  return INTEGRATED_LEVEL_META.map((level, i) => ({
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
  return (
    <Section>
      <SectionTitleBar>
        <SectionTitle>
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
        </SectionTitle>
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
}) {
  const routeMaps = useMemo(() => buildRouteMaps(railRoute), [railRoute]);

  const [top5Tab, setTop5Tab] = useState("station");

  const stationProfile = dataSummary?.stationProfileData;
  const canResetStation = Boolean(stationProfile) || profileLoading;

  const integratedStats = dataSummary?.integratedStats;

  const integratedStationLevels = dataSummary?.integratedStationLevels;
  const highOnlyCount = integratedStationLevels?.levels?.high?.count ?? 0;
  const veryHighCount =
    integratedStationLevels?.levels?.very_high?.count ?? 0;

  const highestStation = integratedStationLevels?.highest ?? null;
  const lowestStation = integratedStationLevels?.lowest ?? null;

  const integratedLevels = useMemo(
    () => buildIntegratedLevels(integratedStats),
    [integratedStats],
  );

  const integratedLevelsTooltip = (
    <TooltipLegendContainer>
      <TooltipLegendTitle>Integrated Flood Risk Level</TooltipLegendTitle>
      <TooltipLegend>
        {integratedLevels.map((level) => (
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

  const lineScores = Array.isArray(integratedStationLevels?.line_scores)
    ? [...integratedStationLevels.line_scores].sort((a, b) => b.avg - a.avg)
    : [];

  const topRisky = Array.isArray(integratedStationLevels?.top_risky)
    ? [...integratedStationLevels.top_risky]
        .sort((a, b) => b.value - a.value)
        .slice(0, 5)
    : [];

  const veryHighByLine = Array.isArray(
    integratedStationLevels?.levels?.very_high?.lines,
  )
    ? [...integratedStationLevels.levels.very_high.lines].sort(
        (a, b) => b.count - a.count,
      )
    : [];

  const maxLineAvg = lineScores.reduce((m, l) => (l.avg > m ? l.avg : m), 0);

  const hasAnyData =
    stationProfile || integratedStats || integratedStationLevels;

  return (
    <PanelWrapper>
      {!hasAnyData && (
        <EmptyText>
          Loading data — sections will appear once the API responds.
        </EmptyText>
      )}


      {integratedStats && (
        <InfoSection
          title="Integrated Flood Risk"
          infoText={INTEGRATED_FLOOD_RISK_INFO}
          titleColor="blue"
        >
          <StatsList>
            <StatsRow>
              <StatsLabel>Min</StatsLabel>
              <StatsValue>{fmt3(integratedStats.min)}</StatsValue>
            </StatsRow>
            <StatsRow>
              <StatsLabel>Average</StatsLabel>
              <StatsValue>{fmt3(integratedStats.avg)}</StatsValue>
            </StatsRow>
            <StatsRow>
              <StatsLabel>Max</StatsLabel>
              <StatsValue>{fmt3(integratedStats.max)}</StatsValue>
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
            <HazardBadge $level={stationProfile?.integrated_level}>
              Integrated Risk ·{" "}
              {stationProfile?.integrated_level
                ? String(stationProfile.integrated_level).replace(/_/g, " ")
                : "—"}
            </HazardBadge>
          )}
        </StationProfileHeader>

        <ProfileGrid $loading={profileLoading}>
          <ProfileItem>
            <ProfileLabel>Hazard score</ProfileLabel>
            <ProfileValue>{fmtScore(stationProfile?.hazard)}</ProfileValue>
          </ProfileItem>

          <ProfileItem>
            <ProfileLabel>Hazard risk level</ProfileLabel>
            <ProfileValue>
              {formatLevel(stationProfile?.hazard_level)}
            </ProfileValue>
          </ProfileItem>

          <ProfileItem>
            <ProfileLabel>Integrated score</ProfileLabel>
            <ProfileValue>{fmtScore(stationProfile?.integrated)}</ProfileValue>
          </ProfileItem>

          <ProfileItem>
            <ProfileLabel>Integrated risk level</ProfileLabel>
            <ProfileValue>
              {formatLevel(stationProfile?.integrated_level)}
            </ProfileValue>
          </ProfileItem>

          <ProfileItem>
            <ProfileLabel>Exposure score</ProfileLabel>
            <ProfileValue>{fmtScore(stationProfile?.exposure)}</ProfileValue>
          </ProfileItem>

          <ProfileItem>
            <ProfileLabel>Exposure risk level</ProfileLabel>
            <ProfileValue>
              {formatLevel(stationProfile?.exposure_level)}
            </ProfileValue>
          </ProfileItem>

          <ProfileItem>
            <ProfileLabel>Vulnerability score</ProfileLabel>
            <ProfileValue>{fmtScore(stationProfile?.vulnerability)}</ProfileValue>
          </ProfileItem>

          <ProfileItem>
            <ProfileLabel>Vulnerability level</ProfileLabel>
            <ProfileValue>
              {formatLevel(stationProfile?.vulnerability_level)}
            </ProfileValue>
          </ProfileItem>
        </ProfileGrid>
      </InfoSection>

      <InfoSection
        title="Integrated Flood Risk Score Levels"
        infoText={integratedLevelsTooltip}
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
                aria-label={`Locate highest integrated-risk station ${highestStation.stop_name} on map`}
              >
                <ExtremeLabel>
                  <PlaceOutlinedIcon sx={{ fontSize: 12 }} />
                  Highest integrated risk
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
                aria-label={`Locate lowest integrated-risk station ${lowestStation.stop_name} on map`}
              >
                <ExtremeLabel>
                  <PlaceOutlinedIcon sx={{ fontSize: 12 }} />
                  Lowest integrated risk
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
                    high integrated risk level.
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
    </PanelWrapper>
  );
}
