import { useMemo } from "react";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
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
  StationRow,
  StationRank,
  StationInfo,
  StationName,
  StationLine,
  StationScore,
  StatsList,
  StatsRow,
  StatsLabel,
  StatsValue,
  StationProfileHeader,
  StationProfileName,
  HazardBadge,
  ProfileGrid,
  ProfileItem,
  ProfileLabel,
  ProfileValue,
  EmptyText,
  WeatherGrid,
  WeatherCell,
  WeatherBarTrack,
  WeatherBarFill,
  WeatherValue,
  WeatherLabel,
  LevelRow,
  LevelSwatch,
  LevelInfo,
  LevelNameRow,
  LevelName,
  LevelRange,
  LevelDesc,
  VeryHighBanner,
  BreakdownList,
  BreakdownRow,
  BreakdownName,
  BreakdownCount,
  ExtremesSection,
  ExtremeRow,
  ExtremeLabel,
  ExtremeValue,
} from "./element";

// format helper — hazard scores are 0..0.5 in the BE, render with 3 decimals
const fmt3 = (n) => (typeof n === "number" ? n.toFixed(3) : n);
const fmtNum = (n) => (typeof n === "number" ? n.toLocaleString() : "—");

const HAZARD_INFO =
  "Hazard Index shows how likely an area is to experience flooding and how severe the flooding could be. It considers factors such as rainfall, land elevation, and nearby rivers to help identify areas that may be at greater flood risk.";

const SCORE_BY_LINE_INFO =
  "Average hazard score per transit line, sorted descending. Bar length is proportional to the highest-scoring line.";

const TOP5_INFO =
  "Five stations with the highest hazard score (very_high level). Click a stop on the map for the full profile.";

const STATS_INFO =
  "Minimum, average, and maximum hazard index across all stations.";

const PROFILE_INFO =
  "Hazard breakdown for the clicked station within the buffer radius. Exposure and vulnerability fields apply to integrated views only.";

const LEVELS_INFO =
  "Hazard index is split into 5 equal-width bins (0.1 wide) between the city min (0.001) and max (0.501). The very high bucket also lists which transit lines contribute the most at-risk stations, plus the single highest and lowest scoring stops.";

const WEATHER_INFO =
  "Long-term annual weather summary used to characterise the flood-prone climate of this city. Average rainfall, total rainy days, and peak single-event precipitation are aggregated from historical observations.";

// Annual weather metrics — order, label, colour, and unit suffix. Values come
// from /haz/floodrain as strings; the panel parses them to numbers for the
// bar fill and back to a fixed 3-decimal string for the headline number.
// Max value drives the bar normalisation (so the tallest bar is always 100%).
const WEATHER_METRICS = [
  {
    key: "average_rainfall",
    label: "Average Rainfall (mm)",
    color: "#3a8137", // green
  },
  {
    key: "number_of_rainfall_days",
    label: "Number of Rainfall Days",
    color: "#d97706", // orange
  },
  {
    key: "max_precipitation",
    label: "Max Precipitation (mm)",
    color: "#2f54eb", // blue
  },
];

// The 5 hazard levels. Colours mirror `colorHazard` in constants.js so the
// legend gradient and the panel swatches stay visually consistent. Ranges are
// 0.1-wide bins spanning min(0.001) → max(0.501) — matches the BE grouping
// shown in the design wireframe (very_high 0.401–0.501, …, very_low 0.001–0.101).
const HAZARD_LEVELS = [
  {
    key: "very_high",
    name: "Very High",
    range: "0.401 – 0.501",
    color: "#993404",
    description: "Highest flood hazard — areas most likely to flood",
  },
  {
    key: "high",
    name: "High",
    range: "0.301 – 0.401",
    color: "#d95f0e",
    description: "High flood hazard",
  },
  {
    key: "medium",
    name: "Medium",
    range: "0.201 – 0.301",
    color: "#fd8d3c",
    description: "Moderate flood hazard",
  },
  {
    key: "low",
    name: "Low",
    range: "0.101 – 0.201",
    color: "#fec44f",
    description: "Low flood hazard",
  },
  {
    key: "very_low",
    name: "Very Low",
    range: "0.001 – 0.101",
    color: "#fff7bc",
    description: "Lowest flood hazard — areas least likely to flood",
  },
];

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
      </SectionTitleBar>
      <SectionBody>{children}</SectionBody>
    </Section>
  );
}

export default function FloodRiskInfoPanel({
  dataSummary,
  railRoute,
  onSelectStation,
}) {
  const idToName = useMemo(() => buildRouteIdToName(railRoute), [railRoute]);
  const hazardStats = dataSummary?.hazardStats;
  const hazardStationLevels = dataSummary?.hazardStationLevels;
  const stationProfile = dataSummary?.stationProfileData;
  // BE returns [{ average_rainfall, number_of_rainfall_days, max_precipitation }]
  // (single-element array). All three values arrive as strings.
  const floodRainRecord = Array.isArray(dataSummary?.floodRain)
    ? dataSummary.floodRain[0]
    : null;
  const lineScores = Array.isArray(hazardStationLevels?.line_scores)
    ? [...hazardStationLevels.line_scores].sort((a, b) => b.avg - a.avg)
    : [];

  const topRisky = Array.isArray(hazardStationLevels?.top_risky)
    ? [...hazardStationLevels.top_risky]
        .sort((a, b) => b.value - a.value)
        .slice(0, 5)
    : [];

  // sum of high + very_high counts — the "Stations at High / Very High risk"
  // number in the top-right card. The BE may not always include both buckets,
  // so default each to 0 to avoid NaN — not masking, just respecting absence.
  const highCount =
    (hazardStationLevels?.levels?.high?.count ?? 0) +
    (hazardStationLevels?.levels?.very_high?.count ?? 0);

  const veryHighByLine = Array.isArray(
    hazardStationLevels?.levels?.very_high?.lines,
  )
    ? [...hazardStationLevels.levels.very_high.lines].sort(
        (a, b) => b.count - a.count,
      )
    : [];

  const highestStation = hazardStationLevels?.highest ?? null;
  const lowestStation = hazardStationLevels?.lowest ?? null;
  const veryHighCount = hazardStationLevels?.levels?.very_high?.count ?? 0;

  const maxLineAvg = lineScores.reduce((m, l) => (l.avg > m ? l.avg : m), 0);

  const hasAnyData =
    hazardStats || lineScores.length || topRisky.length || stationProfile;

  return (
    <PanelWrapper>
      {!hasAnyData && (
        <EmptyText>
          Loading hazard data — sections will appear once the API responds.
        </EmptyText>
      )}

      {/* Hazard Index — avg + high/very-high count */}
      {hazardStats && (
        <InfoSection
          title="Hazard Index"
          infoText={HAZARD_INFO}
          titleColor="blue"
        >
          <StatGrid>
            <StatCard>
              <StatLabel>Average Hazard Index</StatLabel>
              <StatValue>{fmt3(hazardStats.avg)}</StatValue>
            </StatCard>
            <StatCard>
              <StatLabel>Stations at High / Very High risk</StatLabel>
              <StatValue>{highCount}</StatValue>
            </StatCard>
          </StatGrid>
        </InfoSection>
      )}

      {/* Station Profile — always visible, empty state when no stop is clicked */}
      <InfoSection title="Station Profile" infoText={PROFILE_INFO}>
        <StationProfileHeader>
          <StationProfileName>
            {stationProfile?.stop_name ?? "Click a rail stop on the map"}
          </StationProfileName>
          {stationProfile?.hazard_level && (
            <HazardBadge>
              {String(stationProfile.hazard_level).replace("_", " ")}
            </HazardBadge>
          )}
        </StationProfileHeader>

        {!stationProfile ? (
          <ProfileGrid>
            <ProfileItem>
              <ProfileLabel>Hazard</ProfileLabel>
              <ProfileValue>—</ProfileValue>
            </ProfileItem>
            <ProfileItem>
              <ProfileLabel>Integrated</ProfileLabel>
              <ProfileValue>—</ProfileValue>
            </ProfileItem>
            <ProfileItem>
              <ProfileLabel>Exposure</ProfileLabel>
              <ProfileValue>—</ProfileValue>
            </ProfileItem>
            <ProfileItem>
              <ProfileLabel>Vulnerability</ProfileLabel>
              <ProfileValue>—</ProfileValue>
            </ProfileItem>
            <ProfileItem>
              <ProfileLabel>Elevation</ProfileLabel>
              <ProfileValue>—</ProfileValue>
            </ProfileItem>
            <ProfileItem>
              <ProfileLabel>Slope</ProfileLabel>
              <ProfileValue>—</ProfileValue>
            </ProfileItem>
            <ProfileItem>
              <ProfileLabel>Population</ProfileLabel>
              <ProfileValue>—</ProfileValue>
            </ProfileItem>
            <ProfileItem>
              <ProfileLabel>Town</ProfileLabel>
              <ProfileValue>—</ProfileValue>
            </ProfileItem>
          </ProfileGrid>
        ) : (
          <ProfileGrid>
            <ProfileItem>
              <ProfileLabel>Hazard</ProfileLabel>
              <ProfileValue>{fmt3(stationProfile.hazard)}</ProfileValue>
            </ProfileItem>
            <ProfileItem>
              <ProfileLabel>Integrated</ProfileLabel>
              <ProfileValue>
                {fmt3(stationProfile.integrated)}
                {stationProfile.integrated_level
                  ? ` · ${stationProfile.integrated_level}`
                  : ""}
              </ProfileValue>
            </ProfileItem>
            <ProfileItem>
              <ProfileLabel>Exposure</ProfileLabel>
              <ProfileValue>
                {stationProfile.exposure == null
                  ? "—"
                  : `${fmt3(stationProfile.exposure)}${
                      stationProfile.exposure_level
                        ? ` · ${stationProfile.exposure_level}`
                        : ""
                    }`}
              </ProfileValue>
            </ProfileItem>
            <ProfileItem>
              <ProfileLabel>Vulnerability</ProfileLabel>
              <ProfileValue>
                {stationProfile.vulnerability == null
                  ? "—"
                  : `${fmt3(stationProfile.vulnerability)}${
                      stationProfile.vulnerability_level
                        ? ` · ${stationProfile.vulnerability_level}`
                        : ""
                    }`}
              </ProfileValue>
            </ProfileItem>
            <ProfileItem>
              <ProfileLabel>Elevation</ProfileLabel>
              <ProfileValue>
                {typeof stationProfile.elevation === "number"
                  ? `${stationProfile.elevation} m`
                  : "—"}
              </ProfileValue>
            </ProfileItem>
            <ProfileItem>
              <ProfileLabel>Slope</ProfileLabel>
              <ProfileValue>
                {typeof stationProfile.slope === "number"
                  ? `${stationProfile.slope}°`
                  : "—"}
              </ProfileValue>
            </ProfileItem>
            <ProfileItem>
              <ProfileLabel>Population</ProfileLabel>
              <ProfileValue>{fmtNum(stationProfile.population)}</ProfileValue>
            </ProfileItem>
            <ProfileItem>
              <ProfileLabel>Town</ProfileLabel>
              <ProfileValue>{stationProfile.town_name ?? "—"}</ProfileValue>
            </ProfileItem>
          </ProfileGrid>
        )}
      </InfoSection>

      {/* Score by Line */}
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

      {/* Hazard Score Levels — 5-level legend + per-line very_high breakdown + extremes */}
      <InfoSection title="Hazard Score Levels" infoText={LEVELS_INFO}>
        {/* 5 levels with colour swatch + range + description */}
        {HAZARD_LEVELS.map((level) => (
          <LevelRow key={level.key}>
            <LevelSwatch $color={level.color} />
            <LevelInfo>
              <LevelNameRow>
                <LevelName>{level.name}</LevelName>
                <LevelRange>{level.range}</LevelRange>
              </LevelNameRow>
              <LevelDesc>{level.description}</LevelDesc>
            </LevelInfo>
          </LevelRow>
        ))}

        {/* Headline: "23 stations are in the very high hazard level." */}
        {veryHighCount > 0 && (
          <VeryHighBanner>
            <strong>{veryHighCount}</strong> stations are in the very high
            hazard level.
          </VeryHighBanner>
        )}

        {/* Per-line breakdown of very_high stations (sorted desc by count) */}
        {veryHighByLine.length > 0 && (
          <BreakdownList>
            {veryHighByLine.map((line) => (
              <BreakdownRow key={line.route_id}>
                <BreakdownName>
                  {nameForRouteId(line.route_id, idToName)}
                </BreakdownName>
                <BreakdownCount>{line.count} stations</BreakdownCount>
              </BreakdownRow>
            ))}
          </BreakdownList>
        )}

        {/* Highest + lowest hazard stations, separated by a divider.
            Both come from the BE with lat/lng, so the parent can fly the
            map to them when the user clicks a row. */}
        {(highestStation || lowestStation) && (
          <ExtremesSection>
            {highestStation && (
              <ExtremeRow
                as="button"
                style={{
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  textAlign: "left",
                  padding: 0,
                }}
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
              >
                <ExtremeLabel>Highest hazard</ExtremeLabel>
                <ExtremeValue>
                  {highestStation.stop_name} (
                  {nameForRouteId(highestStation.route_id, idToName)}) —{" "}
                  <strong>{fmt3(highestStation.value)}</strong>
                </ExtremeValue>
              </ExtremeRow>
            )}
            {lowestStation && (
              <ExtremeRow
                as="button"
                style={{
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  textAlign: "left",
                  padding: 0,
                }}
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
              >
                <ExtremeLabel>Lowest hazard</ExtremeLabel>
                <ExtremeValue>
                  {lowestStation.stop_name} (
                  {nameForRouteId(lowestStation.route_id, idToName)}) —{" "}
                  <strong>{fmt3(lowestStation.value)}</strong>
                </ExtremeValue>
              </ExtremeRow>
            )}
          </ExtremesSection>
        )}
      </InfoSection>

      {/* Top 5 High / Very High Stations */}
      <InfoSection title="Top 5 High / Very High Stations" infoText={TOP5_INFO}>
        {topRisky.length === 0 ? (
          <EmptyText>No high-risk stations.</EmptyText>
        ) : (
          topRisky.map((s, i) => (
            <StationRow key={`${s.route_id}-${s.stop_id}-${i}`}>
              <StationRank>{i + 1}</StationRank>
              <StationInfo>
                <StationName title={s.stop_name}>{s.stop_name}</StationName>
                <StationLine>
                  ({nameForRouteId(s.route_id, idToName)})
                </StationLine>
              </StationInfo>
              <StationScore>{fmt3(s.value)}</StationScore>
            </StationRow>
          ))
        )}
      </InfoSection>

      {/* Hazard Index Statistics — min/avg/max */}
      {hazardStats && (
        <InfoSection title="Hazard Index Statistics" infoText={STATS_INFO}>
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
        </InfoSection>
      )}

      {/* Annual Weather Criteria — last section, driven by /haz/floodrain */}
      {floodRainRecord && (
        <InfoSection title="Annual Weather Criteria" infoText={WEATHER_INFO}>
          {(() => {
            // Parse + collect max for bar normalisation. Values arrive as
            // strings from the BE — parseFloat, not Number, to keep NaN out
            // for empty fields rather than falling through to 0.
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
                    <WeatherValue>{m.value.toFixed(3)}</WeatherValue>
                    <WeatherLabel>{m.label}</WeatherLabel>
                  </WeatherCell>
                ))}
              </WeatherGrid>
            );
          })()}
        </InfoSection>
      )}
    </PanelWrapper>
  );
}
