import { RISK_LEVEL_COLORS } from "../../utils/config";

// Hazard index domain — matches /haz/hazard_stats and the hazard_boundary grid for Kuala Lumpur.
const HAZARD_MIN = 0.739225;
const HAZARD_MAX = 0.985841;
const YLORBR_HEX = ["#fff7bc", "#fec44f", "#fd8d3c", "#d95f0e", "#993404"];

export const colorHazard = YLORBR_HEX.map((color, i) => ({
  value: HAZARD_MIN + (i / (YLORBR_HEX.length - 1)) * (HAZARD_MAX - HAZARD_MIN),
  color,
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

// Spread the 5 risk-level colours evenly across the hazard score range.
// /haz/railstop has no hazard_level property — only the numeric `hazard` score.
export const RISK_LEVEL_RAMP = [
  RISK_LEVEL_COLORS.very_low,
  RISK_LEVEL_COLORS.low,
  RISK_LEVEL_COLORS.medium,
  RISK_LEVEL_COLORS.high,
  RISK_LEVEL_COLORS.very_high,
].map((color, i, arr) => ({
  value: HAZARD_MIN + (i / (arr.length - 1)) * (HAZARD_MAX - HAZARD_MIN),
  color,
}));

// Last-resort slope raster URL. In practice this is never hit: the per-city
// source and its domain both come from RASTER_SOURCES (utils/floodRaster.js) —
// slope is the only layer with no *_stats endpoint, so its min/max is hardcoded
// there. If a city is missing, the layer is hidden rather than drawn, so
// `resolveLayerDomain` returns null and buildTilejsonUrl bails out before
// reading this value.
export const FALLBACK_SLOPE_URL = "gs://titiler-ni/slope2_cog_3857.tif";

export const SLOPE_LABEL = "Slope";

export const colorElevation = [
  { value: -110, color: "#1a6b4a" },
  { value: 0, color: "#3d9e5f" },
  { value: 50, color: "#a8c26e" },
  { value: 100, color: "#e0d68a" },
  { value: 200, color: "#b98a4a" },
  { value: 300, color: "#8a5a3a" },
  { value: 400, color: "#ffffff" },
];

// The slope legend ramp is now built per city from the live domain —
// see buildRamp / TERRAIN_R_STOPS in utils/floodRaster.js.
