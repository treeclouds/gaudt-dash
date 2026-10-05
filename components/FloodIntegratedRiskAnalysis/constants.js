// Hazard boundary color scale — matches the legend gradient (light yellow → dark red/brown)
// Exported as an array so it can be reused for legends, descriptions, or other pages later.
export const colorHazard = [
  { value: 0.001, color: "#fff7bc" }, // very light yellow
  { value: 0.125, color: "#fec44f" }, // yellow-orange
  { value: 0.25, color: "#fd8d3c" }, // orange
  { value: 0.375, color: "#d95f0e" }, // red-orange
  { value: 0.501, color: "#993404" }, // dark brown/red
];

// Exposure raster color scale — sampled from matplotlib's `turbo` colormap,
// which is what the TiTiler exposure raster is styled with (`colormap_name:
// "turbo"` with `rescale: "0,0.3"` in index.js). Stops are placed at the
// 7 normalised positions 0.0, 0.167, 0.333, 0.5, 0.667, 0.833, 1.0 so the
// legend gradient and the raster render the same hue at the same value.
export const colorExposure = [
  { value: 0, color: "#30123b" }, // turbo(0.0)    — dark purple
  { value: 0.05, color: "#2b8aef" }, // turbo(0.17) — blue
  { value: 0.1, color: "#1ae0b8" }, // turbo(0.33) — cyan-green
  { value: 0.15, color: "#7bf03b" }, // turbo(0.50) — yellow-green
  { value: 0.2, color: "#fac03a" }, // turbo(0.67) — yellow-orange
  { value: 0.25, color: "#ed5a1a" }, // turbo(0.83) — orange-red
  { value: 0.3, color: "#7a0403" }, // turbo(1.0)   — dark red
];

// Vulnerability raster color scale — same matplotlib `turbo` colormap as
// `colorExposure`, but rescaled to the vulnerability raster's data range
// (min=0.09661, max=0.199991 in index.js). 7 stops at the 7 normalised
// positions 0.0, 0.167, …, 1.0 placed at the absolute values below so the
// Map Layers swatch gradient and the raster render the same hue at the
// same value. Stops computed once at module load — values are static.
const VULN_MIN = 0.09661;
const VULN_MAX = 0.199991;
const TURBO_HEX = [
  "#30123b", // turbo(0.0)    — dark purple
  "#2b8aef", // turbo(0.17) — blue
  "#1ae0b8", // turbo(0.33) — cyan-green
  "#7bf03b", // turbo(0.50) — yellow-green
  "#fac03a", // turbo(0.67) — yellow-orange
  "#ed5a1a", // turbo(0.83) — orange-red
  "#7a0403", // turbo(1.0)   — dark red
];
// Map the 7 normalised turbo stops (0, 0.167, …, 1.0) onto the vulnerability
// raster's value range so each stop's *value* matches its position.
const TURBO_POSITIONS = [0, 0.167, 0.333, 0.5, 0.667, 0.833, 1];
export const colorVulnerability = TURBO_POSITIONS.map((pos, i) => ({
  value: VULN_MIN + pos * (VULN_MAX - VULN_MIN),
  color: TURBO_HEX[i],
}));

// Integrated Flood Risk raster color scale — same matplotlib `turbo` colormap
// again, but rescaled to the integrated raster's data range (min=0.0168,
// max=0.4371, per the TiTiler config in INTEGRATED_CONFIG below). Stops sit at
// the absolute values so the Map Layers swatch, the RasterLegend and the
// raster itself all render the same hue at the same value.
//
// NB: the rail-stop dots on this page are painted from each stop's own
// `integrated` value on THIS scale, so `colorVulnerability` above is no longer
// read here — it survives only as the forked folder's original ramp. Keep the
// two separate regardless: the vulnerability domain (~0.1–0.2) would collapse
// into the purple end if it were stretched over this wider range.
const INTEGRATED_MIN = 0.0168;
const INTEGRATED_MAX = 0.4371;
export const colorIntegrated = TURBO_POSITIONS.map((pos, i) => ({
  value: INTEGRATED_MIN + pos * (INTEGRATED_MAX - INTEGRATED_MIN),
  color: TURBO_HEX[i],
}));

// Population choropleth ramp — light yellow → amber → orange → red → deep
// wine, sampled from the population legend gradient so the map fill, the
// panel swatch and the legend all read the same. Stops are normalised
// (0 → 1); the actual value domain is derived per city from the
// /haz/population features at render time (see
// buildPopulationColorExpression below).
export const POPULATION_RAMP = [
  { pos: 0.0, color: "#fefccb" }, // very light yellow
  { pos: 0.167, color: "#fbeea9" }, // light yellow
  { pos: 0.333, color: "#f7de8a" }, // yellow
  { pos: 0.5, color: "#edb462" }, // amber
  { pos: 0.667, color: "#de743c" }, // orange
  { pos: 0.833, color: "#c22d23" }, // red
  { pos: 1.0, color: "#771526" }, // deep wine
];

// Numeric `population` values across a FeatureCollection's features. Kept
// private and shared by the two builders below so the map paint and the
// legend can never resolve different domains.
function populationDomain(features) {
  const values = (features ?? [])
    .map((f) => f?.properties?.population)
    .filter((v) => typeof v === "number" && Number.isFinite(v));
  if (!values.length) return null;
  return { min: Math.min(...values), max: Math.max(...values) };
}

/**
 * Build everything the Population choropleth needs from one FeatureCollection:
 *
 *   color — a Mapbox `interpolate` expression that colours a polygon by its
 *           own `population` property, spanning the features' own min→max so
 *           the ramp fits whatever the active city's BE returns instead of a
 *           hardcoded range.
 *   scale — the same stops as absolute values, for the legend.
 *
 * Both come out of one call on purpose: the map and the legend are guaranteed
 * to share a domain, which is the bug class this page has hit before with the
 * raster/legend pair.
 *
 * Returns null when no feature carries a numeric `population`, so the caller
 * skips the layer rather than painting an invalid expression. When every
 * feature shares one value the domain is degenerate and `color` collapses to
 * the ramp's mid stop (there is nothing to interpolate between).
 */
export function buildPopulationChoropleth(features) {
  const domain = populationDomain(features);
  if (!domain) return null;

  const { min, max } = domain;
  const scale = POPULATION_RAMP.map(({ pos, color }) => ({
    value: min + pos * (max - min),
    color,
  }));

  const color =
    min === max
      ? POPULATION_RAMP[Math.floor(POPULATION_RAMP.length / 2)].color
      : [
          "interpolate",
          ["linear"],
          ["get", "population"],
          ...scale.flatMap(({ value, color }) => [value, color]),
        ];

  return { color, scale };
}

// Integrated Flood Risk raster (titiler COG) — served via TITILER_BASE_URL as
// a TileJSON raster source. Same shape as the SLOPE_CONFIG / EXPOSURE config
// blocks so the tilejson URL builder in index.js can stay generic.
export const INTEGRATED_CONFIG = {
  label: "Integrated Flood Risk",
  color: "#1b8a3a",
  url: "gs://titiler-ni/mcahpreal_cog_3857.tif",
  band: 1,
  min: INTEGRATED_MIN,
  max: INTEGRATED_MAX,
  colormap: "turbo",
};

// Categorical palette for rail buffer zones per route_id
export const ROUTE_COLORS = [
  "#e6194b",
  "#3cb44b",
  "#ffe119",
  "#4363d8",
  "#f58231",
  "#911eb4",
  "#46f0f0",
  "#f032e6",
  "#bcf60c",
  "#fabebe",
  "#008080",
  "#e6beff",
  "#9a6324",
  "#fffac8",
  "#800000",
  "#aaffc3",
];

/**
 * Build a Mapbox `match` expression array for a categorical property.
 * Usage: ["match", ["get", prop], ...buildCategoricalMatch(features, prop, palette), defaultColor]
 */
export function buildCategoricalMatch(features, prop, palette = ROUTE_COLORS) {
  if (!features?.length) return [];
  const unique = [
    ...new Set(features.map((f) => f.properties?.[prop]).filter(Boolean)),
  ];
  return unique.flatMap((value, i) => [value, palette[i % palette.length]]);
}

export const RAIL_ROUTE_COLORS = {
  "LRT Ampang Line": "#B5D3A5",
  "BRT Sunway Line": "#D0B99B",
  "LRT Kelana Jaya Line": "#F8DF8A",
  "MRT Kajang Line": "#97C9C4",
  "KL Monorail Line": "#C297D6",
  "LRT Sri Petaling Line": "#E093B0",
  "MRT Putrajaya Line": "#9CD3F8",
  "LRT Shah Alam Line": "#DFE67E",
};

// Short-name → RAIL_ROUTE_COLORS key. Needed because the BE sometimes ships
// `route_long` as a short token ("MRT") instead of the full name ("MRT Kajang
// Line"). Keeping this in one place means both the info panel and the rail
// route layer stay in sync without each having its own lookup logic.
export const ROUTE_NAME_ALIASES = {
  // /haz/railroute and /haz/ridership both ship `KGL` for the Kajang line
  // (verified against the live API). `MRT` is kept because older payloads and
  // the station-profile endpoint have used it.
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
export const RAIL_LEGEND = Object.entries(RAIL_ROUTE_COLORS).map(
  ([name, color]) => ({ name, color }),
);

// Slope raster (titiler COG) — served via TITILER_BASE_URL as a TileJSON raster source.
export const SLOPE_CONFIG = {
  label: "Slope",
  color: "#1b8a3a",
  url: "gs://titiler-ni/slope2_cog_3857.tif",
  band: 1,
  min: 0.3177362,
  max: 26.57758,
  colormap: "terrain_r",
};

// Elevation contour color ramp — hypsometric tint (low = green → high = white/brown).
// Used to color elevation contour lines by the `ELEV` property and drive the elevation legend.
export const colorElevation = [
  { value: -110, color: "#1a6b4a" },
  { value: 0, color: "#3d9e5f" },
  { value: 50, color: "#a8c26e" },
  { value: 100, color: "#e0d68a" },
  { value: 200, color: "#b98a4a" },
  { value: 300, color: "#8a5a3a" },
  { value: 400, color: "#ffffff" },
];

// Matches matplotlib's `terrain` colormap reversed (`terrain_r`), which is what the
// TiTiler slope raster is styled with. Normalized position → hex color.
const TERRAIN_R_STOPS = [
  { pos: 0.0, color: "#ffffff" },
  { pos: 0.25, color: "#805c54" },
  { pos: 0.5, color: "#ffff99" },
  { pos: 0.75, color: "#00cc66" },
  { pos: 0.85, color: "#0099ff" },
  { pos: 1.0, color: "#333399" },
];

// Slope legend ramp — same colors as the raster, mapped onto SLOPE_CONFIG.min → max.
export const colorSlope = TERRAIN_R_STOPS.map(({ pos, color }) => ({
  value: SLOPE_CONFIG.min + pos * (SLOPE_CONFIG.max - SLOPE_CONFIG.min),
  color,
}));
