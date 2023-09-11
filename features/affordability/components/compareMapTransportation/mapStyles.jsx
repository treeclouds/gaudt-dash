export const dataLayer = {
    id: "data",
    type: "fill",
    source: "data",
    paint: {
      "fill-color": [
        "interpolate",
        ["linear"],
        ["get", "H"],
        728109.74,
        "#FFEFCD",
        757004.63,
        "#F5C7BD",
        797014.78,
        "#F1AD9E",
        1237300.61,
        "#EC6763",
      ],
      "fill-outline-color": "#FFF",
      "fill-opacity": 0.5,
    },
  };
  export const originLayer = {
    id: "oriOutline",
    type: "line",
    source: "maine",
    layout: {},
    paint: {
      "line-color": "#F04438",
      'line-dasharray': [2, 1],
      "line-width": 0.5,
    },
  };
  export const originPolygon = {
    id: "oriPoly",
    type: "fill",
    source: "maine",
    layout: {},
    paint: {
      "fill-color": [
        "interpolate",
        ["linear"],
        ["get", "OBJECTID"],
        1,
        "#DAEED1",
      ],
      "fill-opacity": 1,
    },
}

  export const filterLayer = {
    id: "desOutline",
    type: "line",
    source: "maine",
    layout: {},
    paint: {
      "line-color": "#F04438",
      'line-dasharray': [2, 1],
      "line-width": 0.5,
    },
  };
  
  export const filterPolygon = {
      id: "desPoly",
      type: "fill",
      source: "maine",
      layout: {},
      paint: {
        "fill-color": [
          "interpolate",
          ["linear"],
          ["get", "OBJECTID"],
          1,
          "#DAEED1",
        ],
        "fill-opacity": 1,
      },
  }
  