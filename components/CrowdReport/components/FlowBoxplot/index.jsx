import React from "react";
import ReactEcharts from "echarts-for-react";
import {
  ChartCard,
  ChartCardHeader,
  ChartCardTitle,
  ChartCardSubtitle,
  ChartCardBody,
} from "../../element";

/**
 * FlowBoxplot — generic distribution boxplot.
 *
 * Adapted from the boxplot pattern in
 * PeopleMoveMentComponents/InfrastructurePlanning/index.jsx (copied locally
 * into CrowdReport/components/ per user instruction — original left untouched).
 *
 * Props:
 *  - data: array of { name: string, values: [min, Q1, median, Q3, max] }
 *          (5-number summary)
 *  - title:    card title  (default "Speed Distribution")
 *  - subtitle: card subtitle (default "Boxplot of vehicle speeds (km/h)")
 *  - unit:     value unit shown in tooltip + y-axis (default "km/h")
 *  - color:    accent colour for the box fill/border (default "#3b82f6")
 */
const FlowBoxplot = ({
  data,
  title = "Speed Distribution",
  subtitle = "Boxplot of vehicle speeds (km/h)",
  unit = "km/h",
  color = "#3b82f6",
}) => {
  if (!data || data.length === 0) return null;

  const categories = data.map((d) => d.name);
  const values = data.map((d) => d.values);

  const option = {
    color: color,
    tooltip: {
      trigger: "item",
      formatter: (params) => {
        const v = params.data;
        if (!Array.isArray(v) || v.length < 5) return "No data";
        return `
          <div style="font-weight:600;margin-bottom:4px;">${params.name}</div>
          <div>Max: <b>${v[4].toFixed(2)} ${unit}</b></div>
          <div>Top Quartile (Q3): <b>${v[3].toFixed(2)}</b></div>
          <div>Median: <b>${v[2].toFixed(2)}</b></div>
          <div>Bottom Quartile (Q1): <b>${v[1].toFixed(2)}</b></div>
          <div>Min: <b>${v[0].toFixed(2)}</b></div>
        `;
      },
    },
    grid: {
      left: "5%",
      right: "5%",
      bottom: "10%",
      top: "8%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: categories,
      boundaryGap: true,
      axisLine: { lineStyle: { color: "#e5e7eb" } },
      axisTick: { show: false },
      axisLabel: { color: "#6b7280", fontSize: 12 },
    },
    yAxis: {
      type: "value",
      name: unit,
      nameTextStyle: { color: "#9ca3af", fontSize: 11 },
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: "#f3f4f6" } },
      axisLabel: { color: "#6b7280", fontSize: 12 },
    },
    series: [
      {
        name: title,
        type: "boxplot",
        data: values,
        itemStyle: {
          color: `rgba(${hexToRgb(color)}, 0.12)`,
          borderColor: color,
          borderWidth: 1.5,
        },
      },
    ],
  };

  return (
    <ChartCard>
      <ChartCardHeader>
        <ChartCardTitle>{title}</ChartCardTitle>
        <ChartCardSubtitle>{subtitle}</ChartCardSubtitle>
      </ChartCardHeader>
      <ChartCardBody>
        <ReactEcharts
          option={option}
          notMerge
          style={{ height: "260px", width: "100%" }}
          opts={{ renderer: "canvas" }}
        />
      </ChartCardBody>
    </ChartCard>
  );
};

// Helper: "#3b82f6" → "59, 130, 246"
const hexToRgb = (hex) => {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `${r}, ${g}, ${b}`;
};

export default FlowBoxplot;
