import { useState, useEffect } from "react";
import ReactEcharts from "echarts-for-react";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  ChartBox,
  EmptyNotice,
} from "./element";

const colorMap = {
  "Normal Flow": "#22c55e",
  "Medium Flow": "#eab308",
  "Moderate Flow": "#eab308",
  "High Flow": "#f97316",
  "Critical Flow": "#ef4444",
};

const getEmptyOption = () => ({
  graphic: [
    {
      type: "group",
      left: "center",
      top: "center",
      children: [
        {
          type: "circle",
          shape: { r: 70 },
          style: {
            fill: "transparent",
            stroke: "#e5e7eb",
            lineWidth: 20,
          },
        },
        {
          type: "text",
          left: "center",
          top: "center",
          style: {
            text: "No Data",
            fontSize: 14,
            fontWeight: "600",
            fill: "#9ca3af",
            textAlign: "center",
          },
        },
      ],
    },
  ],
});

const getOption = (data) => ({
  graphic: { elements: [] },
  tooltip: {
    trigger: "item",
    formatter: (params) =>
      `<div style="font-weight:600;margin-bottom:4px">${params.name}</div>` +
      `<div>Percentage: ${params.value}%</div>` +
      `<div>Total Count: ${params.data.count.toLocaleString()}</div>`,
  },
  legend: {
    orient: "vertical",
    right: "6%",
    top: "center",
    itemWidth: 12,
    itemHeight: 12,
    itemGap: 8,
    textStyle: {
      fontSize: 11,
      color: "#374151",
    },
  },
  series: [
    {
      name: "Flow Rate",
      type: "pie",
      radius: ["45%", "70%"],
      center: ["33%", "50%"],
      avoidLabelOverlap: false,
      itemStyle: {
        borderColor: "#fff",
        borderWidth: 2,
      },
      label: {
        show: true,
        position: "inside",
        formatter: "{d}%",
        fontSize: 11,
        fontWeight: "bold",
        color: "#fff",
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 13,
          fontWeight: "bold",
        },
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: "rgba(0, 0, 0, 0.3)",
        },
      },
      labelLine: { show: false },
      data,
    },
  ],
});

const CrowdFlowRateGraph = ({
  echartData = [],
  title = "Crowd Flow Rate",
}) => {
  const [chartOption, setChartOption] = useState(getEmptyOption);

  useEffect(() => {
    if (echartData && echartData.length > 0) {
      const chartData = echartData.map((item) => ({
        value: parseFloat(item.percentage_count).toFixed(2),
        name: item.flow_rate_label,
        count: parseInt(item.total_count),
        itemStyle: {
          color: colorMap[item.flow_rate_label] || "#6B7280",
        },
      }));
      setChartOption(getOption(chartData));
    } else {
      setChartOption(getEmptyOption());
    }
  }, [echartData]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>

      <CardBody>
        {echartData?.length === 0 && (
          <EmptyNotice>
            <WarningAmberRoundedIcon style={{ fontSize: "16px" }} />
            No data available for the selected timestamp.
          </EmptyNotice>
        )}

        <ChartBox>
          <ReactEcharts
            notMerge
            option={chartOption}
            style={{ height: "100%", width: "100%" }}
            opts={{ renderer: "canvas" }}
          />
        </ChartBox>
      </CardBody>
    </Card>
  );
};

export default CrowdFlowRateGraph;
