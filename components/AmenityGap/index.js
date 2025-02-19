import { debounce } from "lodash";
import "mapbox-gl/dist/mapbox-gl.css";
import React, { useEffect, useRef, useState } from "react";
import Loading from "react-loading";
import Map, { Layer, Source } from "react-map-gl";
import { getAmenitiesGapFunction } from "../../api/saga";
import { useSharedState } from "../../context/SharedStateContext";
import Summary from "./Summary";
import { LoadingOverlay } from "./element";

const AccessibilityMenu = () => {
  const [miniReload, setMiniReload] = useState(false);
  const token =
    "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ";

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

  useEffect(() => {
    // const fetchChoroplethData = async (levelType) => {
    //   try {
    //     const result = await getChoroplethDataFunction(levelType, sharedValue);
    //     const url = result.data.url + `?request_time=${moment().format()}`;
    //     const response = await fetch(url);
    //     if (!response.ok) {
    //       throw new Error("Network response was not ok");
    //     }
    //     const data = await response.json();
    //     setGeojsonData(data);
    //     const extractedFeatures = data.features || [];
    //     setFeatures(extractedFeatures);
    //   } catch (error) {
    //     console.error("Error fetching GeoJSON data:", error);
    //   }
    // };

    const fetchChoroplethData = async (levelType) => {
      try {
        const response = await fetch("/planning_area_population.geojson");
        if (!response.ok) {
          throw new Error("Failed to load GeoJSON file");
        }
        const data = await response.json();

        console.log(data);
        setGeojsonData(data);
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
    if (sharedValue !== "singapore") return;

    setLoading(true);

    const getDemandGap = async () => {
      try {
        const result = await getAmenitiesGapFunction(finalDemandParameter);

        if (result.name === "AxiosError") {
          console.log(result);
        } else {
          console.log("gap ", result.data);
          setPoints(result?.data?.value);
        }
      } catch (error) {
        console.error("Error fetching GeoJSON data:", error);
      } finally {
        setLoading(false); // Ensures loading state resets on success or failure
      }
    };

    getDemandGap();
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
        maxZoom: 14,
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
              "fill-color": [
                "step",
                ["get", "65_plus_percent"], // Get the `65_plus_percent` property
                "#fee5d9", // Default color (light pink)
                10,
                "#fcae91", // If >= 10, use light red
                20,
                "#fb6a4a", // If >= 20, use red
                30,
                "#de2d26", // If >= 30, use darker red
                40,
                "#a50f15", // If >= 40, use dark maroon
              ],
              "fill-opacity": 0.6, // Adjust transparency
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
              1, // size 1 → radius 1
              3,
              3, // size 3 → radius 3
              5,
              5, // size 5 → radius 5
              10,
              10,
              15,
              15, // size 10 → radius 10
              20,
              20, // size 20 → radius 20
              25,
              25,
              30,
              30, // size 30 → radius 30
              40,
              40, // size 40 → radius 40
              50,
              50, // size 50 → radius 50
            ],
            "circle-color": [
              "match",
              ["get", "label"],
              1,
              "#FFD700", // Yellow
              2,
              "#FFA500", // Orange
              3,
              "#FF4500", // Orangered
              4,
              "#D8BFD8", // Light Purple
              5,
              "#800080", // Dark Purple
              6,
              "#00008B", // Dark Blue
              7,
              "#008000", // Green
              8,
              "#00CED1", // Dark Turquoise
              9,
              "#DC143C", // Crimson
              10,
              "#4682B4", // Steel Blue
              "#fff", // Default color if label is missing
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

      <Summary setFinalDemandParameter={setFinalDemandParameter} />
    </>
  );
};

export default AccessibilityMenu;
