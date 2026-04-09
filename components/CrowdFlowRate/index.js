import React, { useState, useEffect, useRef, use } from "react";
import { MapDisclaimer, Wrapper } from "./element";
import DateRangeIcon from "@mui/icons-material/DateRange";
import AirportShuttleIcon from "@mui/icons-material/AirportShuttle";
import Map, {
  Layer,
  Source,
  NavigationControl,
  FullscreenControl,
} from "react-map-gl";
import { useSharedState } from "../../context/SharedStateContext";
import Summary from "./Summary";
import {
  getTravelModeCrowdFlowFunction,
  getUserFilterParameter,
  postCrowdFlowRateFunction,
  getRoadGeometryFunction,
} from "../../api/saga";
import TimeDropdown from "./components/TimeDropDown";
import wellknown from "wellknown";
import FilterDropdown from "./components/filterDropdown";
import { LINE_WIDTH_BY_ZOOM } from "../../utils/config";
import { OutlineBoundaryGlobal } from "@/utils/formatter";
import { SearchableDropdownLab } from "..";
const CrowdFlowRate = ({ parameterPage }) => {
  const userId =
    typeof window !== "undefined" ? localStorage.getItem("userId") : null;
  const [isInitialized, setIsInitialized] = useState(false);

  const [selectedRoad, setSelectedRoad] = useState(null);
  const [roadGeometry, setRoadGeometry] = useState(null);
  const [isLoadingGeometry, setIsLoadingGeometry] = useState(false);

  const [selectedDays, setSelectedDays] = useState("2025-02-01");
  const [selectedHours, setSelectedHours] = useState("00:00");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFlow, setSelectedFlow] = useState(["Critical Flow"]);
  const [travelModeOptions, setTravelModeOptions] = useState([]);
  const [selectedTravelMode, setSelectedTravelMode] = useState("walking");
  const [flowData, setFlowData] = useState(null);
  const [echartData, setEchartData] = useState(null);
  const [miniReload, setMiniReload] = useState(false);
  const [thresholds, setThresholds] = useState({
    normal: "100",
    moderate: "300",
    high: "500",
  });

  useEffect(() => {
    const fetchInitialValue = async () => {
      if (!userId) return; // Early return if no userId

      try {
        const payload = {
          page: parameterPage || "crowd_flow_rate", // Default to "crowd_flow_rate" if parameterPage is not provided
          user_id: userId,
        };

        const formData = new FormData();
        Object.entries(payload).forEach(([key, value]) => {
          formData.append(key, value);
        });

        const result = await getUserFilterParameter(formData);

        if (result?.data) {
          const data = result.data;

          setThresholds({
            normal: data.normal_flow_threshold?.toString() || "100",
            moderate: data.moderate_flow_threshold?.toString() || "300",
            high: data.high_flow_threshold?.toString() || "500",
          });

          setSelectedDays(data.specific_date || "2025-02-01");

          setSelectedHours(
            data.hour !== undefined
              ? String(data.hour).padStart(2, "0") + ":00"
              : "00:00",
          );

          setSelectedTravelMode(data.travel_mode || "walking");
        }
      } catch (error) {
        console.error("Error fetching initial values:", error);
        // Optional: Set default values on error or show a notification
      } finally {
        setIsInitialized(true); // Set initialized to true after attempt
      }
    };

    fetchInitialValue();
  }, [userId, parameterPage]); // Added parameterPage to dependencies

  useEffect(() => {
    if (selectedRoad === null) return;

    const fetchRoadGeometry = async () => {
      setIsLoadingGeometry(true);
      setRoadGeometry(null); // clear dulu geometry lama
      try {
        const result = await getRoadGeometryFunction(selectedRoad);
        setRoadGeometry(result.data);
        setIsLoadingGeometry(false);
      } catch (error) {
        console.error("Error fetching road geometry:", error);
        setIsLoadingGeometry(false);
      }
    };
    fetchRoadGeometry();
  }, [selectedRoad]);

  const [viewport, setViewport] = useState({
    width: "100%",
    height: "100vh",
    latitude: -6.17468,
    longitude: 106.82744,
    zoom: 12,
  });
  const days = Array.from({ length: 28 }, (_, d) => {
    const day = String(d + 1).padStart(2, "0");
    const date = `2025-02-${day}`;
    return { value: date, label: date, count: "" };
  });
  const { sharedValue, cityDetail } = useSharedState();
  const token =
    "pk.eyJ1Ijoia3Jpc3RpYW4yNyIsImEiOiJjbGZtN3d3aG0wOWF0NDNsbHdjZXRrd24zIn0.OekZakK-ssflmiDa2kdalw";

  const flows = [
    { value: "Normal Flow", label: "Normal Flow", count: "5.5M" },
    { value: "Moderate Flow", label: "Moderate Flow", count: "2.8M" },
    { value: "High Flow", label: "High Flow", count: "1.2M" },
    { value: "Critical Flow", label: "Critical Flow", count: "1.1M" },
  ];
  useEffect(() => {
    if (
      cityDetail &&
      Array.isArray(cityDetail.coordinates) &&
      cityDetail.coordinates.length >= 2
    ) {
      setViewport((prevViewport) => ({
        ...prevViewport,
        latitude: cityDetail.coordinates[0],
        longitude: cityDetail.coordinates[1],
      }));
      setMiniReload((prevReload) => !prevReload); // More common toggle approach
    }
  }, [sharedValue, cityDetail]);
  const transformTravelModes = (apiResponse) => {
    return apiResponse.travel_mode.map((mode) => ({
      value: mode,
      label: mode
        .split("_")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" "), // "transit_walking" → "Transit Walking"
    }));
  };
  useEffect(() => {
    const fetchTravelModes = async () => {
      try {
        const result = await getTravelModeCrowdFlowFunction(); // Your API endpoint

        const transformed = transformTravelModes(result.data);
        setTravelModeOptions(transformed);
      } catch (error) {
        console.error("Error fetching travel modes:", error);
      }
    };

    fetchTravelModes();
  }, [sharedValue]);

  const toggleDay = (value) => {
    setSelectedDays((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );
  };

  const toggleFlow = (value) => {
    setSelectedFlow((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );
  };

  const onGenerate = async () => {
    setIsLoading(true);

    try {
      const payload = {
        high_flow_threshold: parseFloat(thresholds.high),
        moderate_flow_threshold: parseFloat(thresholds.moderate),
        low_flow_threshold: parseFloat(thresholds.normal),
        specific_date: selectedDays, // Single date string kayak "2025-02-20"
        hour: parseInt(selectedHours.split(":")[0]), // Extract hour part
        travel_mode: selectedTravelMode,
        user_id: userId || "",
      };

      const formData = new FormData();
      Object.entries(payload).forEach(([key, value]) => {
        formData.append(key, value);
      });

      formData.append("response_type", "raw");

      const formDataEchart = new FormData();
      Object.entries(payload).forEach(([key, value]) => {
        formDataEchart.append(key, value);
      });
      formDataEchart.append("response_type", "echart");

      const [rawResult, echartResult] = await Promise.all([
        postCrowdFlowRateFunction(formData),
        postCrowdFlowRateFunction(formDataEchart),
      ]);

      setEchartData(echartResult.data);
      setFlowData(rawResult.data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    if (isInitialized) {
      onGenerate();
    }
  }, [isInitialized]);
  const convertToGeoJSON = (data) => {
    if (!data || !Array.isArray(data)) return null;

    return {
      type: "FeatureCollection",
      features: data
        .filter((item) => item && item.ori_geom) // Filter item yang valid
        .map((item, index) => {
          try {
            return {
              type: "Feature",
              id: index,
              geometry: wellknown.parse(item.ori_geom),
              properties: {
                flow_rate_label: item.flow_rate_label || "Unknown",
                trip_scaled_ratio: parseFloat(item.trip_scaled_ratio) || 0,
                travel_mode: item.travel_mode || "walking",
                st_h: item.st_h || "0",
              },
            };
          } catch (error) {
            console.error("Error parsing geometry:", error, item);
            return null;
          }
        })
        .filter(Boolean), // Buang yang null
    };
  };

  const commonMapView = (
    <Map
      initialViewState={{
        longitude: viewport.longitude || startPoint?.longitude,
        latitude: viewport.latitude || endpoint?.longitude,
        zoom: viewport.zoom,
      }}
      style={{ height: "calc(100vh - 196px)", width: "100vw" }}
      mapStyle="mapbox://styles/mapbox/streets-v12"
      mapboxAccessToken={token}
    >
      {roadGeometry && (
        <Source id="road-geometry" type="geojson" data={roadGeometry}>
          {/* Fill polygon */}
          <Layer
            id="road-geometry-fill"
            type="fill"
            paint={{
              "fill-color": "#f97316",
              "fill-opacity": 0.4,
            }}
          />
          {/* Outline biar keliatan pinggirnya */}
          <Layer
            id="road-geometry-outline"
            type="line"
            paint={{
              "line-color": "#ea580c",
              "line-width": 2,
              "line-opacity": 0.8,
            }}
          />
        </Source>
      )}

      {flowData && flowData.length > 0 && (
        <Source id="flow-data" type="geojson" data={convertToGeoJSON(flowData)}>
          <Layer
            id="flow-lines"
            type="line"
            paint={{
              "line-color": [
                "match",
                ["get", "flow_rate_label"],
                "Normal Flow",
                "#22C55E", // ✅ Hijau (sesuai legend)
                "Moderate Flow",
                "#EAB308", // ✅ Kuning/Gold (sesuai legend)
                "Medium Flow",
                "#EAB308", // ✅ Kuning/Gold (sama dengan Moderate)
                "High Flow",
                "#F97316", // ✅ Orange (sesuai legend)
                "Critical Flow",
                "#EF4444", // ✅ Merah (sesuai legend)
                "#6B7280", // Default abu-abu
              ],
              // ✅ Line width berdasarkan zoom level
              "line-width": LINE_WIDTH_BY_ZOOM,
              "line-opacity": 0.9,
            }}
          />
        </Source>
      )}
      <NavigationControl
        position="bottom-left"
        style={{
          position: "fixed",
          bottom: 30,
          left: "1vw",
          borderRadius: " 0px 0px 5px 5px",
        }}
      />
      <FullscreenControl
        position="bottom-left"
        style={{
          position: "fixed",
          bottom: 118,
          left: "1vw",
          borderBottom: 0,
          borderRadius: "5px 5px 0 0",
        }}
      />
      <OutlineBoundaryGlobal />
      {isLoadingGeometry && (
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
          Loading road geometry...
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      )}
    </Map>
  );
  return (
    <>
      <Wrapper>
        {/* <FilterCheckbox
          title="Days"
          items={days}
          selectedItems={selectedDays}
          onToggle={toggleDay}
          onToggleAll={setSelectedDays}
        /> */}
        <SearchableDropdownLab
          selectedValue={selectedRoad}
          onSelect={setSelectedRoad}
          placeholder="Select road name"
        />
        <FilterDropdown
          title={
            <DateRangeIcon
              style={{
                verticalAlign: "middle",
                marginRight: "8px",
                color: "#6b7280",
                marginBottom: "2px",
              }}
            />
          }
          items={days}
          selectedValue={selectedDays}
          onSelect={setSelectedDays}
          placeholder="Select date"
        />

        <TimeDropdown
          value={selectedHours}
          onChange={setSelectedHours}
          label="Select Time"
        />
        <FilterDropdown
          title={
            <AirportShuttleIcon
              style={{
                verticalAlign: "middle",
                marginRight: "8px",
                color: "#6b7280",
                marginBottom: "2px",
              }}
            />
          }
          items={travelModeOptions}
          selectedValue={selectedTravelMode}
          onSelect={setSelectedTravelMode}
          placeholder="Select travel mode"
        />

        {/* <FilterCheckbox
          title="Flow Rate Label"
          items={flows}
          selectedItems={selectedFlow}
          onToggle={toggleFlow}
          onToggleAll={setSelectedFlow}
        /> */}
      </Wrapper>

      <div>
        {miniReload ? (
          <React.Fragment key="map-reload">{commonMapView}</React.Fragment>
        ) : (
          commonMapView
        )}
      </div>

      <MapDisclaimer>
        Displayed route lines may not precisely align with underlying base map
        roads due to differences in data sources and resolution.
      </MapDisclaimer>

      {userId && (
        <Summary
          isLoading={isLoading}
          onGenerate={onGenerate}
          setThresholds={setThresholds}
          thresholds={thresholds}
          echartData={echartData}
        />
      )}
    </>
  );
};

export default CrowdFlowRate;
