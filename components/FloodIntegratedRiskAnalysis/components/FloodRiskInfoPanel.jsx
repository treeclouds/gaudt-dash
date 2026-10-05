import { useMemo, useState } from "react";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import Switch from "@mui/material/Switch";
import { CustomTooltip } from "../../../utils/formatter";
import {
  RAIL_ROUTE_COLORS,
  ROUTE_NAME_ALIASES,
  DEFAULT_RAIL_COLOR,
} from "../constants";
import {
  PanelWrapper,
  Section,
  SectionTitleBar,
  SectionTitle,
  SectionBody,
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
  LayerRow,
  LayerLabelGroup,
  LayerLabel,
  LayerSwatch,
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

// format helper — integrated flood risk scores run 0.067..0.431 per stop and
// 0.000..0.470 for the city-wide stats in the BE, render with 3 decimals (same
// precision as exposure page).
const fmt3 = (n) => (typeof n === "number" ? n.toFixed(3) : n);

// The BE ships risk levels as lowercase underscore tokens ("very_high"), which
// are unreadable as-is in a card. Title-case each word — "Very High" — and fall
// back to an em dash when the BE has no value for that index at this stop
// (vulnerability_level is null on most KL stops, so that card legitimately
// reads "—" rather than being hidden).
const formatLevel = (level) =>
  typeof level === "string" && level
    ? level
        .split("_")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    : "—";

const PROFILE_INFO =
  "The clicked station's risk levels: the integrated flood risk level (also shown on the badge) plus the three component indices it is built from — hazard, exposure and vulnerability. All four come from the single /haz/station_profile call made on click. A dash means the backend returned no value for that index at this stop.";

const SCORE_BY_LINE_INFO =
  "Average integrated flood risk score per transit line, sorted descending. Bar length is proportional to the highest-scoring line.";

const TOP5_INFO =
  "Top stations and lines ranked by integrated flood risk. The Station tab lists the 5 highest-scoring stops (very_high level). The Line tab breaks down how many very_high stations sit on each transit line.";

const MAP_LAYERS_INFO =
  "Toggles the Integrated Flood Risk raster. In Risk Analysis it draws over the map; in Data Layers the same values are carried by the rail-stop dots, so the raster stays off and the switch has no effect there.";

const INTEGRATED_FLOOD_RISK_INFO =
  "It considers Hazard, Exposure, and Vulnerability together to provide a more reliable overall assessment of flood risk.";

// The 5 integrated flood risk levels, high end first. Colours mirror the
// exposure page's diverging palette (dark warm at the top, cool blue at the
// bottom) so the two analysis tabs read alike. `range` is NOT stored here — the
// BE only ships min/avg/max on /haz/integrated_stats, so the bin edges are
// derived by buildIntegratedLevels() and stay correct for any city.
const INTEGRATED_LEVEL_META = [
  {
    key: "very_high",
    name: "Very High",
    color: "#993404",
    description: "Highest integrated risk — greatest overall flood risk",
  },
  {
    key: "high",
    name: "High",
    color: "#d7301f",
    description: "High integrated risk",
  },
  {
    key: "medium",
    name: "Medium",
    color: "#fc8d59",
    description: "Moderate integrated risk",
  },
  {
    key: "low",
    name: "Low",
    color: "#6baed6",
    description: "Low integrated risk",
  },
  {
    key: "very_low",
    name: "Very Low",
    color: "#2171b5",
    description: "Lowest integrated risk — least impact",
  },
];

// Split min→max from /haz/integrated_stats into 5 equal-width bins and label
// each one with its range. Meta is ordered very_high → very_low, so bin index 0
// is the TOP band. For KL (min 0.0, max 0.470038, step 0.0940076) this yields
// 0.376–0.470 / 0.282–0.376 / 0.188–0.282 / 0.094–0.188 / 0.000–0.094. Falls
// back to "—" ranges when stats haven't loaded, so the legend still renders
// instead of collapsing.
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

function buildRouteIdToName(railRoute) {
  const map = {};
  const features = railRoute?.features;
  if (!Array.isArray(features)) return map;
  for (const f of features) {
    const id = f.properties?.route_id;
    const name = f.properties?.route_long;
    if (id && name && !map[id]) map[id] = name;
  }
  return map;
}

const colorForRouteId = (routeId, idToName) => {
  // Resolve the long name in three steps:
  //   1. Map route_id to the GeoJSON's route_long via idToName
  //   2. If that doesn't match RAIL_ROUTE_COLORS directly, try the alias map
  //   3. As a last resort, alias the routeId itself (covers the case where
  //      railRoute hasn't loaded yet but the BE has already given us a known
  //      route_id like "MRT").
  const fromGeo = idToName[routeId];
  const candidates = [
    fromGeo,
    ROUTE_NAME_ALIASES[fromGeo],
    ROUTE_NAME_ALIASES[routeId],
  ];
  for (const name of candidates) {
    if (name && RAIL_ROUTE_COLORS[name]) return RAIL_ROUTE_COLORS[name];
  }
  return DEFAULT_RAIL_COLOR;
};

const nameForRouteId = (routeId, idToName) => {
  const fromGeo = idToName[routeId];
  return (
    ROUTE_NAME_ALIASES[fromGeo] ??
    fromGeo ??
    ROUTE_NAME_ALIASES[routeId] ??
    routeId
  );
};

// Static section card — no collapse, just a title bar + always-visible body.
// The whole panel scrolls; nothing inside should clip.

function InfoSection({ title, infoText, titleColor = "default", children }) {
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
      </SectionTitleBar>
      <SectionBody>{children}</SectionBody>
    </Section>
  );
}

export default function FloodRiskInfoPanel({
  dataSummary,
  railRoute,
  onSelectStation,
  layerToggle,
  profileLoading = false,
  pendingStopName = null,
}) {
  const idToName = useMemo(() => buildRouteIdToName(railRoute), [railRoute]);

  // Top 5 Station / Line tab selector.
  const [top5Tab, setTop5Tab] = useState("station");

  const stationProfile = dataSummary?.stationProfileData;

  // Integrated Flood Risk headline numbers — the page's own index, from
  // /haz/integrated_stats. Same {min, avg, max} shape as the vulnerability
  // stats, so the box below renders identically; only the source differs.
  const integratedStats = dataSummary?.integratedStats;

  // Integrated station levels back the rest of the panel (the two risk-count
  // cards, Score Levels, Score by Line, Top 5). Shape-identical to the
  // vulnerability payload, so every reader below is a straight re-point. KL
  // happens to populate all five buckets here, but `levels` is sparse by
  // contract — the BE omits any bucket holding no stations — so a missing
  // `high` bucket legitimately means zero, not "unknown". Hence the plain
  // `?? 0` rather than a fallback chain across the other level keys.
  const integratedStationLevels = dataSummary?.integratedStationLevels;
  const highOnlyCount = integratedStationLevels?.levels?.high?.count ?? 0;
  const veryHighCount =
    integratedStationLevels?.levels?.very_high?.count ?? 0;

  // Highest / lowest integrated-risk stops. Both ship lat/lng from the BE, so
  // the parent can fly the map to the chosen stop on click.
  const highestStation = integratedStationLevels?.highest ?? null;
  const lowestStation = integratedStationLevels?.lowest ?? null;

  // The 5 level bins for the Score Levels legend. Derived from the integrated
  // stats min/max, so it rebuilds only when those change.
  const integratedLevels = useMemo(
    () => buildIntegratedLevels(integratedStats),
    [integratedStats],
  );

  // Tooltip body for the Score Levels section — same compact legend layout the
  // exposure page uses (title + one row per level: swatch, name, range, desc).
  // Built here rather than at module scope because the ranges are data-derived.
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

  // Score by Line — average integrated flood risk per transit line, sorted desc
  // so the worst line reads first. Same payload field as the exposure page
  // (`line_scores`), one entry per route_id with `avg` + station `count`.
  const lineScores = Array.isArray(integratedStationLevels?.line_scores)
    ? [...integratedStationLevels.line_scores].sort((a, b) => b.avg - a.avg)
    : [];

  // Top 5 highest integrated-risk stops. Sorted desc on our side because the BE
  // doesn't guarantee order; each entry carries lat/lng so a click can fly the
  // map to that stop.
  const topRisky = Array.isArray(integratedStationLevels?.top_risky)
    ? [...integratedStationLevels.top_risky]
        .sort((a, b) => b.value - a.value)
        .slice(0, 5)
    : [];

  // Per-line breakdown of the very_high bucket, driving the Line tab.
  const veryHighByLine = Array.isArray(
    integratedStationLevels?.levels?.very_high?.lines,
  )
    ? [...integratedStationLevels.levels.very_high.lines].sort(
        (a, b) => b.count - a.count,
      )
    : [];

  // Bar normalisation for Score by Line — the worst line is always full width.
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

      {/* Map Layers — the Integrated Flood Risk raster on/off. `layerToggle` is
          resolved by the page, so this stays a dumb renderer and the row can
          never show a ramp the map isn't painting. */}
      <InfoSection title="Map Layers" infoText={MAP_LAYERS_INFO}>
        <LayerRow>
          <LayerLabelGroup>
            <LayerLabel>{layerToggle.label}</LayerLabel>
            <LayerSwatch $gradient={layerToggle.gradient} aria-hidden="true" />
          </LayerLabelGroup>
          <Switch
            checked={layerToggle.checked}
            onChange={layerToggle.onChange}
            inputProps={{ "aria-label": `Toggle ${layerToggle.label} layer` }}
            size="small"
          />
        </LayerRow>
      </InfoSection>

      {/* Integrated Flood Risk — headline spread (Min / Average / Max) from
          /haz/integrated_stats, which folds Hazard, Exposure and Vulnerability
          into one index, plus the at-risk station counts from
          /haz/integrated_station_levels. Sits in the same slot as the old
          Vulnerability Index box (right after Map Layers, before the
          per-station detail) and keeps the exposure page's 3-up StatsList +
          2-up StatGrid layout so the analysis tabs read alike. */}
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

      {/* Station Profile — same block as the Hazard/Exposure pages: stop name
          plus a level badge in the header, then label-above-value cards two per
          row. The body carries the four risk levels /haz/station_profile
          returns for the clicked stop: the integrated flood risk level (also
          on the badge) plus the three component indices it is built from —
          hazard, exposure and vulnerability. All four come from the single call
          made on click (index.js), so no extra request is needed. A level the BE
          has no value for renders "—" rather than being dropped, so the grid
          keeps a stable four-card shape. */}
      <InfoSection title="Station Profile" infoText={PROFILE_INFO}>
        <StationProfileHeader>
          {/* While the fetch is in flight, show the stop the user just clicked
              — stationProfile.stop_name is still the *previous* stop until the
              response lands, so without this the panel looks frozen. */}
          <StationProfileName>
            {profileLoading && pendingStopName
              ? pendingStopName
              : (stationProfile?.stop_name ?? "Click a rail stop on the map")}
          </StationProfileName>
          {/* The badge carries the level of the loaded stop, so it is swapped
              for a spinner while a new one is fetched rather than left showing
              a stale level. `$level` keys HazardBadge into the per-level
              diverging palette; the component uppercases via CSS, so
              "very_low" renders VERY LOW.

              Reads `integrated_level`, not `vulnerability_level`: the BE
              populates integrated_level for every stop (187/187 in KL) but
              leaves vulnerability_level null on most of them (71/187), so the
              vulnerability badge simply vanished for the majority of clicks. */}
          {profileLoading ? (
            <ProfileLoadingChip role="status" aria-live="polite">
              <ProfileSpinner />
              Loading…
            </ProfileLoadingChip>
          ) : (
            stationProfile?.integrated_level && (
              <HazardBadge $level={stationProfile.integrated_level}>
                {String(stationProfile.integrated_level).replace(/_/g, " ")}
              </HazardBadge>
            )
          )}
        </StationProfileHeader>

        <ProfileGrid $loading={profileLoading}>
          <ProfileItem>
            <ProfileLabel>Integrated flood risk level</ProfileLabel>
            <ProfileValue>
              {formatLevel(stationProfile?.integrated_level)}
            </ProfileValue>
          </ProfileItem>

          <ProfileItem>
            <ProfileLabel>Hazard risk level</ProfileLabel>
            <ProfileValue>
              {formatLevel(stationProfile?.hazard_level)}
            </ProfileValue>
          </ProfileItem>

          <ProfileItem>
            <ProfileLabel>Exposure risk level</ProfileLabel>
            <ProfileValue>
              {formatLevel(stationProfile?.exposure_level)}
            </ProfileValue>
          </ProfileItem>

          <ProfileItem>
            <ProfileLabel>Vulnerability level</ProfileLabel>
            <ProfileValue>
              {formatLevel(stationProfile?.vulnerability_level)}
            </ProfileValue>
          </ProfileItem>
        </ProfileGrid>
      </InfoSection>

      {/* Integrated Flood Risk Score Levels — the 5-band legend lives behind
          the info icon (ranges derived from /haz/integrated_stats min→max), and
          the body carries the two extremes from
          /haz/integrated_station_levels. Same block the exposure page renders,
          with this page's level scale. Sits directly below Station Profile. */}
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
                    ({nameForRouteId(highestStation.route_id, idToName)})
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
                    ({nameForRouteId(lowestStation.route_id, idToName)})
                  </ExtremeLineName>
                  {" — "}
                  <strong>{fmt3(lowestStation.value)}</strong>
                </ExtremeValue>
              </ExtremeRow>
            )}
          </ExtremesSection>
        )}
      </InfoSection>

      {/* Score by Line — average integrated flood risk per transit line, sorted
          desc. Same layout as the exposure page's Score by Line (swatch → name
          → bar → value) so the two analysis pages read alike. Bar width is
          normalised to the worst line, with a 2% floor so a near-zero line
          still shows a sliver instead of vanishing. */}
      <InfoSection title="Score by Line" infoText={SCORE_BY_LINE_INFO}>
        {lineScores.length === 0 ? (
          <EmptyText>No line scores available.</EmptyText>
        ) : (
          lineScores.map((line) => {
            const color = colorForRouteId(line.route_id, idToName);
            const name = nameForRouteId(line.route_id, idToName);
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

      {/* Top 5 Station & Lines — Station / Line tabs. The Station tab lists the
          5 highest integrated-risk stops and clicking a row flies the map to
          that stop (same payload as the Highest/Lowest shortcuts — the BE
          gives us lat/lng on every top_risky entry); the Line tab breaks the
          very_high bucket down by line. */}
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
                      const lineName = nameForRouteId(s.route_id, idToName);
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
                      const lineName = nameForRouteId(line.route_id, idToName);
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
    </PanelWrapper>
  );
}
