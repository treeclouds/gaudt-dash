import React, { useState, useEffect, useRef } from "react";
import { MapDisclaimer, Wrapper } from "./element";
import { MapOverlayDropdown } from "../global/elements";

import DateRangeIcon from "@mui/icons-material/DateRange";
import AirportShuttleIcon from "@mui/icons-material/AirportShuttle";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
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
import {
  OutlineBoundaryGlobal,
  RoadGeometryLayerSearchResult,
} from "@/utils/formatter";
import { SearchableDropdownLab } from "..";
import {
  LoadingGeometryLayer,
  generateDateOptions,
  generateHourOptions,
} from "../../utils/formatter";

import SearchDropdownGlobal from "../../components/global/SearchDropdown";
import { useRoadNameOptions } from "../../hooks/useRoadNameOptions";

import useRoadFlyTo from "../../utils/useFlyTo";
const CrowdFlowRate = ({ parameterPage }) => {
  const userId =
    typeof window !== "undefined" ? localStorage.getItem("userId") : null;
  const [isInitialized, setIsInitialized] = useState(false);

  const [selectedRoad, setSelectedRoad] = useState(null);
  const [roadGeometry, setRoadGeometry] = useState(null);
  const [isLoadingGeometry, setIsLoadingGeometry] = useState(false);
  const mapRef = useRef();
  const { flyToRoad } = useRoadFlyTo(mapRef);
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

  const dateOptions = generateDateOptions(2025, 2); // Februari 2025
  const hourOptions = generateHourOptions();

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
        flyToRoad(result.data); // Panggil flyTo setelah geometry di-set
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

    const features = data
      .filter((item) => item && item.ori_geom)
      .map((item, index) => {
        try {
          const parsed = wellknown.parse(item.ori_geom);
          if (!parsed) {
            console.warn(
              "wellknown.parse failed for:",
              item.ori_geom?.slice(0, 80),
            );
            return null;
          }
          return {
            type: "Feature",
            id: index,
            geometry: parsed,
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
      .filter(Boolean);

    console.log("Valid features:", features.length, "dari total:", data.length);
    return { type: "FeatureCollection", features };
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

      {roadGeometry && (
        <RoadGeometryLayerSearchResult roadGeometry={roadGeometry} />
      )}
      <OutlineBoundaryGlobal />
      {isLoadingGeometry && <LoadingGeometryLayer />}
    </Map>
  );
  const { options: roadOptions, isLoadingRoad } = useRoadNameOptions();
  return (
    <>
      <MapOverlayDropdown>
        <SearchDropdownGlobal
          options={roadOptions}
          selectedValue={selectedRoad}
          onSelect={setSelectedRoad}
          placeholder="Select Road Name"
        />
      </MapOverlayDropdown>

      <Wrapper>
        {/* <FilterCheckbox
          title="Days"
          items={days}
          selectedItems={selectedDays}
          onToggle={toggleDay}
          onToggleAll={setSelectedDays}
        /> */}

        <SearchDropdownGlobal
          leadingIcon={<DateRangeIcon />}
          options={dateOptions}
          selectedValue={selectedDays}
          onSelect={setSelectedDays}
          searchable={false}
          placeholder="Select date"
        />

        <SearchDropdownGlobal
          leadingIcon={<AccessTimeIcon />} // ganti sesuai icon jam yang kamu punya
          options={hourOptions}
          selectedValue={selectedHours}
          onSelect={setSelectedHours}
          placeholder="Select time"
          searchable={false}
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
