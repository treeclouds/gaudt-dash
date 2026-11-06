import { RISK_LEVEL_COLORS } from "../../utils/config";

const TURBO_HEX = [
  "#30123b",
  "#2b8aef",
  "#1ae0b8",
  "#7bf03b",
  "#fac03a",
  "#ed5a1a",
  "#7a0403",
];
const TURBO_POSITIONS = [0, 0.167, 0.333, 0.5, 0.667, 0.833, 1];

export const EXPOSURE_CONFIG = {
  label: "Exposure Index",
  url: "gs://titiler-ni/exposureindex_cog_3857.tif",
  band: 1,
  min: 0.069908,
  max: 0.90065,
  colormap: "turbo",
};

// Derived from EXPOSURE_CONFIG so the legend and the map can never drift apart.
export const colorExposure = TURBO_POSITIONS.map((pos, i) => ({
  value: EXPOSURE_CONFIG.min + pos * (EXPOSURE_CONFIG.max - EXPOSURE_CONFIG.min),
  color: TURBO_HEX[i],
}));

export const TRANSIT_MODE_COLORS = {
  MRT: "#1E40AF",
  LRT: "#0891B2",
  Monorail: "#7C3AED",
  BRT: "#64748B",
};

export function getTransitMode(value) {
  if (typeof value !== "string") return null;
  const upper = value.toUpperCase();
  if (upper.startsWith("MRT") || upper === "KGL" || upper === "PYL") return "MRT";
  if (
    upper.startsWith("LRT") ||
    upper === "AG" ||
    upper === "KJ" ||
    upper === "PH" ||
    upper === "SA"
  )
    return "LRT";
  if (upper.startsWith("MONORAIL") || upper === "MR") return "Monorail";
  if (upper.startsWith("BRT")) return "BRT";
  return null;
}

export function buildTransitModeMatch(features, prop, colors = TRANSIT_MODE_COLORS) {
  if (!features?.length) return [];
  const unique = [
    ...new Set(features.map((f) => f.properties?.[prop]).filter(Boolean)),
  ];
  return unique.flatMap((value) => {
    const mode = getTransitMode(value);
    return mode ? [value, colors[mode]] : [];
  });
}

export const ROUTE_NAME_ALIASES = {
  MRT: "MRT Kajang Line",
  PYL: "MRT Putrajaya Line",
  SA: "LRT Shah Alam Line",
  KJ: "LRT Kelana Jaya Line",
  MR: "KL Monorail Line",
  PH: "LRT Sri Petaling Line",
  AG: "LRT Ampang Line",
  BRT: "BRT Sunway Line",
};

export const DEFAULT_RAIL_COLOR = "#1a1a1a";
export const RAIL_LEGEND = Object.entries(TRANSIT_MODE_COLORS).map(
  ([name, color]) => ({ name, color }),
);

export { RISK_LEVEL_COLORS };

export const RISK_LEVEL_LEGEND = [
  { name: "Very Low", color: RISK_LEVEL_COLORS.very_low },
  { name: "Low", color: RISK_LEVEL_COLORS.low },
  { name: "Medium", color: RISK_LEVEL_COLORS.medium },
  { name: "High", color: RISK_LEVEL_COLORS.high },
  { name: "Very High", color: RISK_LEVEL_COLORS.very_high },
];

// Spread the 5 risk-level colours evenly across the exposure score range.
// /haz/railstop features expose a numeric `exposure` property (no discrete
// `exposure_level` field), so we interpolate the score to pick a colour.
export const RISK_LEVEL_RAMP = [
  RISK_LEVEL_COLORS.very_low,
  RISK_LEVEL_COLORS.low,
  RISK_LEVEL_COLORS.medium,
  RISK_LEVEL_COLORS.high,
  RISK_LEVEL_COLORS.very_high,
].map((color, i, arr) => ({
  value: EXPOSURE_CONFIG.min + (i / (arr.length - 1)) * (EXPOSURE_CONFIG.max - EXPOSURE_CONFIG.min),
  color,
}));

