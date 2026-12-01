import { RISK_LEVEL_COLORS } from "../../utils/config";

// Last-resort raster URL. In practice this is never hit: the per-city source
// comes from RASTER_SOURCES (utils/floodRaster.js), and if a city is missing
// from there the layer is hidden instead of drawn — so `resolveLayerDomain`
// returns null and buildTilejsonUrl bails out before reading this value.
// Kept only so an unsupported city can be given a default later without
// touching the component.
export const FALLBACK_INTEGRATED_URL =
  "gs://titiler-ni/mcahpreal_cog_3857.tif";

export const INTEGRATED_LABEL = "Integrated Flood Risk";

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

// The rail-stop risk ramp is now built per city from the live domain —
// see buildRiskLevelRamp in utils/floodRaster.js.
