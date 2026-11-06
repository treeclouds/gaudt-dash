import Tooltip from "@mui/material/Tooltip";
import { styled } from "@mui/material/styles";

import React, { useEffect, useState } from "react";
import { Source, Layer } from "react-map-gl";
import { getOutlineVaranasiMapFunction } from "../api/saga";

export function formatCurrency(_price) {
  let val = (_price / 1).toFixed(0).replace(".", ",");
  const result = "Rp" + val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return result;
}

export function formatSubstring(_str, _total) {
  if (_str.length <= 30) {
    return `${_str.substring(0, 30)}`;
  } else {
    return `${_str.substring(0, _total)}..`;
  }
}
export function formatNumber(num, precision = 2) {
  const map = [
    { suffix: "T", threshold: 1e12 },
    { suffix: "B", threshold: 1e9 },
    { suffix: "M", threshold: 1e6 },
    { suffix: "K", threshold: 1e3 },
    { suffix: "", threshold: 1 },
  ];

  const found = map.find((x) => Math.abs(num) >= x.threshold);
  if (found) {
    const formatted = (num / found.threshold).toFixed(precision) + found.suffix;
    return formatted;
  }

  return num;
}

const CustomTool = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  "& .MuiTooltip-tooltip": {
    backgroundColor: "white", // Background color
    color: "black", // Font color
    fontSize: "0.875rem", // Slightly smaller font size
    fontFamily: "inherit", // Inherit font family
    borderRadius: "4px", // Rounded corners
    padding: "8px", // Padding
    maxWidth: "400px", // Max width
    boxShadow: `0px 4px 8px rgba(0, 0, 0, 0.2)`, // Smooth box shadow
  },
}));
export function CustomTooltip({ title, children, placement = "top" }) {
  return (
    <CustomTool title={title} placement={placement}>
      {children}
    </CustomTool>
  );
}

let cachedOutline = null; // Cache di module level

export const OutlineBoundaryGlobal = () => {
  const [outlineGeo, setOutlineGeo] = useState(cachedOutline);

  useEffect(() => {
    if (cachedOutline) return;

    const fetchOutline = async () => {
      try {
        const result = await getOutlineVaranasiMapFunction();
        const response = await fetch(result.data.url);
        const data = await response.json();
        cachedOutline = data;
        setOutlineGeo(data);
      } catch (error) {
        console.error("Error fetching outline:", error);
      }
    };

    fetchOutline();
  }, []);

  if (!outlineGeo) return null;

  return (
    <Source id="outline-boundary" type="geojson" data={outlineGeo}>
      <Layer
        id="outline-layer"
        type="line"
        paint={{
          "line-color": "#9ca3af",
          "line-width": 2,
          "line-dasharray": [3, 2],
          "line-opacity": 1,
        }}
      />
    </Source>
  );
};

export const RoadGeometryLayerSearchResult = ({ roadGeometry }) => {
  if (!roadGeometry) return null;

  return (
    <Source id="road-geometry" type="geojson" data={roadGeometry}>
      <Layer
        id="road-geometry-fill"
        type="fill"
        paint={{
          "fill-color": "#A6DAEC",
          "fill-opacity": 0.25,
        }}
      />
      <Layer
        id="road-geometry-outline"
        type="line"
        paint={{
          "line-color": "#000000",
          "line-width": 4,
          "line-opacity": 0.8,
        }}
      />
    </Source>
  );
};

export const LoadingGeometryLayer = ({ text = "Loading road geometry" }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: "70px", // di bawah search bar
        left: "50%",
        transform: "translateX(-50%)",
        backgroundColor: "white",
        padding: "8px 16px",
        borderRadius: "20px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        fontSize: "13px",
        color: "#374151",
        zIndex: 10,
      }}
    >
      <span
        style={{
          width: "14px",
          height: "14px",
          border: "2px solid #e5e7eb",
          borderTopColor: "#f97316",
          borderRadius: "50%",
          display: "inline-block",
          animation: "spin 0.7s linear infinite",
        }}
      />
      {text}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

// Generate semua tanggal dalam 1 bulan tertentu
export const generateDateOptions = (year, month) => {
  // month: 1-12
  const daysInMonth = new Date(year, month, 0).getDate();
  return Array.from({ length: daysInMonth }, (_, i) => {
    const day = String(i + 1).padStart(2, "0");
    const monthStr = String(month).padStart(2, "0");
    const date = `${year}-${monthStr}-${day}`;
    return { value: date, label: date };
  });
};

// Generate jam 00:00 - 23:00
export const generateHourOptions = () => {
  return Array.from({ length: 24 }, (_, i) => {
    const hour = String(i).padStart(2, "0");
    const time = `${hour}:00`;
    return { value: time, label: time };
  });
};

export const transformTravelModes = (apiResponse) => {
  return apiResponse.travel_mode.map((mode) => ({
    value: mode,
    label: mode
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" "), // "transit_walking" → "Transit Walking"
  }));
};
