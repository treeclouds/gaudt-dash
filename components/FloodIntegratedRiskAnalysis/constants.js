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

const INTEGRATED_MIN = 0.49187866;
const INTEGRATED_MAX = 0.81515795;
export const colorIntegrated = TURBO_POSITIONS.map((pos, i) => ({
  value: INTEGRATED_MIN + pos * (INTEGRATED_MAX - INTEGRATED_MIN),
  color: TURBO_HEX[i],
}));


export const INTEGRATED_CONFIG = {
  label: "Integrated Flood Risk",
  color: "#1b8a3a",
  url: "gs://titiler-ni/mcahpreal_cog_3857.tif",
  band: 1,
  min: INTEGRATED_MIN,
  max: INTEGRATED_MAX,
  colormap: "turbo",
};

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
  KGL: "MRT Kajang Line",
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

// Spread the 5 risk-level colours evenly across the integrated score range.
// /haz/railstop has no integrated_level — only the numeric `integrated` score.
export const RISK_LEVEL_RAMP = [
  RISK_LEVEL_COLORS.very_low,
  RISK_LEVEL_COLORS.low,
  RISK_LEVEL_COLORS.medium,
  RISK_LEVEL_COLORS.high,
  RISK_LEVEL_COLORS.very_high,
].map((color, i, arr) => ({
  value:
    INTEGRATED_MIN + (i / (arr.length - 1)) * (INTEGRATED_MAX - INTEGRATED_MIN),
  color,
}));
