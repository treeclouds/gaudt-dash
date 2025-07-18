import "mapbox-gl/dist/mapbox-gl.css";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import Map, {
  FullscreenControl,
  Layer,
  Marker,
  NavigationControl,
  Source,
} from "react-map-gl";
import {
  BASE_URL_DEV,
  getAmenitiesdemandFunction,
  getAmenitiesSubCategoryFunction,
  getChoroplethDataFunction,
  getChoroplethPointDataFunction,
  getPOICategorySimulationFunction,
  getPOIDetailPointNewGoodCityFunction,
  getSearchResultFunction,
} from "../../api/saga";
import Legend from "./Legend";
import Summary from "./Summary";
import {
  Wrapper,
  WrapperPoint,
  SearchpointAWrapper,
  SearchpointBWrapper,
  LoadingOverlay,
} from "./element";
import moment from "moment";
import { debounce } from "lodash";
import PersonPinCircleIcon from "@mui/icons-material/PersonPinCircle";
import Search from "./dropDownSearch";
import { useSharedState } from "../../context/SharedStateContext";
import Loading from "react-loading";

const AccessibilityMenu = () => {
  const [miniReload, setMiniReload] = useState(false);
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

  const [zoom, setZoom] = useState(14);

  const [viewport, setViewport] = useState({
    longitude: -73.9654,
    latitude: 40.7829,
    zoom: 10,
  });

  const [finalDemandParameter, setFinalDemandParameter] = useState(
    new FormData()
  ); //API accept formdata

  const handleZoom = (newZoom) => {
    setZoom(Math.round(newZoom));
  };

  const [geojsonData, setGeojsonData] = useState(null);
  const [points, setPoints] = useState(null);
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(false);

  const initialColor = [
    { color: "#FAE300", description: "", label: 1 }, // Kuning (Yellow)
    { color: "#F5C600", description: "", label: 2 }, // Darker Yellow
    { color: "#FF9219", description: "", label: 3 }, // Oranye (Orange)
    { color: "#FF6A50", description: "", label: 4 }, // Darker Orange-Red
    { color: "#EA4242", description: "", label: 5 }, // Merah Jambu (Pink-Red)
    { color: "#D22055", description: "", label: 6 }, // Darker Pink-Red
    { color: "#C00B68", description: "", label: 7 }, // Merah Ungu (Red-Purple)
    { color: "#A51F7E", description: "", label: 8 }, // Transition Purple
    { color: "#892B8D", description: "", label: 9 }, // Ungu (Purple)
    { color: "#223F9A", description: "", label: 10 }, // Biru (Blue)
    {
      color: "#fff",
      description: "Default (White)",
      label: 11,
    }, // White remains the same
  ];

  const [colorRanges, setColorRange] = useState(initialColor);

  useEffect(() => {
    const fetchChoroplethData = async (levelType) => {
      try {
        const result = await getChoroplethDataFunction(levelType, sharedValue);
        const url = result.data.url + `?request_time=${moment().format()}`;
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setGeojsonData(data);
        const extractedFeatures = data.features || [];
        setFeatures(extractedFeatures);
      } catch (error) {
        console.error("Error fetching GeoJSON data:", error);
      }
    };

    const fetchDataBasedOnZoom = debounce(async () => {
      if (sharedValue === "singapore") {
        await fetchChoroplethData("subzone");
      } else {
        if (zoom <= 10) {
          await fetchChoroplethData("borough");
        } else if (zoom >= 11) {
          await fetchChoroplethData("nta");
        }
      }
    }, 300); // Adjust the debounce delay as needed

    fetchDataBasedOnZoom();
    return () => {
      fetchDataBasedOnZoom.cancel();
    };
  }, [miniReload, zoom, sharedValue]);

  useEffect(() => {
    if (!finalDemandParameter) return;
    if (sharedValue !== "singapore" && sharedValue !== "new_york") return;

    setLoading(true);

    const getDemandData = async () => {
      try {
        const result = await getAmenitiesdemandFunction(finalDemandParameter);

        if (result.name === "AxiosError") {
          console.log(result);
        } else {
          let properties = result?.data?.value?.features;

          // Step 1: Create a lookup table from properties using label as the key
          const binRangeLookup = Object.fromEntries(
            properties.map(({ properties }) => [
              properties.label,
              properties.bin_range,
            ])
          );

          // Step 2: Update colorRanges to replace description with bin_range
          const updatedColorRanges = colorRanges.map(({ color, label }) => ({
            color,
            label,
            description: binRangeLookup[label] || "No data available", // Replace description
          }));

          setColorRange(updatedColorRanges);
          setPoints(result?.data?.value);
        }
      } catch (error) {
        console.error("Error fetching GeoJSON data:", error);
      } finally {
        setLoading(false); // Ensures loading state resets on success or failure
      }
    };

    getDemandData();
  }, [finalDemandParameter, sharedValue]);

  const mapRef = useRef(null);

  const { sharedValue, cityDetail } = useSharedState();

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

  const commonMapView = (
    <Map
      ref={mapRef}
      initialViewState={{
        longitude: viewport.longitude,
        latitude: viewport.latitude,
        zoom: viewport.zoom,
        maxZoom: 20,
        minZoom: 10,
      }}
      onLoad={() => console.log("Map loaded successfully")}
      style={{ height: "calc(100vh - 120px)", width: "100%" }}
      mapStyle="mapbox://styles/kyotokal/cllvrk8jq00dw01r4a4v9bxji"
      mapboxAccessToken={token}
      onZoom={(e) => {
        handleZoom(e.viewState.zoom);
      }}
      interactiveLayerIds={["polygon-layer"]}
    >
      {geojsonData && (
        <Source id="geojson-data" type="geojson" data={geojsonData}>
          <Layer
            id="line-layer"
            type="line"
            paint={{
              "line-color": "#868992", // Updated line color
              "line-width": 1,
            }}
            interactive={true}
          />
          <Layer
            id="polygon-layer"
            type="fill"
            paint={{
              "fill-color": "transparent", // Transparent fill
              "fill-opacity": 0, // Ensures full transparency
            }}
          />
        </Source>
      )}

      <Source id="points" type="geojson" data={points}>
        <Layer
          id="points-layer"
          type="circle"
          paint={{
            "circle-radius": [
              "interpolate",
              ["linear"],
              ["get", "size"], // Use the "size" property
              1,
              3,
              3,
              5,
              5,
              9,
              7,
              13,
              11,
              15,
              13,
              17,
              17,
              19,
              19,
              23,
              23,
              25,
              29,
              29,
            ],
            "circle-color": [
              "match",
              ["get", "label"],
              1,
              "#FAE300", // Kuning (Yellow)
              2,
              "#F5C600", // Darker Yellow
              3,
              "#FF9219", // Oranye (Orange)
              4,
              "#FF6A50", // Darker Orange-Red
              5,
              "#EA4242", // Merah Jambu (Pink-Red)
              6,
              "#D22055", // Darker Pink-Red
              7,
              "#C00B68", // Merah Ungu (Red-Purple)
              8,
              "#A51F7E", // Transition Purple
              9,
              "#892B8D", // Ungu (Purple)
              10,
              "#223F9A", // Biru (Blue)
              "#fff", // Default color if label is missing
            ],
          }}
        />
      </Source>
      <Source
        id="composite"
        type="vector"
        url="mapbox://mapbox.mapbox-streets-v8"
      >
        <Layer
          id="3d-buildings"
          source="composite"
          source-layer="building"
          type="fill-extrusion"
          minzoom={15}
          paint={{
            "fill-extrusion-color": [
              "interpolate",
              ["linear"],
              ["get", "height"],
              0,
              "#d6e9c6", // rendah
              50,
              "#faebcc", // sedang
              100,
              "#ebccd1", // tinggi
            ],
            "fill-extrusion-height": ["get", "height"],
            "fill-extrusion-base": ["get", "min_height"],
            "fill-extrusion-opacity": 0.9,
          }}
        />
      </Source>
    </Map>
  );

  return (
    <>
      {loading ? (
        <LoadingOverlay>
          <Loading type={"bars"} color={"#625ADF"} />
        </LoadingOverlay>
      ) : null}
      <div>
        {miniReload ? (
          <React.Fragment key="map-reload">{commonMapView}</React.Fragment>
        ) : (
          commonMapView
        )}
      </div>

      <Summary
        colorRanges={colorRanges}
        setFinalDemandParameter={setFinalDemandParameter}
      />
    </>
  );
};

export default AccessibilityMenu;
