import { TITILER_BASE_URL } from "../api/saga";
import { RISK_LEVEL_COLORS } from "./config";

// ---------------------------------------------------------------------------
// Per-city flood raster sources.
//
// `url` / `colormap` / `band` are always hardcoded — there is no backend API for
// raster paths.
//
// `min` / `max` are hardcoded fallback domains. They make the raster render
// immediately on first paint (so react-map-gl/mapbox-gl never sees a raster
// Source mount late with an undefined URL). Once the page's *_stats response
// arrives, `resolveDomain` replaces them with the live backend values. For
// `slope` there is no *_stats endpoint, so the hardcoded domain is the only
// source of truth.
// ---------------------------------------------------------------------------

export const RASTER_SOURCES = {
  kuala_lumpur: {
    integrated: {
      url: "gs://titiler-ni/mcahpreal_cog_3857.tif",
      band: 1,
      colormap: "turbo",
      min: 0.49187866,
      max: 0.81515795,
    },
    exposure: {
      url: "gs://titiler-ni/exposureindex_cog_3857.tif",
      band: 1,
      colormap: "turbo",
      min: 0.069908,
      max: 0.90065,
    },
    vulnerability: {
      url: "gs://titiler-ni/vulnerabilityindex_cog_3857.tif",
      band: 1,
      colormap: "turbo",
      min: 0.177753,
      max: 0.817389,
    },
    slope: {
      url: "gs://titiler-ni/slope2_cog_3857.tif",
      band: 1,
      colormap: "terrain_r",
      // No /haz/slope_stats endpoint — domain stays hardcoded.
      min: 0.3177362,
      max: 26.57758,
    },
  },

  jakarta: {
    integrated: {
      url: "gs://titiler-ni/jakarta/finalmcahp.tif",
      band: 1,
      colormap: "turbo",
      min: 0.12888137,
      max: 0.7022007,
    },
    // Not currently read by any component: the Risk Analysis tab draws the
    // hazardBoundary GeoJSON, not this TIFF. Kept because the asset exists and
    // a raster-based hazard view may be added later.
    hazard: {
      url: "gs://titiler-ni/jakarta/hazardindex.tif",
      band: 1,
      colormap: "turbo",
      min: 0.0064264284,
      max: 0.86415285,
    },
    exposure: {
      url: "gs://titiler-ni/jakarta/exposureindex.tif",
      band: 1,
      colormap: "turbo",
      min: 0.00013066136,
      max: 0.87488526,
    },
    vulnerability: {
      url: "gs://titiler-ni/jakarta/vulnerabilityindex.tif",
      band: 1,
      colormap: "turbo",
      min: 0.056788623,
      max: 0.7603084,
    },
    slope: {
      url: "gs://titiler-ni/jakarta/slope.tif",
      band: 1,
      colormap: "terrain_r",
      // No /haz/slope_stats endpoint — domain stays hardcoded.
      min: 0.077074945,
      max: 29.153181,
    },
  },

  bangkok: {
    integrated: {
      url: "gs://titiler-ni/bangkok/mcahp2.tif",
      band: 1,
      colormap: "turbo",
      min: 0.23022626,
      max: 0.7777599,
    },
    // Not currently read by any component — see the note in `jakarta.hazard`.
    hazard: {
      url: "gs://titiler-ni/bangkok/hazard-index2.tif",
      band: 1,
      colormap: "turbo",
      min: 0.6860917,
      max: 0.9316767,
    },
    exposure: {
      url: "gs://titiler-ni/bangkok/exposureindex2.tif",
      band: 1,
      colormap: "turbo",
      min: 0.0070395917,
      max: 0.9999986,
    },
    vulnerability: {
      // NOTE: the filename contains a literal space. It must never be
      // concatenated into a URL by hand — always go through URLSearchParams
      // (see buildTilejsonUrl), which encodes it as %20.
      url: "gs://titiler-ni/bangkok/vulnerability index2.tif",
      band: 1,
      colormap: "turbo",
      min: 0.052630473,
      max: 0.6298137,
    },
    slope: {
      url: "gs://titiler-ni/bangkok/slope2.tif",
      band: 1,
      colormap: "terrain_r",
      // No /haz/slope_stats endpoint — domain stays hardcoded.
      min: 0.00081040215,
      max: 93.0,
    },
  },
};

const normalizeCity = (value) =>
  typeof value === "string" ? value.toLowerCase().trim() : "";

/**
 * Look up the raster source for a city + layer.
 * Returns null when the city has no entry for that layer — callers fall back to
 * FALLBACK_*_URL or hide the layer. We never fall back to another city's raster,
 * because a wrong-region heatmap is more misleading than none.
 */
export function getRasterSource(sharedValue, layer) {
  const city = normalizeCity(sharedValue);
  if (!city || !layer) return null;
  return RASTER_SOURCES[city]?.[layer] ?? null;
}

const isFiniteNumber = (v) => typeof v === "number" && Number.isFinite(v);

/**
 * Resolve the colour domain for a layer.
 *
 * Priority:
 *   1. `stats` ({ min, max }) from the *_stats API — the live, backend-authoritative
 *      range. Used by integrated / hazard / exposure / vulnerability.
 *   2. `source.min` / `source.max` — hardcoded fallback, which is also the only
 *      option for slope (no stats endpoint exists). These values let the raster
 *      render immediately on first paint before any API response.
 *   3. null — no domain known; caller hides the raster rather than guessing.
 */
export function resolveDomain(source, stats) {
  if (isFiniteNumber(stats?.min) && isFiniteNumber(stats?.max)) {
    return { min: stats.min, max: stats.max };
  }
  if (isFiniteNumber(source?.min) && isFiniteNumber(source?.max)) {
    return { min: source.min, max: source.max };
  }
  return null;
}

/** Build the TiTiler TileJSON URL for one raster source + domain. */
export function buildTilejsonUrl(source, domain) {
  if (!source?.url || !domain) return null;
  const params = new URLSearchParams({
    url: source.url,
    bidx: String(source.band ?? 1),
    rescale: `${domain.min},${domain.max}`,
    colormap_name: source.colormap ?? "turbo",
  });
  // URLSearchParams uses form encoding, which turns a space into "+". That is
  // legal for query strings, but TiTiler treats `url` as an opaque resource
  // path and some proxies do not decode "+". Force %20 so a filename such as
  // "vulnerability index2.tif" (Bangkok) is unambiguous everywhere.
  const query = params.toString().replace(/\+/g, "%20");
  return `${TITILER_BASE_URL}/cog/WebMercatorQuad/tilejson.json?${query}`;
}

/**
 * Resolve the domain for a city+layer in one step, returning null when the city
 * has no raster config.
 *
 * This is the guard that keeps an unsupported city from silently rendering a
 * different city's heatmap: without a source there is no raster to draw, so the
 * caller hides the layer instead of reusing the FALLBACK_*_URL path. A wrong
 * region is far more misleading than a missing one.
 */
export function resolveLayerDomain(sharedValue, layer, stats) {
  const source = getRasterSource(sharedValue, layer);
  if (!source) return null;
  return resolveDomain(source, stats);
}

// ---------------------------------------------------------------------------
// Colour stops, shared across the flood pages.
// ---------------------------------------------------------------------------

const TURBO_HEX = [
  "#30123b",
  "#2b8aef",
  "#1ae0b8",
  "#7bf03b",
  "#fac03a",
  "#ed5a1a",
  "#7a0403",
];

/** Turbo stops as { pos, color } — pos is 0..1. */
export const TURBO_STOPS = TURBO_HEX.map((color, i) => ({
  pos: i / (TURBO_HEX.length - 1),
  color,
}));

/** Terrain (reversed) stops as { pos, color } — matches the `terrain_r` colormap. */
export const TERRAIN_R_STOPS = [
  { pos: 0.0, color: "#ffffff" },
  { pos: 0.25, color: "#805c54" },
  { pos: 0.5, color: "#ffff99" },
  { pos: 0.75, color: "#00cc66" },
  { pos: 0.85, color: "#0099ff" },
  { pos: 1.0, color: "#333399" },
];

export const YLORBR_HEX = [
  "#fff7bc",
  "#fec44f",
  "#fd8d3c",
  "#d95f0e",
  "#993404",
];

/**
 * Spread a list of stops evenly across [min, max].
 * Returns the shape RasterLegend expects: [{ value, color }].
 */
export function buildRamp(min, max, stops) {
  if (!isFiniteNumber(min) || !isFiniteNumber(max) || !stops?.length) return [];
  const span = max - min;
  return stops.map(({ color }, i) => ({
    value: min + (i / (stops.length - 1)) * span,
    color,
  }));
}

/**
 * Spread the 5 shared risk-level colours evenly across [min, max].
 * Used to colour rail-stop dots, whose features carry a numeric score (no
 * discrete *_level property).
 */
export function buildRiskLevelRamp(min, max) {
  const colors = [
    RISK_LEVEL_COLORS.very_low,
    RISK_LEVEL_COLORS.low,
    RISK_LEVEL_COLORS.medium,
    RISK_LEVEL_COLORS.high,
    RISK_LEVEL_COLORS.very_high,
  ];
  return buildRamp(
    min,
    max,
    colors.map((color) => ({ color })),
  );
}
