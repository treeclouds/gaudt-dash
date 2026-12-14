import { RISK_LEVEL_COLORS } from "../../utils/config";

// Transit helpers (TRANSIT_MODE_COLORS, getTransitMode, buildTransitModeMatch)
// and the legend (buildRailLegend) now live in utils/floodRaster.js so all four
// flood pages share one definition. They are re-exported here only so existing
// imports keep working.
export {
  TRANSIT_MODE_COLORS,
  getTransitMode,
  getModeColor,
  buildTransitModeMatch,
  buildRouteLegendMatch,
  ROUTE_LEGEND_COLORS,
  getRouteLegendColor,
  DEFAULT_RAIL_COLOR,
  buildRailLegend,
} from "../../utils/floodRaster";

export const ROUTE_NAME_ALIASES = {
  MRT: "MRT Kajang Line",
  KGL: "MRT Kajang Line",
  PYL: "MRT Putrajaya Line",
  SA: "LRT Shah Alam Line",
  KJ: "LRT Kelana Jaya Line",
  MR: "KL Monorail Line",
  PH: "LRT Sri Petaling Line",
  AG: "LRT Ampang Line",
  BRT: "BRT Sunway Line",
};

export { RISK_LEVEL_COLORS };

export const RISK_LEVEL_LEGEND = [
  { name: "Very Low", color: RISK_LEVEL_COLORS.very_low },
  { name: "Low", color: RISK_LEVEL_COLORS.low },
  { name: "Medium", color: RISK_LEVEL_COLORS.medium },
  { name: "High", color: RISK_LEVEL_COLORS.high },
  { name: "Very High", color: RISK_LEVEL_COLORS.very_high },
];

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

// The slope legend ramp is built per city from the live domain —
// see buildRamp / TERRAIN_R_STOPS in utils/floodRaster.js.
//
// The hazard index domain is NOT hardcoded any more either: it comes from
// /haz/hazard_stats. See resolveHazardDomain / buildHazardRamp in
// utils/floodRaster.js, which the page uses with dataSummary.hazardStats.
