export const commonLayer = {
  id: "commonLayer",
  type: "fill",
  paint: {
    "fill-outline-color": "#FFF",
    "fill-opacity": 0.5,
  },
}
// Highlighted county polygons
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

// export const dataLayer = {
//     id: "data",
//     type: "fill",
//     source: "data",
//     paint: {
//       "fill-color": [
//         "interpolate",
//         ["linear"],
//         ["get", "T driving"],
//         0,
//         "#F2F4F7",
//         2000,
//         "#DAEED1",
//         8000,
//         "#C2E3C6",
//         10000,
//         "#A5D6D1",
//         50000,
//         "#9ACBE0",
//         100000,
//         "#3DDEA9",
//         500000,
//         "#3D4EA9",
        
//       ],
//       // "fill-outline-color": "#FFF",
//       "fill-opacity": 1,
//     },
//   };

export const originLayer = {
  id: "oriOutline",
  type: "line",
  source: "maine",
  layout: {},
  paint: {
    "line-color": "#F04438",
    "line-dasharray": [2, 1],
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
      ["get", "WADMKD"],
      1,
      "#f7fcf0",
    ],
    "fill-opacity": 1,
  },
};

export const filterLayer = {
  id: "desOutline",
  type: "line",
  source: "maine",
  layout: {},
  paint: {
    "line-color": "#98A2B3",
    "line-dasharray": [2, 1],
    "line-width": 0.5,
  },
};

export const destinationLayer = {
  id: "destinationLayer",
  type: "line",
  source: "maine",
  layout: {},
  paint: {
    "line-color": "#F04438",
    "line-dasharray": [2, 1],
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
      ["get", "WADMKD"],
      1,
      "#DAEED1",
    ],
    "fill-opacity": 1,
  },
};
