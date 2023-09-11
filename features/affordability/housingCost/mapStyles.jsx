export const dataLayer = {
  id: "data",
  type: "fill",
  source: "data",
  paint: {
    "fill-color": [
      "interpolate",
      ["linear"],
      ["get", "H"],
      0,
      "#FFD068",
      2000000,
      "#FFDF9A",
      4000000,
      "#FFDF9A",
      600000000,
      "#FFF7E4",
      800000000,
      "#F6EDEB",
      11000000000,
      "#F5C7BD",
      12000000000,
      "#FFF7E4",
      14000000000,
      "#EC6763",
    ],
    "fill-outline-color": "#FFF",
    "fill-opacity": 0.5,
  },
};

export const filterLayerMain = {
  id: "outlineMain",
  type: "line",
  source: "maine",
  layout: {},
  paint: {
    "line-color": "#FFF",
    "line-width": 0.5,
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
        "#EC6763",
      ],
      "fill-opacity": 1,
    },
}


export const highlightLayer = {
  id: 'counties-highlighted',
  type: "line",
  source: "maine",
  layout: {},
  paint: {
    "line-color": "#F04438",
    "line-dasharray": [2, 1],
    "line-width": 0.5,
  },
};
