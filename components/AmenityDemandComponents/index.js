import "mapbox-gl/dist/mapbox-gl.css";
import React, { useEffect, useRef, useState } from "react";
import Map, { Layer, Source } from "react-map-gl";
import {
  getAmenitiesdemandFunction,
  getChoroplethDataFunction,
  getOutlineVaranasiMapFunction,
} from "../../api/saga";
import Summary from "./Summary";
import { LoadingOverlay } from "./element";
import moment from "moment";
import { debounce } from "lodash";
import { useSharedState } from "../../context/SharedStateContext";
import Loading from "react-loading";

const AccessibilityMenu = () => {
  const [miniReload, setMiniReload] = useState(false);
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
  const { sharedValue, cityDetail } = useSharedState();

  const [zoom, setZoom] = useState(14);
  const [viewport, setViewport] = useState({
    longitude: -73.9654,
    latitude: 40.7829,
    zoom: 11,
  });

  const [finalDemandParameter, setFinalDemandParameter] = useState(
    new FormData()
  );

  const [geojsonData, setGeojsonData] = useState(null);
  const [outlineGeo, setOutlineGeo] = useState(null);
  const [points, setPoints] = useState(null);
  const [loading, setLoading] = useState(false);

  const initialColor = [
    { color: "#FAE300", description: "", label: 1 },
    { color: "#F5C600", description: "", label: 2 },
    { color: "#FF9219", description: "", label: 3 },
    { color: "#FF6A50", description: "", label: 4 },
    { color: "#EA4242", description: "", label: 5 },
    { color: "#D22055", description: "", label: 6 },
    { color: "#C00B68", description: "", label: 7 },
    { color: "#A51F7E", description: "", label: 8 },
    { color: "#892B8D", description: "", label: 9 },
    { color: "#223F9A", description: "", label: 10 },
    { color: "#fff", description: "Default (White)", label: 11 },
  ];

  const [colorRanges, setColorRange] = useState(initialColor);

  const mapRef = useRef(null);

  const handleZoom = (newZoom) => {
    setZoom(Math.round(newZoom));
  };

  // Fetch choropleth and outline data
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
    }, 300);

    const fetchOutline = async () => {
      try {
        const result = await getOutlineVaranasiMapFunction();
        const geoJsonUrl = result.data.url;
        const response = await fetch(geoJsonUrl);
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const geoJsonData = await response.json();
        setOutlineGeo(geoJsonData);
      } catch (error) {
        console.error("Error fetching outline GeoJSON:", error);
      }
    };

    fetchDataBasedOnZoom();
    fetchOutline();

    return () => {
      fetchDataBasedOnZoom.cancel();
    };
  }, [miniReload, zoom, sharedValue]);

  // Fetch demand data
  useEffect(() => {
    if (!finalDemandParameter) return;

    setLoading(true);

    const getDemandData = async () => {
      try {
        const result = await getAmenitiesdemandFunction(finalDemandParameter);

        if (result.name === "AxiosError") {
          console.log(result);
        } else {
          const properties = result?.data?.value?.features;

          const binRangeLookup = Object.fromEntries(
            properties.map(({ properties }) => [
              properties.label,
              properties.bin_range,
            ])
          );

          const updatedColorRanges = colorRanges.map(({ color, label }) => ({
            color,
            label,
            description: binRangeLookup[label] || "No data available",
          }));

          setColorRange(updatedColorRanges);
          setPoints(result?.data?.value);
        }
      } catch (error) {
        console.error("Error fetching GeoJSON data:", error);
      } finally {
        setLoading(false);
      }
    };

    getDemandData();
  }, [finalDemandParameter, sharedValue]);

  // Update viewport when city changes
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
      setMiniReload((prevReload) => !prevReload);
    }
  }, [sharedValue, cityDetail]);

  const commonMapView = (
    <Map
      ref={mapRef}
      initialViewState={{
        longitude: viewport.longitude,
        latitude: viewport.latitude,
        zoom: viewport.zoom,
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
      {/* Choropleth boundaries */}
      {geojsonData && (
        <Source id="geojson-data" type="geojson" data={geojsonData}>
          <Layer
            id="line-layer"
            type="line"
            paint={{
              "line-color": "#868992",
              "line-width": 1,
            }}
            interactive={true}
          />
          <Layer
            id="polygon-layer"
            type="fill"
            paint={{
              "fill-color": "transparent",
              "fill-opacity": 0,
            }}
          />
        </Source>
      )}

      {/* City outline boundary */}
      {outlineGeo && (
        <Source id="outline-boundary" type="geojson" data={outlineGeo}>
          <Layer
            id="outline-layer"
            type="line"
            paint={{
              "line-color": "#FF0000",
              "line-width": 2,
            }}
          />
        </Source>
      )}

      {/* Demand points */}
      <Source id="points" type="geojson" data={points}>
        <Layer
          id="points-layer"
          type="circle"
          paint={{
            "circle-radius": [
              "interpolate",
              ["linear"],
              ["get", "size"],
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
              "#FAE300",
              2,
              "#F5C600",
              3,
              "#FF9219",
              4,
              "#FF6A50",
              5,
              "#EA4242",
              6,
              "#D22055",
              7,
              "#C00B68",
              8,
              "#A51F7E",
              9,
              "#892B8D",
              10,
              "#223F9A",
              "#fff",
            ],
          }}
        />
      </Source>

      {/* 3D Buildings */}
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
              "#d6e9c6",
              50,
              "#faebcc",
              100,
              "#ebccd1",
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
      {loading && (
        <LoadingOverlay>
          <Loading type={"bars"} color={"#625ADF"} />
        </LoadingOverlay>
      )}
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
