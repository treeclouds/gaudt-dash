// Hazard index domain — matches /haz/hazard_stats and the hazard_boundary grid for Kuala Lumpur.
const HAZARD_MIN = 0.739225;
const HAZARD_MAX = 0.985841;
const YLORBR_HEX = ["#fff7bc", "#fec44f", "#fd8d3c", "#d95f0e", "#993404"];

export const colorHazard = YLORBR_HEX.map((color, i) => ({
  value: HAZARD_MIN + (i / (YLORBR_HEX.length - 1)) * (HAZARD_MAX - HAZARD_MIN),
  color,
}));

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
export const RAIL_LEGEND = Object.entries(RAIL_ROUTE_COLORS).map(
  ([name, color]) => ({ name, color }),
);

export const SLOPE_CONFIG = {
  label: "Slope",
  color: "#1b8a3a",
  url: "gs://titiler-ni/slope2_cog_3857.tif",
  band: 1,
  min: 0.3177362,
  max: 26.57758,
  colormap: "terrain_r",
};

export const colorElevation = [
  { value: -110, color: "#1a6b4a" },
  { value: 0, color: "#3d9e5f" },
  { value: 50, color: "#a8c26e" },
  { value: 100, color: "#e0d68a" },
  { value: 200, color: "#b98a4a" },
  { value: 300, color: "#8a5a3a" },
  { value: 400, color: "#ffffff" },
];

const TERRAIN_R_STOPS = [
  { pos: 0.0, color: "#ffffff" },
  { pos: 0.25, color: "#805c54" },
  { pos: 0.5, color: "#ffff99" },
  { pos: 0.75, color: "#00cc66" },
  { pos: 0.85, color: "#0099ff" },
  { pos: 1.0, color: "#333399" },
];

export const colorSlope = TERRAIN_R_STOPS.map(({ pos, color }) => ({
  value: SLOPE_CONFIG.min + pos * (SLOPE_CONFIG.max - SLOPE_CONFIG.min),
  color,
}));
