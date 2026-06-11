import React, { useState, useEffect, useRef } from "react";
import { Wrapper } from "./element";
import DateRangeIcon from "@mui/icons-material/DateRange";
import AirportShuttleIcon from "@mui/icons-material/AirportShuttle";
import SearchableDropdownLab from "../SearchableDropdownLab";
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
  postCrowdDensityFunction,
  getUserFilterParameter,
  getRoadGeometryFunction,
} from "../../api/saga";
import TimeDropdown from "./components/TimeDropDown";
import wellknown from "wellknown";
import FilterDropdown from "./components/filterDropdown";
import { OutlineBoundaryGlobal } from "@/utils/formatter";
import { MapDisclaimer } from "../CrowdFlowRate/element";
import {
  LoadingGeometryLayer,
  RoadGeometryLayerSearchResult,
} from "../../utils/formatter";
import useRoadFlyTo from "../../utils/useFlyTo";

const CrowdDensity = ({ parameterPage }) => {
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
  const [densityData, setDensityData] = useState(null);
  const [echartData, setEchartData] = useState(null);
  const [miniReload, setMiniReload] = useState(false);
  const [thresholds, setThresholds] = useState({
    low: 1,
    high: 5,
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
            high: data.high_density_threshold?.toString() || "5",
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
        postCrowdDensityFunction(formData),
        postCrowdDensityFunction(formDataEchart),
      ]);

      setEchartData(echartResult.data);
      setDensityData(rawResult.data);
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

  const convertDensityToGeoJSON = (data) => {
    if (!data || !Array.isArray(data)) return null;

    return {
      type: "FeatureCollection",
      features: data
        .filter((item) => item && item.grid_geometry) // ✅ Ubah dari ori_geom
        .map((item, index) => {
          try {
            return {
              type: "Feature",
              id: index,
              geometry: wellknown.parse(item.grid_geometry), // ✅ Parse POLYGON
              properties: {
                density_label: item.crowd_density_label || "Unknown", // ✅ Beda property
                st_h: item.st_h || "0",
                start_date: item.start_date || "",
                travel_mode: item.travel_mode || "walking",
              },
            };
          } catch (error) {
            console.error("Error parsing grid geometry:", error, item);
            return null;
          }
        })
        .filter(Boolean), // Buang yang null
    };
  };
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
  const commonMapView = (
    <Map
      initialViewState={{
        longitude: viewport.longitude || startPoint?.longitude,
        latitude: viewport.latitude || endpoint?.longitude,
        zoom: viewport.zoom,
        maxZoom: 15,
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
      {/* 🟢 Density Grid */}
      {densityData && densityData.length > 0 && (
        <Source
          id="density-grid"
          type="geojson"
          data={convertDensityToGeoJSON(densityData)}
        >
          {/* Fill layer */}
          <Layer
            id="density-fill"
            type="fill"
            paint={{
              "fill-color": [
                "match",
                ["get", "density_label"],
                "Low Density",
                "#3B82F6", // 🔵 Biru
                "Medium Density",
                "#22C55E", // 🟢 Hijau
                "High Density",
                "#EF4444", // 🔴 Merah
                "#9CA3AF", // Default gray
              ],
              "fill-opacity": 0.6,
            }}
          />
          {/* Outline layer */}
          <Layer
            id="density-outline"
            type="line"
            paint={{
              "line-color": "#000000",
              "line-width": 0.6,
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

export default CrowdDensity;
