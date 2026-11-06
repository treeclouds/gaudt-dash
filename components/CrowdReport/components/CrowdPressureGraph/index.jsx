import React from "react";
import ReactEcharts from "echarts-for-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  LegendBox,
  LegendRow,
  Dot,
  LegendName,
  LegendValue,
} from "./element";

const colorMap = {
  "No Risk Pressure": "#86efac",
  "Low Risk Pressure": "#22c55e",
  "Medium Risk Pressure": "#eab308",
  "Medium-High Risk Pressure": "#f97316",
  "High Risk Pressure": "#ef4444",
};

const CrowdPressureGraph = ({ echartData = [] }) => {
  const data = echartData.map((item) => ({
    value: parseFloat(item.percentage_count).toFixed(2),
    name: item.flow_rate_label,
    count: parseInt(item.total_count),
    itemStyle: { color: colorMap[item.flow_rate_label] || "#6B7280" },
  }));

  const option = {
    tooltip: {
      trigger: "item",
      formatter: (params) =>
        `<div style="font-weight:600;margin-bottom:4px">${params.name}</div>` +
        `<div>Percentage: ${params.value}%</div>` +
        `<div>Total Count: ${params.data.count.toLocaleString()}</div>`,
    },
    series: [
      {
        name: "Crowd Pressure",
        type: "pie",
        radius: ["50%", "72%"],
        center: ["50%", "50%"],
        avoidLabelOverlap: false,
        itemStyle: { borderColor: "#fff", borderWidth: 2 },
        label: {
          show: true,
          position: "inside",
          formatter: "{d}%",
          fontSize: 11,
          fontWeight: "bold",
          color: "#fff",
        },
        labelLine: { show: false },
        data,
      },
    ],
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Crowd Pressure</CardTitle>
      </CardHeader>
      <CardBody>
        <div style={{ height: "200px" }}>
          <ReactEcharts
            option={option}
            notMerge
            style={{ height: "100%", width: "100%" }}
            opts={{ renderer: "canvas" }}
          />
        </div>

        <LegendBox>
          {echartData.map((item) => (
            <LegendRow key={item.flow_rate_label}>
              <Dot $color={colorMap[item.flow_rate_label] || "#6B7280"} />
              <LegendName>{item.flow_rate_label}</LegendName>
              <LegendValue>
                {parseFloat(item.percentage_count).toFixed(2)}%
              </LegendValue>
            </LegendRow>
          ))}
        </LegendBox>
      </CardBody>
    </Card>
  );
};

export default CrowdPressureGraph;
