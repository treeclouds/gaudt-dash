import React, { useState, useEffect } from "react";
import {
  Wrapper,
  PageTitle,
  SectionTitle,
  ReportSidebar,
  StatStack,
  MapContainer,
} from "./element";
import DateRangeIcon from "@mui/icons-material/DateRange";
import { generateDateOptions } from "../../utils/formatter";
import SearchDropdownGlobal from "../global/SearchDropdown";
import ButtonNK from "@/components/global/ButtonGlobal";
import FlowStatCard from "./components/FlowStatCard";
import FlowBoxplot from "./components/FlowBoxplot";
import FlowLineChart from "./components/FlowLineChart";
import GraphAccordion from "./components/GraphAccordion";
import FlowReportMap from "./components/FlowReportMap";
import CriticalRoadRanking from "./components/CriticalRoadRanking";
import {
  getTravelModeCrowdFlowFunction,
  postAverageMetricsFunction,
  postSpeedDistributionFunction,
} from "../../api/saga";
import { useSharedState } from "../../context/SharedStateContext";
import AirportShuttleIcon from "@mui/icons-material/AirportShuttle";
import { transformTravelModes } from "../../utils/formatter";

// === Dummy data for client demo ===
const DUMMY_PIE = [
  {
    flow_rate_label: "Normal Flow",
    percentage_count: 45.5,
    total_count: 45500,
  },
  {
    flow_rate_label: "Moderate Flow",
    percentage_count: 28.2,
    total_count: 28200,
  },
  { flow_rate_label: "High Flow", percentage_count: 18.7, total_count: 18700 },
  {
    flow_rate_label: "Critical Flow",
    percentage_count: 7.6,
    total_count: 7600,
  },
];

const DUMMY_LINE = {
  "2026-03-01": {
    "Normal Flow": 320,
    "Moderate Flow": 280,
    "High Flow": 180,
    "Critical Flow": 80,
  },
  "2026-03-02": {
    "Normal Flow": 350,
    "Moderate Flow": 260,
    "High Flow": 200,
    "Critical Flow": 90,
  },
  "2026-03-03": {
    "Normal Flow": 410,
    "Moderate Flow": 240,
    "High Flow": 210,
    "Critical Flow": 110,
  },
  "2026-03-04": {
    "Normal Flow": 380,
    "Moderate Flow": 250,
    "High Flow": 195,
    "Critical Flow": 95,
  },
  "2026-03-05": {
    "Normal Flow": 340,
    "Moderate Flow": 270,
    "High Flow": 175,
    "Critical Flow": 75,
  },
  "2026-03-06": {
    "Normal Flow": 290,
    "Moderate Flow": 230,
    "High Flow": 140,
    "Critical Flow": 55,
  },
  "2026-03-07": {
    "Normal Flow": 270,
    "Moderate Flow": 220,
    "High Flow": 130,
    "Critical Flow": 45,
  },
  "2026-03-08": {
    "Normal Flow": 330,
    "Moderate Flow": 285,
    "High Flow": 170,
    "Critical Flow": 78,
  },
  "2026-03-09": {
    "Normal Flow": 360,
    "Moderate Flow": 295,
    "High Flow": 205,
    "Critical Flow": 92,
  },
  "2026-03-10": {
    "Normal Flow": 390,
    "Moderate Flow": 280,
    "High Flow": 220,
    "Critical Flow": 105,
  },
  "2026-03-11": {
    "Normal Flow": 410,
    "Moderate Flow": 290,
    "High Flow": 230,
    "Critical Flow": 120,
  },
  "2026-03-12": {
    "Normal Flow": 375,
    "Moderate Flow": 270,
    "High Flow": 200,
    "Critical Flow": 88,
  },
  "2026-03-13": {
    "Normal Flow": 310,
    "Moderate Flow": 245,
    "High Flow": 165,
    "Critical Flow": 70,
  },
  "2026-03-14": {
    "Normal Flow": 285,
    "Moderate Flow": 225,
    "High Flow": 145,
    "Critical Flow": 52,
  },
};

const DUMMY_ROADS = [
  { id: "road-1", name: "Aditya Nagar Road", rank: 1, metric: 1240, metricLabel: "veh/hr" },
  { id: "road-2", name: "Akshimanpuram", rank: 2, metric: 1185, metricLabel: "veh/hr" },
  { id: "road-3", name: "Ashok Marg", rank: 3, metric: 1120, metricLabel: "veh/hr" },
  { id: "road-4", name: "Asti Road", rank: 4, metric: 1050, metricLabel: "veh/hr" },
  { id: "road-5", name: "Azamgarh Road", rank: 5, metric: 980, metricLabel: "veh/hr" },
  { id: "road-6", name: "BHU Road", rank: 6, metric: 920, metricLabel: "veh/hr" },
  { id: "road-7", name: "Badi Gaibi Road", rank: 7, metric: 875, metricLabel: "veh/hr" },
  { id: "road-8", name: "Chaukhamba Road", rank: 8, metric: 840, metricLabel: "veh/hr" },
  { id: "road-9", name: "Durgakund Road", rank: 9, metric: 790, metricLabel: "veh/hr" },
  { id: "road-10", name: "Godowlia Crossing", rank: 10, metric: 760, metricLabel: "veh/hr" },
  { id: "road-11", name: "Harishchandra Ghat Road", rank: 11, metric: 720, metricLabel: "veh/hr" },
  { id: "road-12", name: "Jagatganj Road", rank: 12, metric: 690, metricLabel: "veh/hr" },
  { id: "road-13", name: "Kamachha Road", rank: 13, metric: 650, metricLabel: "veh/hr" },
  { id: "road-14", name: "Lahurabir Road", rank: 14, metric: 610, metricLabel: "veh/hr" },
  { id: "road-15", name: "Mahmoorganj Road", rank: 15, metric: 580, metricLabel: "veh/hr" },
];

const CrowdFlowRate = ({ parameterPage }) => {
  const [selectedFirstDate, setSelectedFirstDate] = useState("2025-02-01");
  const [selectedSecondDate, setSelectedSecondDate] = useState("2025-02-01");
  const { sharedValue } = useSharedState();
  const [travelModeOptions, setTravelModeOptions] = useState([]);
  const [selectedTravelMode, setSelectedTravelMode] = useState("walking");
  const [selectedRoad, setSelectedRoad] = useState(null);
  const [thresholds, setThresholds] = useState({
    normal: "100",
    moderate: "300",
    high: "500",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [metrics, setMetrics] = useState(null);
  const [metricsLoading, setMetricsLoading] = useState(false);
  const [speedDistribution, setSpeedDistribution] = useState(null);
  const [speedDistributionLoading, setSpeedDistributionLoading] =
    useState(false);

  const dateOptions = generateDateOptions(2025, 2);

  const handleGenerate = async () => {
    setIsLoading(true);
    setMetricsLoading(true);
    setSpeedDistributionLoading(true);

    try {
      const formData = new FormData();
      formData.append("start_date", selectedFirstDate);
      formData.append("end_date", selectedSecondDate);
      formData.append("travel_mode", selectedTravelMode);

      const [metricsRes, speedRes] = await Promise.all([
        postAverageMetricsFunction(formData),
        postSpeedDistributionFunction(formData),
      ]);

      if (metricsRes?.data) {
        setMetrics(metricsRes.data);
      }
      if (speedRes?.data?.speed_distribution) {
        const raw = speedRes.data.speed_distribution;
        const transformed = Object.entries(raw)
          .map(([name, stats]) => ({
            name,
            values: [stats.min, stats.q1, stats.q2, stats.q3, stats.max],
          }))
          .sort((a, b) => {
            const aLow = parseInt(a.name.split("-")[0], 10);
            const bLow = parseInt(b.name.split("-")[0], 10);
            return aLow - bLow;
          });
        setSpeedDistribution(transformed);
      }
    } catch (error) {
      console.error("Error fetching report data:", error);
    } finally {
      setMetricsLoading(false);
      setSpeedDistributionLoading(false);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const fetchTravelModes = async () => {
      try {
        const result = await getTravelModeCrowdFlowFunction();
        const transformed = transformTravelModes(result.data);
        setTravelModeOptions(transformed);
      } catch (error) {
        console.error("Error fetching travel modes:", error);
      }
    };
    fetchTravelModes();
  }, [sharedValue]);

  // Lock page scroll — only sidebar should scroll
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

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
        <SearchDropdownGlobal
          leadingIcon={<AirportShuttleIcon />}
          options={travelModeOptions}
          selectedValue={selectedTravelMode}
          onSelect={setSelectedTravelMode}
          placeholder="Select travel mode"
          searchable={false}
        />
        <ButtonNK variant="primary" onClick={handleGenerate}>
          Submit
        </ButtonNK>
      </Wrapper>

      {/* === Full-width map (like CrowdFlowRate) === */}
      <MapContainer>
        <FlowReportMap />
      </MapContainer>

      {/* === Fixed right sidebar (like CrowdFlowRate Summary) === */}
      <ReportSidebar>
        <PageTitle>Flow Report</PageTitle>

        <StatStack>
          <FlowStatCard
            label="Average Speed"
            value={
              metrics && !metricsLoading
                ? Number(metrics.avg_speed_kmph).toFixed(2)
                : "----"
            }
            unit="km/h"
            subtitle={
              metrics && !metricsLoading
                ? `Travel mode: ${metrics.travel_mode || selectedTravelMode}`
                : "Select dates & mode, then Submit"
            }
            accent="#3b82f6"
            isLoading={metricsLoading}
          />
          <FlowStatCard
            label="Average Distance"
            value={
              metrics && !metricsLoading
                ? Number(metrics.avg_distance_km).toFixed(2)
                : "----"
            }
            unit="km"
            subtitle={
              metrics && !metricsLoading
                ? `${metrics.start_date} → ${metrics.end_date}`
                : "Select dates & mode, then Submit"
            }
            accent="#22c55e"
            isLoading={metricsLoading}
          />
          <FlowStatCard
            label="Average Duration"
            value={
              metrics && !metricsLoading
                ? Number(metrics.avg_duration_min).toFixed(1)
                : "----"
            }
            unit="min"
            subtitle={
              metrics && !metricsLoading
                ? `Range: ${metrics.start_date} to ${metrics.end_date}`
                : "Select dates & mode, then Submit"
            }
            accent="#f97316"
            isLoading={metricsLoading}
          />
        </StatStack>

        <FlowBoxplot
          data={speedDistribution}
          title="Speed Distribution"
          subtitle="Boxplot of vehicle speeds (km/h)"
          unit="km/h"
          color="#3b82f6"
          isLoading={speedDistributionLoading}
        />

        <CriticalRoadRanking
          roads={DUMMY_ROADS}
          selectedRoad={selectedRoad}
          onSelect={setSelectedRoad}
        />

        <SectionTitle>Crowd Flow Rate</SectionTitle>

        <GraphAccordion
          thresholds={thresholds}
          setThresholds={setThresholds}
          onGenerate={handleGenerate}
          echartData={DUMMY_PIE}
          isLoading={isLoading}
        />

        <FlowLineChart data={DUMMY_LINE} />
      </ReportSidebar>

    </>
  );
};

export default CrowdFlowRate;
