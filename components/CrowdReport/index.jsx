import React, { useState, useEffect } from "react";
import {
  Wrapper,
  PageTitle,
  ReportSidebar,
  SidebarExpandButton,
  StatPanel,
  MapContainer,
} from "./element";
import DateRangeIcon from "@mui/icons-material/DateRange";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { generateDateOptions } from "../../utils/formatter";
import SearchDropdownGlobal from "../global/SearchDropdown";
import { MapOverlayDropdown } from "../global/elements";
import { useRoadNameOptions } from "../../hooks/useRoadNameOptions";
import FlowStatCard from "./components/FlowStatCard";
import FlowBoxplot from "./components/FlowBoxplot";
import FlowLineChart from "./components/FlowLineChart";
import CrowdFlowRateGraph from "./components/CrowdFlowRateGraph";
import CrowdPressureGraph from "./components/CrowdPressureGraph";
import ThroughputGraph from "./components/ThroughputGraph";
import FlowReportMap from "./components/FlowReportMap";
import CriticalRoadRanking from "./components/CriticalRoadRanking";
import ClassificationFramework from "./components/ClassificationFramework";
import RoadRiskDetail from "./components/RoadRiskDetail";
import HourlyRiskMatrix from "./components/HourlyRiskMatrix";
import ThresholdPanel from "./components/ThresholdPanel";
import {
  getTravelModeCrowdFlowFunction,
  postAverageMetricsFunction,
  postSpeedDistributionFunction,
  postRoadRiskRankingByNameFunction,
  postRoadRiskRankingMapFunction,
  getRoadGeometryFunction,
  postRoadReportLabelFunction,
  postRoadReportRiskDetailByNameFunction,
  postRoadReportRiskTimeDayByNameFunction,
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

const DUMMY_PRESSURE = [
  {
    flow_rate_label: "No Risk Pressure",
    percentage_count: 22.46,
    total_count: 1975,
  },
  {
    flow_rate_label: "Low Risk Pressure",
    percentage_count: 5.32,
    total_count: 468,
  },
  {
    flow_rate_label: "Medium Risk Pressure",
    percentage_count: 63.71,
    total_count: 5602,
  },
  {
    flow_rate_label: "Medium-High Risk Pressure",
    percentage_count: 8.18,
    total_count: 719,
  },
  {
    flow_rate_label: "High Risk Pressure",
    percentage_count: 0.33,
    total_count: 29,
  },
];

const DUMMY_THROUGHPUT = [
  {
    flow_rate_label: "Underused Road",
    percentage_count: 56.56,
    total_count: 4973,
  },
  {
    flow_rate_label: "Overused Road",
    percentage_count: 40.15,
    total_count: 3531,
  },
  {
    flow_rate_label: "Optimum Road",
    percentage_count: 3.29,
    total_count: 289,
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

const DEFAULT_THRESHOLDS = {
  // Crowd Flow
  low_flow_threshold: "",
  moderate_flow_threshold: "",
  high_flow_threshold: "",
  // Crowd Pressure
  low_density_threshold: "",
  high_density_threshold: "",
  slow_movement_threshold: "",
  fast_movement_threshold: "",
  // Throughput Efficiency
  max_capacity_people: "",
  overused_efficiency_threshold: "",
  underused_efficiency_threshold: "",
};

const normalizeRoadRanking = (data) => {
  const list = Array.isArray(data)
    ? data
    : (data?.top_roads ?? data?.ranking ?? data?.roads ?? []);

  return list.map((item, index) => {
    const name =
      item.road_name ?? item.name ?? item.road ?? `Road ${index + 1}`;

    return {
      id: name,
      name,
      rank: item.rank ?? index + 1,
      totalSegments: item.total_segments,
      totalCriticalHours: item.total_critical_hours,
    };
  });
};

const CrowdFlowRate = ({ parameterPage }) => {
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [selectedFirstDate, setSelectedFirstDate] = useState("2026-03-01");
  const [selectedSecondDate, setSelectedSecondDate] = useState("2026-03-02");
  const { sharedValue } = useSharedState();
  const [travelModeOptions, setTravelModeOptions] = useState([]);
  const [selectedTravelMode, setSelectedTravelMode] = useState("walking");
  const [selectedRoad, setSelectedRoad] = useState(null);
  const [thresholds, setThresholds] = useState(DEFAULT_THRESHOLDS);
  const [isLoading, setIsLoading] = useState(false);
  const [metrics, setMetrics] = useState(null);
  const [metricsLoading, setMetricsLoading] = useState(false);
  const [speedDistribution, setSpeedDistribution] = useState(null);
  const [speedDistributionLoading, setSpeedDistributionLoading] =
    useState(false);
  const [roadRanking, setRoadRanking] = useState([]);
  const [roadRankingLoading, setRoadRankingLoading] = useState(false);
  const [roadRiskMap, setRoadRiskMap] = useState(null);
  const [roadRiskMapLoading, setRoadRiskMapLoading] = useState(false);
  const [classificationLabels, setClassificationLabels] = useState([]);
  const [classificationLoading, setClassificationLoading] = useState(true);
  const [roadRiskDetail, setRoadRiskDetail] = useState(null);
  const [roadRiskDetailLoading, setRoadRiskDetailLoading] = useState(false);
  const [roadRiskTimeday, setRoadRiskTimeday] = useState(null);
  const [roadRiskTimedayLoading, setRoadRiskTimedayLoading] = useState(false);

  // Map road picker.
  const { options: roadNameOptions } = useRoadNameOptions();
  const [mapRoadName, setMapRoadName] = useState(null);
  const [roadGeometry, setRoadGeometry] = useState(null);
  const [isLoadingGeometry, setIsLoadingGeometry] = useState(false);

  const dateOptions = generateDateOptions(2026, 3);

  // One-way sync: ranking → dropdown always fills the dropdown.
  // Dropdown → ranking only highlights if the road is in the ranking list;
  // otherwise the ranking highlight clears.
  const handleRankingRoadSelect = (roadName) => {
    setSelectedRoad(roadName);
    setMapRoadName(roadName);
  };

  const handleMapRoadSelect = (roadName) => {
    setMapRoadName(roadName);
    if (!roadName) {
      setSelectedRoad(null);
      return;
    }
    const inRanking = roadRanking.some((r) => r.id === roadName);
    setSelectedRoad(inRanking ? roadName : null);
  };

  useEffect(() => {
    if (!mapRoadName) return;

    let cancelled = false;

    const fetchRoadGeometry = async () => {
      setIsLoadingGeometry(true);
      setRoadGeometry(null);
      try {
        const result = await getRoadGeometryFunction(mapRoadName);
        if (cancelled) return;
        if (result?.data?.type === "FeatureCollection") {
          setRoadGeometry(result.data);
        } else {
          console.error("Unexpected road geometry response:", result);
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Error fetching road geometry:", error);
        }
      } finally {
        if (!cancelled) setIsLoadingGeometry(false);
      }
    };

    fetchRoadGeometry();

    return () => {
      cancelled = true;
    };
  }, [mapRoadName]);

  useEffect(() => {
    if (!mapRoadName) {
      setRoadRiskDetail(null);
      return;
    }

    let cancelled = false;

    const fetchRiskDetail = async () => {
      setRoadRiskDetailLoading(true);
      try {
        const fd = new FormData();
        fd.append("start_date", selectedFirstDate);
        fd.append("end_date", selectedSecondDate);
        fd.append("travel_mode", selectedTravelMode);
        fd.append("road_name", mapRoadName);

        const result = await postRoadReportRiskDetailByNameFunction(fd);
        if (cancelled) return;
        if (result?.data?.data) {
          setRoadRiskDetail(result.data);
        } else {
          setRoadRiskDetail(null);
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Error fetching road risk detail:", error);
        }
      } finally {
        if (!cancelled) setRoadRiskDetailLoading(false);
      }
    };

    fetchRiskDetail();

    return () => {
      cancelled = true;
    };
  }, [mapRoadName, selectedFirstDate, selectedSecondDate, selectedTravelMode]);

  useEffect(() => {
    if (!mapRoadName) {
      setRoadRiskTimeday(null);
      return;
    }

    let cancelled = false;

    const fetchRiskTimeday = async () => {
      setRoadRiskTimedayLoading(true);
      try {
        const fd = new FormData();
        fd.append("start_date", selectedFirstDate);
        fd.append("end_date", selectedSecondDate);
        fd.append("travel_mode", selectedTravelMode);
        fd.append("road_name", mapRoadName);

        const result = await postRoadReportRiskTimeDayByNameFunction(fd);
        if (cancelled) return;
        // This endpoint returns a flat payload (classes + by_hour at the top
        // level), not the nested `data` shape the risk detail endpoint uses.
        if (result?.data?.by_hour) {
          setRoadRiskTimeday(result.data);
        } else {
          setRoadRiskTimeday(null);
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Error fetching road risk timeday:", error);
        }
      } finally {
        if (!cancelled) setRoadRiskTimedayLoading(false);
      }
    };

    fetchRiskTimeday();

    return () => {
      cancelled = true;
    };
  }, [mapRoadName, selectedFirstDate, selectedSecondDate, selectedTravelMode]);

  const loadRoadRiskMap = async (formData) => {
    setRoadRiskMapLoading(true);
    try {
      const result = await postRoadRiskRankingMapFunction(formData);
      if (result?.data?.features) {
        setRoadRiskMap(result.data);
      } else {
        console.error("Unexpected road risk map response:", result);
      }
    } catch (error) {
      console.error("Error fetching road risk map:", error);
    } finally {
      setRoadRiskMapLoading(false);
    }
  };

  // Only /report/road_risk_ranking consumes the threshold params — its response
  // metadata carries the score_weights they drive. The other three endpoints
  // take start_date / end_date / travel_mode only, so they get their own body.
  const buildFormData = (withThresholds = false) => {
    const fd = new FormData();
    fd.append("start_date", selectedFirstDate);
    fd.append("end_date", selectedSecondDate);
    fd.append("travel_mode", selectedTravelMode);

    if (withThresholds) {
      Object.entries(thresholds).forEach(([key, value]) => {
        if (value !== "" && value !== null && value !== undefined) {
          fd.append(key, value);
        }
      });
    }

    return fd;
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    setMetricsLoading(true);
    setSpeedDistributionLoading(true);
    setRoadRankingLoading(true);

    try {
      // Map layer runs on its own track — see loadRoadRiskMap.
      loadRoadRiskMap(buildFormData(true));

      const [metricsRes, speedRes, roadRes] = await Promise.all([
        postAverageMetricsFunction(buildFormData()),
        postSpeedDistributionFunction(buildFormData()),
        postRoadRiskRankingByNameFunction(buildFormData()),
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

      setRoadRanking(normalizeRoadRanking(roadRes?.data));
    } catch (error) {
      console.error("Error fetching report data:", error);
    } finally {
      setMetricsLoading(false);
      setSpeedDistributionLoading(false);
      setRoadRankingLoading(false);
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

  useEffect(() => {
    let cancelled = false;

    const fetchClassificationLabels = async () => {
      try {
        const result = await postRoadReportLabelFunction(new FormData());
        if (cancelled) return;
        setClassificationLabels(result?.data ?? []);
      } catch (error) {
        if (!cancelled) {
          console.error("Error fetching classification labels:", error);
        }
      } finally {
        if (!cancelled) setClassificationLoading(false);
      }
    };

    fetchClassificationLabels();

    return () => {
      cancelled = true;
    };
  }, []);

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
        <MapOverlayDropdown>
          <SearchDropdownGlobal
            options={roadNameOptions}
            selectedValue={mapRoadName}
            onSelect={handleMapRoadSelect}
            placeholder="Select Road Name"
          />
        </MapOverlayDropdown>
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
      </Wrapper>

      {/* === Full-width map === */}
      <MapContainer>
        <FlowReportMap
          riskData={roadRiskMap}
          riskLoading={roadRiskMapLoading}
          roadGeometry={roadGeometry}
          roadGeometryLoading={isLoadingGeometry}
          sidebarExpanded={sidebarExpanded}
        />
      </MapContainer>

      {/* === Fixed right sidebar === */}
      <ReportSidebar $expanded={sidebarExpanded}>
        <SidebarExpandButton
          onClick={() => setSidebarExpanded((prev) => !prev)}
          aria-label={sidebarExpanded ? "Collapse panel" : "Expand panel"}
        >
          {sidebarExpanded ? (
            <KeyboardArrowRightIcon />
          ) : (
            <KeyboardArrowLeftIcon />
          )}
        </SidebarExpandButton>

        <PageTitle>Flow Report</PageTitle>

        <ThresholdPanel
          thresholds={thresholds}
          setThresholds={setThresholds}
          onGenerate={handleGenerate}
          isLoading={isLoading}
        />

        <StatPanel>
          <FlowStatCard
            label="Average Speed"
            value={
              metrics && !metricsLoading
                ? Number(metrics.avg_speed_kmph).toFixed(2)
                : "----"
            }
            unit="km/h"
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
            isLoading={metricsLoading}
          />
        </StatPanel>

        <FlowBoxplot
          data={speedDistribution}
          title="Speed Distribution"
          subtitle="Boxplot of vehicle speeds (km/h)"
          unit="km/h"
          color="#3b82f6"
          isLoading={speedDistributionLoading}
        />

        <CriticalRoadRanking
          roads={roadRanking}
          isLoading={roadRankingLoading}
          selectedRoad={selectedRoad}
          onSelect={handleRankingRoadSelect}
        />
        <ClassificationFramework
          labels={classificationLabels}
          isLoading={classificationLoading}
        />
        <RoadRiskDetail
          detail={roadRiskDetail}
          isLoading={roadRiskDetailLoading}
          roadName={mapRoadName}
        />
        <HourlyRiskMatrix
          matrix={roadRiskTimeday}
          isLoading={roadRiskTimedayLoading}
          roadName={mapRoadName}
          fullWidth={sidebarExpanded}
        />

        <CrowdFlowRateGraph echartData={DUMMY_PIE} />

        <FlowLineChart data={DUMMY_LINE} />

        <CrowdPressureGraph echartData={DUMMY_PRESSURE} />

        <ThroughputGraph echartData={DUMMY_THROUGHPUT} />
      </ReportSidebar>
    </>
  );
};

export default CrowdFlowRate;
