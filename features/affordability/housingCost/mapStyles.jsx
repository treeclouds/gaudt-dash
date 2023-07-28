export const dataLayer = {
  id: "data",
  type: "fill",
  source: "data",
  paint: {
    "fill-color": [
      "interpolate",
      ["linear"],
      ["get", "OBJECTID"],
      1,
      "#F2F12D",
      2,
      "#EED322",
      3,
      "#E6B71E",
      4,
      "#DA9C20",
      5,
      "#CA8323",
      6,
      "#B86B25",
      7,
      "#A25626",
      8,
      "#8B4225",
      9,
      "#723122",
      10,
      "#F39E1D",
    ],
    "fill-outline-color": "#FFF",
    "fill-opacity": 0.5,
  },
};

export const filterLayer = {
  id: "outline",
  type: "line",
  source: "maine",
  layout: {},
  paint: {
    "line-color": "#FFF",
    'line-dasharray': [2, 1],
    "line-width": 3,
  },
};

export const filterPolygon = {
    id: "poly",
    type: "fill",
    source: "maine",
    layout: {},
    paint: {
      "fill-color": [
        "interpolate",
        ["linear"],
        ["get", "OBJECTID"],
        1,
        "#000",
      ],
      "fill-opacity": 1,
    },
}
