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
