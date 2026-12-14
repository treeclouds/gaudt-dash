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
  if (upper.startsWith("MRT") || upper === "KGL" || upper === "PYL")
    return "MRT";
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
  return (
    TRANSIT_MODE_COLORS[mode] ?? EXTRA_MODE_COLORS[mode] ?? DEFAULT_RAIL_COLOR
  );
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
 * Legend colours for the `route_legend` values the backend actually ships.
 *
 * The backend added `route_legend` to /haz/railroute (consistent across cities),
 * so the legend no longer has to guess a transit mode from a free-text line
 * name. Each value is listed once, in the order below, and only when present in
 * the current city's routes.
 *
 * Kuala Lumpur's values are already the mode names we used before (LRT/MRT/
 * BRT/Monorail), so its legend is byte-for-byte what it was.
 *
 * Jakarta: KAI (commuter rail), Whoosh (high-speed).
 * Bangkok: values are agency codes — BTSC = BTS, BEM = MRT, SRTET = ARL + Red
 * lines, MRTA = Yellow/Pink, BTK = BRT + boat lines, SRT/ARU = intercity.
 */
export const ROUTE_LEGEND_COLORS = {
  // Kuala Lumpur (and the generic mode names)
  MRT: "#1E40AF",
  LRT: "#0891B2",
  Monorail: "#7C3AED",
  BRT: "#64748B",
  // Jakarta
  KAI: "#8B4513",
  Whoosh: "#0D9488",
  // Bangkok (agency codes)
  BTSC: "#15803D",
  BEM: "#1E40AF",
  MRTA: "#A16207",
  SRTET: "#7C3AED",
  BTK: "#64748B",
  SRT: "#78716C",
  ARU: "#9CA3AF",
};

const LEGEND_ROUTE_LEGEND = "route_legend";

export function getRouteLegendColor(value) {
  return ROUTE_LEGEND_COLORS[value] ?? DEFAULT_RAIL_COLOR;
}

/**
 * Mapbox expression that reads `route_legend` off a feature.
 *
 * Kept as a constant so the paint `match` and buildRouteLegendMatch always key
 * off the same value — the previous mode-based pair drifted apart precisely
 * because they derived their input differently.
 */
export const ROUTE_LEGEND_EXPRESSION = ["get", "route_legend"];

/**
 * Paint-expression pairs for a `match` on `route_legend`.
 *
 * This is what makes the map agree with the legend: geometry is coloured by the
 * same field and the same palette that buildRailLegend uses, so a swatch can
 * never disagree with the line it labels. Previously the map was coloured by
 * `getTransitMode(route_long_name)` while the legend grouped by `route_legend`,
 * and the two diverged for any agency running more than one type of line:
 *
 *   BTSC  (BTS)   runs Silom/Sukhumvit *and* the Gold Line
 *                 -> map painted BTS green + Gold, legend showed one row
 *   MRTA          owns Yellow/Pink (Monorail) plus unmatched names
 *                 -> map painted purple + black, legend showed one row
 *   SRTET         runs Airport Rail Link *and* the Red Lines
 *                 -> map painted two reds, legend showed one row
 *
 * Falls back to DEFAULT_RAIL_COLOR for a feature with no `route_legend`, which
 * is the same colour getRouteLegendColor returns for an unknown value, so the
 * legend's fallback row and the map still agree.
 *
 * Returns [] for an empty/loading feature list; the caller's trailing fallback
 * colour then applies to the whole layer, which is a uniform but harmless state
 * that only exists before the first paint.
 */
export function buildRouteLegendMatch(features, prop = LEGEND_ROUTE_LEGEND) {
  if (!features?.length) return [];
  const present = new Set();
  for (const feature of features) {
    const value = feature.properties?.[prop];
    if (value) present.add(value);
  }
  return [...present].flatMap((value) => [value, getRouteLegendColor(value)]);
}

/**
 * Derive the transit legend from the routes actually present in the GeoJSON.
 *
 * Groups by `properties.route_legend` — the backend field added for this
 * purpose. One row per distinct value, ordered by ROUTE_LEGEND_COLORS so the
 * list is stable across cities, then any unknown value appended in the order it
 * appears.
 *
 * This replaced the old name-matching approach: previously every route name was
 * run through `getTransitMode()` ("Sukhumvit (Light green Line)" -> BTS,
 * "Jalur Kereta Api ..." -> KRL), with an 8-row cap plus a "+N more routes" row
 * to keep Bangkok's 102 intercity routes from flooding the legend. With
 * `route_legend` that whole mechanism is unnecessary — Bangkok goes from 102
 * rows to 7.
 *
 * The map's line colours are unaffected by this function; only the legend is
 * built from `route_legend`.
 *
 * Returns [] until routes have loaded, so no legend flashes for an empty city.
 */
export function buildRailLegend(features, prop = LEGEND_ROUTE_LEGEND) {
  if (!features?.length) return [];

  // Dedupe by value: railroute returns one feature per shape segment, so a
  // single line can appear dozens of times.
  const present = new Set();
  for (const feature of features) {
    const value = feature.properties?.[prop];
    if (value) present.add(value);
  }
  if (!present.size) return [];

  // Ordered by the palette, so KL always reads MRT/LRT/Monorail/BRT regardless
  // of response order; unknown values follow in first-seen order.
  const items = [];
  for (const value of Object.keys(ROUTE_LEGEND_COLORS)) {
    if (present.has(value)) {
      items.push({ name: value, color: getRouteLegendColor(value) });
      present.delete(value);
    }
  }
  for (const value of present) {
    items.push({ name: value, color: getRouteLegendColor(value) });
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
  putrajaya: {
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
