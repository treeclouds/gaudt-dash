import React from "react";
import ReactEcharts from "echarts-for-react";
import {
  ChartCard,
  ChartCardHeader,
  ChartCardTitle,
  ChartCardSubtitle,
  ChartCardBody,
} from "../../element";

// Reuse the same flow palette used by GraphAccordion so the page is
// visually consistent across pie + line.
const FLOW_COLORS = {
  "Normal Flow": "#22c55e",
  "Moderate Flow": "#eab308",
  "High Flow": "#f97316",
  "Critical Flow": "#ef4444",
};

/**
 * FlowLineChart — multi-series line chart of the 4 flow categories over time.
 *
 * Props:
 *  - data: { "YYYY-MM-DD": { "Normal Flow": n, "Moderate Flow": n,
 *                            "High Flow": n, "Critical Flow": n } }
 *          Dates are sorted automatically. Categories are derived from
 *          FLOW_COLORS keys so the legend always matches the pie chart.
 */
const FlowLineChart = ({ data }) => {
  if (!data) return null;

  const dates = Object.keys(data).sort();
  const categories = Object.keys(FLOW_COLORS);

  const series = categories.map((cat) => ({
    name: cat,
    type: "line",
    smooth: true,
    symbol: "circle",
    symbolSize: 6,
    data: dates.map((d) => data[d]?.[cat] ?? 0),
    itemStyle: { color: FLOW_COLORS[cat] },
    lineStyle: { width: 2, color: FLOW_COLORS[cat] },
    areaStyle: { opacity: 0.05 },
  }));

  const option = {
    tooltip: { trigger: "axis" },
    legend: {
      data: categories,
      top: 0,
      right: 0,
      icon: "circle",
      itemWidth: 10,
      itemHeight: 10,
      textStyle: { color: "#374151", fontSize: 12 },
    },
    grid: {
      left: "5%",
      right: "5%",
      bottom: "12%",
      top: "15%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: dates,
      axisLine: { lineStyle: { color: "#e5e7eb" } },
      axisTick: { show: false },
      axisLabel: { color: "#6b7280", fontSize: 11, rotate: 30 },
    },
    yAxis: {
      type: "value",
      name: "Count",
      nameTextStyle: { color: "#9ca3af", fontSize: 11 },
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: "#f3f4f6" } },
      axisLabel: { color: "#6b7280", fontSize: 12 },
    },
    series,
  };

  return (
    <ChartCard>
      <ChartCardHeader>
        <ChartCardTitle>Crowd Flow Over Time</ChartCardTitle>
        <ChartCardSubtitle>Daily distribution by flow category</ChartCardSubtitle>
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

export default FlowLineChart;
