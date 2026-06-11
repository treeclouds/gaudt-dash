import React, { useState, useEffect, useRef } from "react";
import { Wrapper } from "./element";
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
  postCrowdPressureFunction,
  getUserFilterParameter,
  getRoadGeometryFunction,
} from "../../api/saga";
import TimeDropdown from "./components/TimeDropDown";
import wellknown from "wellknown";
import FilterDropdown from "./components/filterDropdown";
import { LINE_WIDTH_BY_ZOOM } from "../../utils/config";
import { OutlineBoundaryGlobal } from "@/utils/formatter";
import { MapDisclaimer } from "../CrowdFlowRate/element";
import SearchableDropdownLab from "../SearchableDropdownLab";
import {
  LoadingGeometryLayer,
  RoadGeometryLayerSearchResult,
} from "../../utils/formatter";
import useRoadFlyTo from "../../utils/useFlyTo";

const CrowdPressureAnalys = ({ parameterPage }) => {
  const mapRef = useRef();
  const { flyToRoad } = useRoadFlyTo(mapRef);
  const userId =
    typeof window !== "undefined" ? localStorage.getItem("userId") : null;
  const [isInitialized, setIsInitialized] = useState(false);
  const [selectedDays, setSelectedDays] = useState("2025-02-01");
  const [selectedHours, setSelectedHours] = useState("00:00");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFlow, setSelectedFlow] = useState(["Critical Flow"]);
  const [travelModeOptions, setTravelModeOptions] = useState([]);
  const [selectedTravelMode, setSelectedTravelMode] = useState("walking");
  const [crowdPressureData, setCrowdPressureData] = useState(null);
  const [echartData, setEchartData] = useState(null);
  const [miniReload, setMiniReload] = useState(false);
  const [thresholds, setThresholds] = useState({
    low: 1,
    fast: 5,
    high: 4,
    slow: 3,
  });

  const [selectedRoad, setSelectedRoad] = useState(null);
  const [roadGeometry, setRoadGeometry] = useState(null);
  const [isLoadingGeometry, setIsLoadingGeometry] = useState(false);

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

  useEffect(() => {
    const fetchInitialValue = async () => {
      if (!userId) return; // Early return if no userId

      try {
        const payload = {
          page: parameterPage,
          user_id: userId,
        };

        const formData = new FormData();
        Object.entries(payload).forEach(([key, value]) => {
          formData.append(key, value);
        });

        const result = await getUserFilterParameter(formData);
        console.log("Initial values data:", result);

        if (result?.data) {
          const data = result.data;
          setThresholds({
            low: data.low_density_threshold?.toString() || "3",
            fast: data.fast_movement_threshold?.toString() || "3.5",
            high: data.high_density_threshold?.toString() || "5",
            slow: data.slow_movement_threshold?.toString() || "5",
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
        setIsInitialized(true); // Set initialized to true after attempting to fetch initial values, regardless of success or failure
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
        flyToRoad(result.data);
        setIsLoadingGeometry(false);
      } catch (error) {
        console.error("Error fetching road geometry:", error);
        setIsLoadingGeometry(false);
      }
    };
    fetchRoadGeometry();
  }, [selectedRoad]);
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
        fast_movement_threshold: parseFloat(thresholds.fast),
        slow_movement_threshold: parseFloat(thresholds.slow),
        high_density_threshold: parseFloat(thresholds.high),
        low_density_threshold: parseFloat(thresholds.low),
        specific_date: selectedDays, // Single date string kayak "2025-02-20"
        travel_mode: selectedTravelMode,
        hour: parseInt(selectedHours.split(":")[0]), // Extract hour part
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
        postCrowdPressureFunction(formData),
        postCrowdPressureFunction(formDataEchart),
      ]);

      setEchartData(echartResult.data);
      setCrowdPressureData(rawResult.data);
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
                crowd_pressure_label: item.crowd_pressure_label || "Unknown",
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
      ref={mapRef}
      style={{ height: "calc(100vh - 196px)", width: "100vw" }}
      mapStyle="mapbox://styles/mapbox/streets-v12"
      mapboxAccessToken={token}
    >
      {roadGeometry && (
        <RoadGeometryLayerSearchResult roadGeometry={roadGeometry} />
      )}
      <OutlineBoundaryGlobal />
      {isLoadingGeometry && <LoadingGeometryLayer />}
      {crowdPressureData && crowdPressureData.length > 0 && (
        <Source
          id="flow-data"
          type="geojson"
          data={convertToGeoJSON(crowdPressureData)}
        >
          <Layer
            id="flow-lines"
            type="line"
            paint={{
              "line-color": [
                "match",
                ["get", "crowd_pressure_label"],
                "No Risk Pressure",
                "#22C55E", // ✅ Hijau - Level 0 (Aman)
                "Low Risk Pressure",
                "#84CC16", // ✅ Hijau Muda - Level 0.5 (Rendah)
                "Medium Risk Pressure",
                "#EAB308", // ✅ Kuning/Gold - Level 1 (Sedang)
                "Medium-High Risk Pressure",
                "#F97316", // ✅ Orange - Level 1.5 (Tinggi)
                "High Risk Pressure",
                "#EF4444", // ✅ Merah - Level 2 (Kritis)
                "#6B7280", // Default abu-abu
              ],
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
          borderRadius: "0px 0px 5px 5px",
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

export default CrowdPressureAnalys;
