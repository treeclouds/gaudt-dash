import { useMemo, useState } from "react";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import Switch from "@mui/material/Switch";
import { CustomTooltip } from "../../../utils/formatter";
import {
  RAIL_ROUTE_COLORS,
  ROUTE_NAME_ALIASES,
  DEFAULT_RAIL_COLOR,
  colorExposure,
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
  VeryHighBanner,
  ExtremesSection,
  ExtremeRow,
  ExtremeLabel,
  ExtremeValue,
  Tabs,
  Tab,
  PanelTable,
  PanelTh,
  PanelTd,
  PanelTableRank,
  PanelTableValue,
  EllipsisCell,
  TooltipLegendContainer,
  TooltipLegendIntro,
  TooltipLegend,
  TooltipLegendRow,
  TooltipLegendSwatch,
  TooltipLegendBody,
  TooltipLegendNameRow,
  TooltipLegendNameText,
  TooltipLegendRange,
  TooltipLegendDesc,
  LayerRow,
  LayerLabelGroup,
  LayerLabel,
  LayerSwatch,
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

// format helper — exposure scores are 0..0.3 in the BE, render with 3 decimals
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
  "Exposure breakdown for the clicked station within the buffer radius. Hazard and vulnerability fields apply to integrated views only.";

const WEATHER_INFO =
  "Long-term annual weather summary used to characterise the flood-prone climate of this city. Average rainfall, total rainy days, and peak single-event precipitation are aggregated from historical observations.";

const MAP_LAYERS_INFO =
  "Toggle the raster overlays rendered on the map. Turning a layer off hides both the layer and its gradient legend so they stay in sync.";

const RIDERSHIP_INFO =
  "Annual ridership per transit line. Rows come pre-sorted from the BE (highest first). route_id is the short token the BE uses; route_name is the human-readable name. total_transfer is the count of stations on the line that act as transfer points to other lines.";

const TRANSFER_INFO =
  "Per-line count of transfer stations (stops that connect to another line). Bar height is normalised to the line with the most transfers; the legend underneath maps each colour back to its line name.";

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

// Tooltip body for the Hazard Score Levels section. The 5-level legend used
// to render inline in the section body (taking ~150px of vertical space);
// now it lives behind the info icon. MUI's Tooltip accepts JSX in `title`,
// so we render the same HAZARD_LEVELS rows in a compact tooltip variant.
// Defined after HAZARD_LEVELS to avoid a TDZ ReferenceError on module load.
const HAZARD_LEVELS_TOOLTIP = (
  <TooltipLegendContainer>
    <TooltipLegendIntro>
      Hazard index is split into 5 equal-width bins from Very High (most
      at-risk) to Very Low. Hover any level to read its description.
    </TooltipLegendIntro>
    <TooltipLegend>
      {HAZARD_LEVELS.map((level) => (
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

// The 5 exposure levels. Ranges are 0.06-wide bins spanning 0.000 → 0.300,
// matching the exposure raster's rescale in `index.js` (min=0, max=0.3).
// Colours come from the reference screenshot: dark→light warm at the high
// end (very_high brown → high red → medium orange) then cool blue at the
// low end (low light blue → very_low deeper blue) so the ramp reads as a
// diverging palette instead of a single-hue scale.
const EXPOSURE_LEVELS = [
  {
    key: "very_high",
    name: "Very High",
    range: "0.240 – 0.300",
    color: "#993404",
    description: "Highest exposure — transit assets most exposed to flooding",
  },
  {
    key: "high",
    name: "High",
    range: "0.180 – 0.240",
    color: "#d7301f",
    description: "High exposure",
  },
  {
    key: "medium",
    name: "Medium",
    range: "0.120 – 0.180",
    color: "#fc8d59",
    description: "Moderate exposure",
  },
  {
    key: "low",
    name: "Low",
    range: "0.060 – 0.120",
    color: "#6baed6",
    description: "Low exposure",
  },
  {
    key: "very_low",
    name: "Very Low",
    range: "0.000 – 0.060",
    color: "#2171b5",
    description: "Lowest exposure — transit assets least exposed to flooding",
  },
];

// Tooltip body for the Exposure Score Levels section. Same compact layout as
// HAZARD_LEVELS_TOOLTIP, but the top of the tooltip is the bold "Exposure
// Index Level" title (from the reference screenshot) instead of a paragraph
// intro. Defined after EXPOSURE_LEVELS to avoid a TDZ ReferenceError.
const EXPOSURE_LEVELS_TOOLTIP = (
  <TooltipLegendContainer>
    <TooltipLegendTitle>Exposure Index Level</TooltipLegendTitle>
    <TooltipLegend>
      {EXPOSURE_LEVELS.map((level) => (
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
  exposureVisible = true,
  onToggleExposure,
}) {
  // Build a CSS linear-gradient string from the 7-stop turbo scale. Used by
  // LayerSwatch so the panel previews exactly the same gradient that
  // RasterLegend renders on the map. Built once at mount (stops are static).
  const exposureGradient = useMemo(() => {
    const stops = colorExposure.map((s) => s.color).join(", ");
    return `linear-gradient(to right, ${stops})`;
  }, []);
  const idToName = useMemo(() => buildRouteIdToName(railRoute), [railRoute]);
  // Top 5 toggle — "station" shows the per-station table; "line" pivots to the
  // per-line very_high breakdown. Default to station since that's the more
  // common view (and matches the section title).
  const [top5Tab, setTop5Tab] = useState("station");
  const hazardStats = dataSummary?.hazardStats;
  const exposureStationLevels = dataSummary?.exposureStationLevels;
  const stationProfile = dataSummary?.stationProfileData;
  const ridershipData = dataSummary?.ridershipData;
  const exposureStats = dataSummary?.exposureStats;

  console.log("FloodRiskInfoPanel ridershipData", ridershipData);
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

  // Per-level station counts. Each card in the Exposure Index section reads
  // from its own bucket — we no longer combine high + very_high into one
  // number. Defaults to 0 when the BE omits a bucket so we never render
  // "NaN".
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

  const maxLineAvg = lineScores.reduce((m, l) => (l.avg > m ? l.avg : m), 0);

  const hasAnyData =
    hazardStats ||
    exposureStats ||
    lineScores.length ||
    topRisky.length ||
    stationProfile ||
    (Array.isArray(ridershipData) && ridershipData.length);

  console.log("floodRainRecord", floodRainRecord);
  return (
    <PanelWrapper>
      {!hasAnyData && (
        <EmptyText>
          Loading data — sections will appear once the API responds.
        </EmptyText>
      )}

      {/* Map Layers — toggle raster overlays on/off. Sits at the top so the user
          can decide what data to look at before scrolling into the analysis. */}
      <InfoSection title="Map Layers" infoText={MAP_LAYERS_INFO}>
        <LayerRow>
          <LayerLabelGroup>
            <LayerLabel>Exposure Index</LayerLabel>
            <LayerSwatch $gradient={exposureGradient} aria-hidden="true" />
          </LayerLabelGroup>
          <Switch
            checked={exposureVisible}
            onChange={onToggleExposure}
            inputProps={{ "aria-label": "Toggle Exposure Index layer" }}
            size="small"
          />
        </LayerRow>
      </InfoSection>

      {/* Exposure Index — mirrors Hazard Index: 3-up score spread (Min/Avg/Max)
          + 2-up at-risk station counts (High / Very High). Reuses the same
          highOnlyCount / veryHighCount vars derived from exposureStationLevels
          so the numbers stay consistent with the Score by Line + Top 5
          sections below. Hidden until postExposureStatsFunction + the per-level
          breakdown land. */}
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

      {/* Hazard Index — 5 cards: Min / Avg / Max (3-up) + High / Very High (2-up) */}
      {hazardStats && (
        <InfoSection
          title="Hazard Index"
          infoText={HAZARD_INFO}
          titleColor="blue"
        >
          {/* Row 1 — score spread (reuses the 3-up StatsList from the now-removed
              Statistics section so the headline numbers stay visible without
              scrolling). Uppercased labels match the old StatsList styling. */}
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

          {/* Row 2 — at-risk station counts, one card per bucket so the user
              sees exactly how many stations sit at each level instead of a
              single rolled-up number. */}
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

      {/* Ridership by Line — per-line ridership + short-id table from
          /haz/ridership (dataSummary.ridershipData). Sorted desc by ridership
          on the BE side, so we preserve that order here. */}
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
                <PanelTh>route_id</PanelTh>
                <PanelTh>route_name</PanelTh>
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
                    <PanelTableValue>
                      {fmtNum(row.ridership)}
                    </PanelTableValue>
                  </PanelTd>
                  <PanelTd>
                    <PanelTableValue>{row.total_transfer}</PanelTableValue>
                  </PanelTd>
                </tr>
              ))}
            </tbody>
          </PanelTable>
        </InfoSection>
      )}

      {/* Total Transfer Stations — bar chart of total_transfer per line, fed
          by /haz/ridership. Mirrors the Annual Weather Criteria layout
          (track → fill → number → label per cell) but uses each line's
          RAIL_ROUTE_COLORS swatch via the same colorForRouteId lookup as
          Score by Line so the chart stays in sync with the map. Bar height
          is proportional to the max across all lines so the tallest bar is
          always full. Sits right after Ridership by Line since they share
          the same payload. */}
      {Array.isArray(ridershipData) && ridershipData.length > 0 && (
        <InfoSection title="Total Transfer Stations" infoText={TRANSFER_INFO}>
          <TransferHeading>Total Transfer Stations by Line</TransferHeading>

          {(() => {
            // Bar normalisation needs the max across all lines. Computed
            // here (not at module scope) so it stays in sync with whatever
            // ridershipData the BE returns for the active city.
            const maxTransfer = ridershipData.reduce(
              (m, r) =>
                typeof r.total_transfer === "number" &&
                r.total_transfer > m
                  ? r.total_transfer
                  : m,
              0,
            );
            return (
              <TransferGrid>
                {ridershipData.map((row) => {
                  const color = colorForRouteId(row.route_id, idToName);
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
              const color = colorForRouteId(row.route_id, idToName);
              const name = nameForRouteId(row.route_id, idToName);
              return (
                <TransferLegendItem key={`legend-${row.route_id}`}>
                  <TransferLegendSwatch $color={color} />
                  <TransferLegendName title={name}>{name}</TransferLegendName>
                </TransferLegendItem>
              );
            })}
          </TransferLegend>

          <TransferNote>Number of transfer stations per rail line.</TransferNote>
        </InfoSection>
      )}

      {/* Exposure Score Levels — 5-level legend moved to tooltip; body keeps
          the highest/lowest stops. The "X stations are in the very high
          exposure level" headline lives inside the Top 5 Line tab below. */}
      <InfoSection title="Exposure Score Levels" infoText={EXPOSURE_LEVELS_TOOLTIP}>
        {/* Highest + lowest exposure stations, side-by-side. Both come from
            the BE with lat/lng, so the parent flies the map to the chosen
            stop. Rendered as styled <button> (see element.js) so hover state
            + a11y work out of the box. */}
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
                  {highestStation.stop_name} (
                  {nameForRouteId(highestStation.route_id, idToName)}) —{" "}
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
                  {lowestStation.stop_name} (
                  {nameForRouteId(lowestStation.route_id, idToName)}) —{" "}
                  <strong>{fmt3(lowestStation.value)}</strong>
                </ExtremeValue>
              </ExtremeRow>
            )}
          </ExtremesSection>
        )}
      </InfoSection>

      {/* Top 5 Station & Lines — Station / Line tabs */}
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
                      // Same payload as the Highest/Lowest buttons — BE gives
                      // us lat/lng on every top_risky entry so a click flies
                      // the map to the picked stop and fetches its profile.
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
                    <WeatherValue>{m.value}</WeatherValue>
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
