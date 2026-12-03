import { TITILER_BASE_URL } from "../api/saga";
import { RISK_LEVEL_COLORS } from "./config";

// ---------------------------------------------------------------------------
// Transit line colours.
//
// The colours are assigned by *transit mode*, not by raw route code, because
// route codes are city-specific (Kuala Lumpur uses KGL/KJ/AG…, Jakarta and
// Bangkok use their own). `getTransitMode` maps a route code or long name onto
// one of the four modes below, and every city's routes then share a palette.
//
// `buildRailLegend` derives the legend from the routes actually present in the
// loaded response, so a city only lists the modes it really has.
// ---------------------------------------------------------------------------

export const TRANSIT_MODE_COLORS = {
  MRT: "#1E40AF",
  LRT: "#0891B2",
  Monorail: "#7C3AED",
  BRT: "#64748B",
};

export const DEFAULT_RAIL_COLOR = "#1a1a1a";

// Bangkok's rail lines do not use the MRT/LRT prefixes. The backend labels
// them by line name ("Sukhumvit (Light green Line)", "Airport Rail Link", …),
// so they need an explicit name -> mode map. Without it every Bangkok line fell
// through to DEFAULT_RAIL_COLOR and the whole network rendered one colour.
const BANGKOK_LINE_MODES = [
  ["AIRPORT RAIL LINK", "ARL"],
  ["GOLD LINE", "Gold"],
  ["DARK RED LINE", "SRT Red"],
  ["LIGHT RED LINE", "SRT Red"],
  ["PURPLE LINE", "MRT"],
  ["BLUE LINE", "MRT"],
  ["YELLOW LINE", "Monorail"],
  ["PINK LINE", "Monorail"],
  ["BTS SILOM", "BTS"],
  ["SILOM", "BTS"],
  ["BTS SUKHUMVIT", "BTS"],
  ["SUKHUMVIT", "BTS"],
];

/**
 * Map a route code ("KGL", "AG", "MR") or a long name ("MRT Kajang Line",
 * "Sukhumvit (Light green Line)") onto a transit mode.
 *
 * Returns null when the code is unrecognised, which is deliberate: callers keep
 * the route but paint it DEFAULT_RAIL_COLOR rather than guessing a mode.
 */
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
  ) {
    return "LRT";
  }
  if (upper.includes("MONORAIL") || upper === "MR") return "Monorail";
  if (upper.startsWith("BRT")) return "BRT";
  // Jakarta commuter rail. The backend names these by corridor
  // ("Jalur Kereta Api Jakarta Kota–Bogor"), not by service, so match the
  // prefix rather than listing all 18 corridors.
  if (upper.startsWith("JALUR KERETA API") || upper.startsWith("JALUR KA ")) {
    return "KRL";
  }
  // Whoosh high-speed line and the Manggarai depot spur are still rail, so
  // give them KRL rather than leaving them on the fallback colour.
  if (
    upper.includes("KERETA CEPAT") ||
    upper.startsWith("MANGGARAI") ||
    upper.startsWith("JALUR ")
  ) {
    return "KRL";
  }
  for (const [needle, mode] of BANGKOK_LINE_MODES) {
    if (upper.includes(needle)) return mode;
  }
  return null;
}

/** Colours for the modes no other city uses; kept out of TRANSIT_MODE_COLORS
 * so a city only shows what it has. */
const EXTRA_MODE_COLORS = {
  ARL: "#B91C1C",
  BTS: "#15803D",
  "SRT Red": "#DC2626",
  Gold: "#A16207",
  KRL: "#EA580C",
};

export function getModeColor(mode) {
  return TRANSIT_MODE_COLORS[mode] ?? EXTRA_MODE_COLORS[mode] ?? DEFAULT_RAIL_COLOR;
}

/**
 * Read a feature's route label regardless of which property the backend used.
 *
 * The /haz endpoints are not consistent between cities:
 *   kuala_lumpur -> route_long        (railroute + rail_buffer)
 *   bangkok      -> route_long_name   (railroute); route_long_name (rail_buffer)
 *   jakarta      -> name              (railroute + rail_buffer)
 *
 * Reading a single hardcoded key left Jakarta and Bangkok with `undefined` on
 * every feature, so their rail lines and buffers matched only the fallback
 * bucket and painted a uniform grey — the routes were present but not
 * distinguishable. This helper is the one place that knows the variants.
 */
export function getRouteLabel(properties) {
  if (!properties) return null;
  return (
    properties.route_long ||
    properties.route_long_name ||
    properties.name ||
    properties.route_short_name ||
    null
  );
}

/**
 * The paint-expression variant of getTransitMode: a Mapbox expression that
 * resolves the same property chain and returns a mode (or null).
 *
 * Needed because a `match` must key off the *same* value buildTransitModeMatch
 * produced. Matching on the raw `route_long` returns null for Jakarta/Bangkok
 * on every feature, and null never equals any of the match labels, so the whole
 * layer fell through to the "everything else" bucket and painted one colour.
 */
export const TRANSIT_MODE_EXPRESSION = [
  "coalesce",
  ["get", "route_long"],
  ["get", "route_long_name"],
  ["get", "name"],
];

export function buildTransitModeMatch(
  features,
  prop,
  colors = TRANSIT_MODE_COLORS,
) {
  if (!features?.length) return [];
  const labels = features
    .map((f) => (prop ? f.properties?.[prop] : getRouteLabel(f.properties)))
    .filter(Boolean);
  const unique = [...new Set(labels)];
  return unique.flatMap((value) => {
    const mode = getTransitMode(value);
    return mode ? [value, colors[mode] ?? getModeColor(mode)] : [];
  });
}

/**
 * Derive the transit legend from the routes actually present in the GeoJSON.
 *
 * A city's routes are grouped by transit mode where possible. Two hard limits
 * keep this usable:
 *
 *   - Lines that resolve to a mode are listed once by mode name ("MRT"), not
 *     once per route, so 20 MRT lines produce one legend row.
 *   - Recognised modes are always listed, even when every route sharing them is
 *     a long-distance service. Bangkok's railroute includes 86 SRT intercity
 *     routes that also resolve to "MRT"/"Monorail" via their line names; if a
 *     recognised mode were dropped for having no metro route, far more would
 *     vanish than intended.
 *
 * Unrecognised routes are capped at MAX_UNLISTED_ROWS. Without the cap Bangkok
 * produced 102 legend rows — mostly intercity services such as
 * "Bangkok - Kantang" — which is noise rather than a legend. The map still
 * draws every route; only the legend is capped.
 *
 * Returns [] until routes have loaded, so no legend flashes for an empty city.
 */
const MAX_UNLISTED_ROWS = 8;

export function buildRailLegend(features, prop = null) {
  if (!features?.length) return [];

  const modes = new Map(); // mode -> { name, color }
  const unlisted = new Map(); // raw route label -> { name, color }

  // Dedupe by label first: railroute returns one feature per shape segment, so
  // counting features would report a wildly inflated "more routes" number
  // (Bangkok: 194 features for 102 actual routes).
  const labels = new Set();
  for (const feature of features) {
    const value = prop
      ? feature.properties?.[prop]
      : getRouteLabel(feature.properties);
    if (value) labels.add(value);
  }

  // Unlisted labels are capped; everything the cap hid folds into one row.
  // `collapsed` counts *labels*, so the mode-merge must be measured in labels
  // too — comparing label count against distinct-mode count would report KL's
  // 8 routes as "4 more" simply because they collapse into 4 modes.
  let matchedLabels = 0;
  for (const value of labels) {
    const mode = getTransitMode(value);
    if (mode) {
      matchedLabels += 1;
      if (!modes.has(mode)) {
        modes.set(mode, { name: mode, color: getModeColor(mode) });
      }
    } else if (unlisted.size < MAX_UNLISTED_ROWS) {
      unlisted.set(value, { name: value, color: DEFAULT_RAIL_COLOR });
    }
  }

  const collapsed = labels.size - matchedLabels - unlisted.size;

  // Known modes first (stable order across cities), then the city-specific
  // lines, then one row accounting for anything the cap hid.
  const items = Object.entries(TRANSIT_MODE_COLORS)
    .map(([mode]) => modes.get(mode))
    .filter(Boolean);
  for (const [mode, item] of modes) {
    if (!TRANSIT_MODE_COLORS[mode]) items.push(item);
  }
  for (const item of unlisted.values()) items.push(item);
  if (collapsed > 0) {
    items.push({
      name: `+ ${collapsed} more route${collapsed === 1 ? "" : "s"}`,
      color: "#d1d5db",
    });
  }
  return items;
}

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

// ---------------------------------------------------------------------------
// Hazard index domain (Risk Analysis tab).
//
// The Risk Analysis tab draws the `hazardBoundary` GeoJSON, not a TIFF, so it
// has no RASTER_SOURCES entry. Its colour domain comes from /haz/hazard_stats.
// The constants below are Kuala Lumpur's values — they match what that endpoint
// returns for KL — and exist only so the legend renders on first paint before
// the stats response arrives. Jakarta and Bangkok have very different ranges,
// so relying on these would mis-colour both the legend and the rail stops.
// ---------------------------------------------------------------------------

export const HAZARD_STATS_FALLBACK = { min: 0.739225, max: 0.985841 };

/** Resolve the hazard domain from /haz/hazard_stats, falling back to KL. */
export function resolveHazardDomain(stats) {
  return resolveDomain(null, stats) ?? HAZARD_STATS_FALLBACK;
}

/** Hazard legend ramp — YlOrBr, matching the hazardBoundary fill. */
export function buildHazardRamp(min, max) {
  return buildRamp(
    min,
    max,
    YLORBR_HEX.map((color) => ({ color })),
  );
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
