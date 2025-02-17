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
  getChoroplethDataFunction,
  getChoroplethPointDataFunction,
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
  const [searching, setSearching] = useState("");
  const [searchingAreaB, setSearchingAreaB] = useState("");
  const [miniReload, setMiniReload] = useState(false);

  const [resultDataSearch, setResultDataSearch] = useState(null);
  const [resultDataSearchB, setResultDataSearchB] = useState(null);

  const [poiData, setPoiData] = useState(null);
  const [isOpen, setIsopen] = useState(false);
  const token =
    "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ";

  const [zoom, setZoom] = useState(14);

  const [viewport, setViewport] = useState({
    longitude: -73.9654,
    latitude: 40.7829,
    zoom: 10,
  });
  const [clickMode, setClickMode] = useState("start");

  const handleMapClick = (event) => {
    const clickedLatitude = event.lngLat.lat;
    const clickedLongitude = event.lngLat.lng;
    setIsopen(false);
    setViewport({
      ...viewport,
      longitude: clickedLongitude,
      latitude: clickedLatitude,
    });
  };

  const handleZoom = (newZoom) => {
    setZoom(Math.round(newZoom));
  };

  const [geojsonData, setGeojsonData] = useState(null);
  const [points, setPoints] = useState(null);
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(false);

  const [dropdown, setDropdown] = useState("health_clinic");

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
    setLoading(true);
    const getDemandData = async () => {
      try {
        const formData = new FormData();
        formData.append("category", "health_social_service");
        const result = await getAmenitiesdemandFunction(formData);
        if (result) {
          let healthOtherServicesGeoJSON;
          if (dropdown === "health_clinic") {
            setLoading(false);
            healthOtherServicesGeoJSON = result.data["health_clinic.geojson"];
          } else {
            setLoading(false);
            healthOtherServicesGeoJSON =
              result.data["health_otherservices.geojson"];
          }

          // Now set the processed points with numeric bin_range_num
          const processedPoints = {
            ...healthOtherServicesGeoJSON,
            features: healthOtherServicesGeoJSON.features.map((feature) => {
              const binRange = feature.properties.bin_range;
              // Extract the numeric value from bin_range (e.g., < 4869 => 4869)
              const bin_range_num =
                parseInt(binRange.replace(/[^\d]/g, ""), 10) || 0;

              return {
                ...feature,
                properties: {
                  ...feature.properties,
                  bin_range_num: bin_range_num, // Store the numeric bin_range_num
                },
              };
            }),
          };
          setPoints(processedPoints);
        }

        const data = await response.json();
        setGeojsonData(data);
        const extractedFeatures = data.features || [];
        setFeatures(extractedFeatures);
      } catch (error) {
        console.error("Error fetching GeoJSON data:", error);
      }
    };

    getDemandData();
  }, [dropdown]);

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
        maxZoom: 14,
        minZoom: 10,
      }}
      onLoad={() => console.log("Map loaded successfully")}
      style={{ height: "calc(100vh - 120px)", width: "100%" }}
      mapStyle="mapbox://styles/kyotokal/cllvrk8jq00dw01r4a4v9bxji"
      mapboxAccessToken={token}
      onClick={handleMapClick}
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
              5,
              10,
              15,
              20,
              25,
              30,
              35,
              40,
              45,
              50,
              50,
            ],
            "circle-color": [
              "case",
              ["<", ["get", "bin_range_num"], 1000],
              "#FFD700", // Yellow
              ["<", ["get", "bin_range_num"], 3000],
              "#FFA500", // Orange
              ["<", ["get", "bin_range_num"], 5000],
              "#FF4500", // Orangered
              ["<", ["get", "bin_range_num"], 7000],
              "#D8BFD8", // Light Purple
              ["<", ["get", "bin_range_num"], 10000],
              "#800080", // Dark Purple
              [">=", ["get", "bin_range_num"], 10000],
              "#00008B", // Dark Blue
              "#fff", // Default color if bin_range_num is missing
            ],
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

      <Summary dropdown={dropdown} setDropdown={setDropdown} />
    </>
  );
};

export default AccessibilityMenu;
