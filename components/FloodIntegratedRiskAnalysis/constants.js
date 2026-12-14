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

// Transit helpers and the legend now live in utils/floodRaster.js so all four
// flood pages share one definition. Re-exported here for existing imports.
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
