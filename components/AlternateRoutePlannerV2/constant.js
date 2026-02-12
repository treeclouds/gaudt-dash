// constants.js
export const ROUTE_COLORS = {
  1: {
    primary: "#10B981", // hijau emerald
    light: "#D1FAE5", // background badge
  },
  2: {
    primary: "#F59E0B", // orange amber
    light: "#FEF3C7", // background badge
  },
  3: {
    primary: "#8B5CF6", // biru
    light: "#DBEAFE", // background badge
  },
  default: {
    primary: "#6B7280", // abu-abu
    light: "#F3F4F6",
  },
  esri: { primary: "#8B5CF6" },
};

export const getRouteColor = (rank) => {
  return ROUTE_COLORS[rank] || ROUTE_COLORS.default;
};
