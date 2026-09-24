// Hazard boundary color scale — matches the legend gradient (light yellow → dark red/brown)
// Exported as an array so it can be reused for legends, descriptions, or other pages later.
export const colorHazard = [
  { value: 0.001, color: "#fff7bc" }, // very light yellow
  { value: 0.125, color: "#fec44f" }, // yellow-orange
  { value: 0.25, color: "#fd8d3c" }, // orange
  { value: 0.375, color: "#d95f0e" }, // red-orange
  { value: 0.501, color: "#993404" }, // dark brown/red
];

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

export const DEFAULT_RAIL_COLOR = "#1a1a1a";
export const RAIL_LEGEND = Object.entries(RAIL_ROUTE_COLORS).map(
  ([name, color]) => ({ name, color }),
);
