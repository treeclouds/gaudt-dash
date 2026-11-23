import React from "react";
import ReactEcharts from "echarts-for-react";
import {
  DetailCard,
  DetailHeader,
  DetailTitleGroup,
  DetailTitleMark,
  DetailTitle,
  DetailSubtitle,
  DetailRoadName,
  DetailTotalRow,
  DetailTotalLabel,
  DetailTotalValue,
  DetailChartBox,
  DetailSummary,
  SummaryItem,
  SummaryValue,
  SummaryLabel,
  DetailEmpty,
} from "./element";

const formatDuration = (h) => {
  const value = Number(h) || 0;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}k hrs`;
  if (value >= 10) return `${value.toFixed(0)} hrs`;
  return `${value.toFixed(1)} hrs`;
};

const wrapLabel = (text, maxChars = 12) => {
  const words = String(text).split(" ");
  if (words.length === 1) return text;
  if (text.length <= maxChars) return text;

  const lines = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (`${current} ${word}`.length <= maxChars) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 2).join("\n");
};

const buildOption = (active, totalHours) => {
  const maxValue = Math.max(totalHours, ...active.map((d) => d.total_hours), 1);

  // Round the axis top up to a clean 4-tick boundary.
  const axisMax = Math.ceil(maxValue / 4 / 10) * 4 * 10;

  return {
    tooltip: {
      trigger: "item",
      formatter: (p) =>
        `<div style="font-weight:600;margin-bottom:2px">${p.value[3]}</div>` +
        `<div>Duration: ${Number(p.value[1]).toLocaleString()} hrs</div>` +
        `<div>Share: ${Number(p.value[2]).toFixed(1)}%</div>`,
    },
    grid: { left: 44, right: 8, top: 26, bottom: 46, containLabel: false },
    xAxis: {
      type: "category",
      data: active.map((_, i) => i),
      show: false,
    },
    yAxis: {
      type: "value",
      min: 0,
      max: axisMax,
      show: true,
      position: "left",
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: {
        show: true,
        lineStyle: { color: "#eef2f7", width: 1 },
      },
      axisLabel: {
        color: "#94a3b8",
        fontSize: 9,
        margin: 8,
        formatter: (v) => {
          if (v >= 1000) return `${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}k`;
          return String(v);
        },
      },
      splitNumber: 4,
    },
    series: [
      {
        type: "custom",
        renderItem: (params, api) => {
          const index = api.value(0);
          const hours = api.value(1);
          const pct = api.value(2);
          const category = api.value(3);
          const color = api.value(4);

          const base = api.coord([index, 0]);
          const top = api.coord([index, hours]);
          const rawHeight = base[1] - top[1];

          // Keep a floor so near-zero states still read as a visible marker
          // instead of disappearing into the baseline.
          const minHeight = 6;
          const stemHeight = Math.max(rawHeight, minHeight);
          const stemTop = base[1] - stemHeight;

          const stem = {
            type: "line",
            shape: {
              x1: base[0],
              y1: base[1],
              x2: top[0],
              y2: stemTop,
            },
            style: { stroke: color, lineWidth: 6, lineCap: "round" },
          };

          const cap = {
            type: "circle",
            shape: { cx: top[0], cy: stemTop, r: 5 },
            style: { fill: color, stroke: "#fff", lineWidth: 1.5 },
          };

          const hoursLabel = {
            type: "text",
            style: {
              text: formatDuration(hours),
              x: top[0],
              y: stemTop - 9,
              fill: color,
              font: "bold 11px sans-serif",
              textAlign: "center",
              textVerticalAlign: "bottom",
            },
          };

          const nameLabel = {
            type: "text",
            style: {
              text: wrapLabel(category),
              x: base[0],
              y: base[1] + 13,
              fill: "#374151",
              font: "bold 10px sans-serif",
              textAlign: "center",
              textVerticalAlign: "middle",
              lineHeight: 12,
            },
          };

          const pctLabel = {
            type: "text",
            style: {
              text: `${pct.toFixed(1)}%`,
              x: base[0],
              y: base[1] + 33,
              fill: color,
              font: "10px sans-serif",
              textAlign: "center",
              textVerticalAlign: "middle",
            },
          };

          return {
            type: "group",
            children: [stem, cap, hoursLabel, nameLabel, pctLabel],
          };
        },
        data: active.map((d, i) => [
          i,
          d.total_hours,
          d.percentage,
          d.class,
          d.color,
        ]),
        encode: { x: 0, y: 1 },
      },
    ],
  };
};

const RoadRiskDetail = ({
  detail = null,
  isLoading = false,
  roadName = null,
}) => {
  const data = detail?.data ?? [];
  const activeClasses = data.filter((d) => d.total_hours > 0);
  const totalHours = detail?.total_hours ?? 0;
  const totalSegments = detail?.total_segments ?? 0;
  const totalDays = detail?.metadata?.total_days ?? 0;

  const renderContent = () => {
    if (isLoading) {
      return <DetailEmpty>Loading risk detail...</DetailEmpty>;
    }

    if (!roadName) {
      return <DetailEmpty>Select a road to view its risk breakdown</DetailEmpty>;
    }

    if (activeClasses.length === 0) {
      return <DetailEmpty>No risk data for this road</DetailEmpty>;
    }

    return (
      <>
        <DetailChartBox>
          <ReactEcharts
            option={buildOption(activeClasses, totalHours)}
            notMerge
            style={{ height: "210px", width: "100%" }}
            opts={{ renderer: "canvas" }}
          />
        </DetailChartBox>
        <DetailSummary>
          <SummaryItem>
            <SummaryValue>{totalHours.toLocaleString()} hrs</SummaryValue>
            <SummaryLabel>Total Duration</SummaryLabel>
          </SummaryItem>
          <SummaryItem>
            <SummaryValue>{totalSegments.toLocaleString()}</SummaryValue>
            <SummaryLabel>Segments</SummaryLabel>
          </SummaryItem>
          <SummaryItem>
            <SummaryValue>{activeClasses.length}</SummaryValue>
            <SummaryLabel>Active States</SummaryLabel>
          </SummaryItem>
          {totalDays > 0 && (
            <SummaryItem>
              <SummaryValue>{totalDays}</SummaryValue>
              <SummaryLabel>Days</SummaryLabel>
            </SummaryItem>
          )}
        </DetailSummary>
      </>
    );
  };

  return (
    <DetailCard>
      <DetailHeader>
        <DetailTitleGroup>
          <DetailTitleMark />
          <div>
            <DetailTitle>Duration Breakdown by State</DetailTitle>
            <DetailSubtitle>
              Total time the road spent in each risk state
            </DetailSubtitle>
          </div>
        </DetailTitleGroup>
        {roadName && !isLoading && (
          <DetailRoadName title={roadName}>{roadName}</DetailRoadName>
        )}
      </DetailHeader>
      {activeClasses.length > 0 && !isLoading && (
        <DetailTotalRow>
          <DetailTotalLabel>Total Recorded</DetailTotalLabel>
          <DetailTotalValue>
            {totalHours.toLocaleString()} hrs
          </DetailTotalValue>
        </DetailTotalRow>
      )}
      {renderContent()}
    </DetailCard>
  );
};

export default RoadRiskDetail;
