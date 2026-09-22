import React, { useState } from "react";
import { Wrapper, Page, SectionTitle, StatGrid, ChartRow } from "./element";
import DateRangeIcon from "@mui/icons-material/DateRange";
import { generateDateOptions } from "../../utils/formatter";
import SearchDropdownGlobal from "../global/SearchDropdown";
import ButtonNK from "@/components/global/ButtonGlobal";
import FlowStatCard from "./components/FlowStatCard";
import FlowBoxplot from "./components/FlowBoxplot";
import FlowLineChart from "./components/FlowLineChart";
import GraphAccordion from "./components/GraphAccordion";

// === Dummy data for client demo ===
// Stat cards — match the reference design (Avg Speed / Distance / Duration).
const DUMMY_STATS = [
  {
    label: "Average Speed",
    value: "48.41",
    unit: "km/h",
    subtitle: "Median 49.79 km/h",
    accent: "#3b82f6",
  },
  {
    label: "Average Distance",
    value: "8.2",
    unit: "km",
    subtitle: "Median 7.9 km",
    accent: "#22c55e",
  },
  {
    label: "Average Duration",
    value: "10.2",
    unit: "min",
    subtitle: "Median 9.8 min",
    accent: "#f97316",
  },
];

// Boxplot — 5-number summary [min, Q1, median, Q3, max] in km/h.
const DUMMY_BOXPLOT = [
  { name: "Overall", values: [4.12, 33.98, 49.79, 63.87, 100.55] },
  { name: "Peak Hour", values: [3.21, 22.14, 32.5, 45.8, 78.4] },
  { name: "Off-Peak", values: [8.5, 45.2, 58.9, 72.1, 95.3] },
];

// Pie / donut — shape must match GraphAccordion's expectation:
// { flow_rate_label, percentage_count, total_count }[]
const DUMMY_PIE = [
  { flow_rate_label: "Normal Flow", percentage_count: 45.5, total_count: 45500 },
  { flow_rate_label: "Moderate Flow", percentage_count: 28.2, total_count: 28200 },
  { flow_rate_label: "High Flow", percentage_count: 18.7, total_count: 18700 },
  { flow_rate_label: "Critical Flow", percentage_count: 7.6, total_count: 7600 },
];

// Line chart — { "YYYY-MM-DD": { "Normal Flow": n, ... } }
// 14 days with a gentle weekday/weekend dip pattern.
const DUMMY_LINE = {
  "2026-03-01": { "Normal Flow": 320, "Moderate Flow": 280, "High Flow": 180, "Critical Flow": 80 },
  "2026-03-02": { "Normal Flow": 350, "Moderate Flow": 260, "High Flow": 200, "Critical Flow": 90 },
  "2026-03-03": { "Normal Flow": 410, "Moderate Flow": 240, "High Flow": 210, "Critical Flow": 110 },
  "2026-03-04": { "Normal Flow": 380, "Moderate Flow": 250, "High Flow": 195, "Critical Flow": 95 },
  "2026-03-05": { "Normal Flow": 340, "Moderate Flow": 270, "High Flow": 175, "Critical Flow": 75 },
  "2026-03-06": { "Normal Flow": 290, "Moderate Flow": 230, "High Flow": 140, "Critical Flow": 55 },
  "2026-03-07": { "Normal Flow": 270, "Moderate Flow": 220, "High Flow": 130, "Critical Flow": 45 },
  "2026-03-08": { "Normal Flow": 330, "Moderate Flow": 285, "High Flow": 170, "Critical Flow": 78 },
  "2026-03-09": { "Normal Flow": 360, "Moderate Flow": 295, "High Flow": 205, "Critical Flow": 92 },
  "2026-03-10": { "Normal Flow": 390, "Moderate Flow": 280, "High Flow": 220, "Critical Flow": 105 },
  "2026-03-11": { "Normal Flow": 410, "Moderate Flow": 290, "High Flow": 230, "Critical Flow": 120 },
  "2026-03-12": { "Normal Flow": 375, "Moderate Flow": 270, "High Flow": 200, "Critical Flow": 88 },
  "2026-03-13": { "Normal Flow": 310, "Moderate Flow": 245, "High Flow": 165, "Critical Flow": 70 },
  "2026-03-14": { "Normal Flow": 285, "Moderate Flow": 225, "High Flow": 145, "Critical Flow": 52 },
};

const CrowdFlowRate = ({ parameterPage }) => {
  const [selectedFirstDate, setSelectedFirstDate] = useState("2025-02-01");
  const [selectedSecondDate, setSelectedSecondDate] = useState("2025-02-01");

  // GraphAccordion state — kept local for the demo.
  const [thresholds, setThresholds] = useState({
    normal: "100",
    moderate: "300",
    high: "500",
  });
  const [isLoading, setIsLoading] = useState(false);

  const dateOptions = generateDateOptions(2025, 2); // Februari 2025

  const handleLogDates = () => {
    console.log("First date:", selectedFirstDate);
    console.log("Second date:", selectedSecondDate);
  };

  // Simulate a "generate" run so the Generate button shows its loading
  // state and returns to normal — gives the client a real-feel demo.
  const handleGenerate = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 800);
  };

  return (
    <>
      <Wrapper>
        <SearchDropdownGlobal
          leadingIcon={<DateRangeIcon />}
          options={dateOptions}
          selectedValue={selectedFirstDate}
          onSelect={setSelectedFirstDate}
          searchable={false}
          placeholder="Select first date"
        />
        <SearchDropdownGlobal
          leadingIcon={<DateRangeIcon />}
          options={dateOptions}
          selectedValue={selectedSecondDate}
          onSelect={setSelectedSecondDate}
          searchable={false}
          placeholder="Select second date"
        />

        <ButtonNK variant="primary" onClick={handleLogDates}>
          Submit
        </ButtonNK>
      </Wrapper>

      <Page>
        {/* === Stat cards === */}
        <StatGrid>
          {DUMMY_STATS.map((stat) => (
            <FlowStatCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              unit={stat.unit}
              subtitle={stat.subtitle}
              accent={stat.accent}
            />
          ))}
        </StatGrid>

        {/* === Speed Distribution boxplot + Flow line chart side-by-side === */}
        <ChartRow>
          <FlowBoxplot data={DUMMY_BOXPLOT} />
          <FlowLineChart data={DUMMY_LINE} />
        </ChartRow>

        {/* === Crowd Flow Rate section === */}
        <SectionTitle>Crowd Flow Rate</SectionTitle>

        <GraphAccordion
          thresholds={thresholds}
          setThresholds={setThresholds}
          onGenerate={handleGenerate}
          echartData={DUMMY_PIE}
          isLoading={isLoading}
        />
      </Page>
    </>
  );
};

export default CrowdFlowRate;
