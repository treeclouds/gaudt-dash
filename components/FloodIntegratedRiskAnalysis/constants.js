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

// Station dots are a different dataset from the raster: the `integrated` scores returned by
// /haz/railstop for Kuala Lumpur span 0.06737–0.68515. Sharing the raster domain (0.4919+) would
// clamp 170 of 172 dots to the first stop, so the dots keep their own range, rounded outward.
// The legend stays on the raster range above.
const INTEGRATED_DOT_MIN = 0.0673;
const INTEGRATED_DOT_MAX = 0.6852;
export const colorIntegratedDots = TURBO_POSITIONS.map((pos, i) => ({
  value: INTEGRATED_DOT_MIN + pos * (INTEGRATED_DOT_MAX - INTEGRATED_DOT_MIN),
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
