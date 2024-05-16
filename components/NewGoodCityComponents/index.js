import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import ListItemText from "@mui/material/ListItemText";
import MenuItem from "@mui/material/MenuItem";
import Slider from "@mui/material/Slider";
import "mapbox-gl/dist/mapbox-gl.css";
import Image from "next/image";
import React, { useEffect, useState, useCallback, useRef } from "react";
import Map, {
  Layer,
  Marker,
  Source,
  FullscreenControl,
  NavigationControl,
  Popup,
} from "react-map-gl";
import {
  getIsochroneJsonFunction,
  getNearByPointIconBuildingFunction,
  getPOIFunction,
  getChoroplethDataFunction,
  getSearchResultFunction,
} from "../../api/saga";
import Filter from "../filter/components/layer";
import { CustomTimeWrapper, StyledSelect, Wrapper } from "./element";
import Legend from "./Legend";
import Summary from "./Summary";

import EmptyComponent from "./EmptyContent";
import Search from "./dropDownSearch";
import {
  GoogleMap,
  LoadScript,
  Marker as MarkerGoogle,
  Polygon,
} from "@react-google-maps/api";

const AccessibilityMenu = () => {
  const intialData = [
    { label: "Driving", value: "driving" },
    { label: "Driving-Traffic", value: "driving-traffic" },
    { label: "Walking", value: "walking" },
    { label: "Cycling", value: "cycling" },
  ];

  const [searching, setSearching] = useState("");
  const [resultDataSearch, setResultDataSearch] = useState(null);
  const [poiData, setPoiData] = useState(null);
  const [miniReload, setMiniReload] = useState(false);
  const [isOpen, setIsopen] = useState(false);
  const token =
    "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ";

  const [zoom, setZoom] = useState(14);

  const [viewport, setViewport] = useState({
    longitude: -73.9654,
    latitude: 40.7829,
    zoom: 14,
  });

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
  const [features, setFeatures] = useState([]);
  useEffect(() => {
    const ChoroplethData = async function () {
      try {
        const result = await getChoroplethDataFunction();
        const response = await fetch(result.data.url);
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setGeojsonData(data);
        const extractedFeatures = data.features || [];
        setFeatures(extractedFeatures);
        console.log("ChoroplethData", data);
      } catch (error) {
        console.error("Error fetching GeoJSON data:", error);
      }
    };
    ChoroplethData();
  }, []);

  useEffect(() => {
    const ResultSearch = async function () {
      const result = await getSearchResultFunction(searching);
      if (result.status === 200) {
        setResultDataSearch(result.data);
      }
    };
    ResultSearch();
  }, [searching]);

  function calculatePolygonCentroid(coordinates) {
    if (!coordinates || !Array.isArray(coordinates)) {
      return null;
    }

    let sumX = 0;
    let sumY = 0;
    let numVertices = 0;

    // Function to recursively collect vertices from nested arrays
    function collectVertices(coords) {
      coords.forEach((coord) => {
        if (Array.isArray(coord)) {
          collectVertices(coord); // Recursively process nested arrays
        } else if (typeof coord === "number" && !isNaN(coord)) {
          if (numVertices % 2 === 0) {
            sumX += coord; // Accumulate X-coordinate
          } else {
            sumY += coord; // Accumulate Y-coordinate
          }
          numVertices++;
        }
      });
    }

    // Collect vertices from nested coordinates
    collectVertices(coordinates);

    // Check if valid vertices were collected
    if (numVertices < 2 || numVertices % 2 !== 0) {
      return null; // Invalid vertex count
    }

    // Calculate centroid coordinates
    const centroidX = sumX / (numVertices / 2); // Average of X-coordinates
    const centroidY = sumY / (numVertices / 2); // Average of Y-coordinates

    return [centroidX, centroidY]; // Return centroid coordinates as [longitude, latitude]
  }

  const colors = ["blue", "green", "red", "orange", "purple"];

  // Helper function to get color based on feature index
  function getColorByIndex(index) {
    const colorIndex = index % colors.length;
    return colors[colorIndex];
  }

  const [hoveredFeature, setHoveredFeature] = useState(null);

  const squareGeoJson = {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [-73.95, 40.75], // Top-left corner
              [-73.95, 40.74], // Bottom-left corner
              [-73.94, 40.74], // Bottom-right corner
              [-73.94, 40.75], // Top-right corner
              [-73.95, 40.75], // Closing the polygon by repeating the first point
            ],
          ],
        },
        properties: {
          id: 1,
          name: "Square",
        },
      },
    ],
  };
  const [polygonCoordinates, setPolygonCoordinates] = useState(squareGeoJson);
  const mapRef = useRef(null);

  // Set up hover effect for polygons
  const handleMouseEnter = (e) => {
    const feature = e.features[0];
    setHoveredFeature(feature);
  };

  const handleMouseLeave = () => {
    setHoveredFeature(null);
  };

  useEffect(() => {
    const map = mapRef.current?.getMap(); // Use optional chaining to safely access getMap()
    if (map) {
      const handleMouseMove = (e) => {
        const features = map.queryRenderedFeatures(e.point, {
          layers: ["polygon-layer"],
        });
        const hoveredFeature = features.length > 0 ? features[0] : null;
        if (hoveredFeature) {
          const polygonCoordinates = hoveredFeature.geometry.coordinates[0];
          setPolygonCoordinates({
            type: "FeatureCollection",
            features: [
              {
                type: "Feature",
                geometry: {
                  type: "Polygon",
                  coordinates: [polygonCoordinates],
                },
                properties: {
                  id: 1,
                  name: "Square",
                },
              },
            ],
          });
          setHoveredFeature({
            feature: hoveredFeature,
          });
        } else {
          setHoveredFeature(null);
        }
      };

      map.on("mousemove", "polygon-layer", handleMouseMove);

      return () => {
        map.off("mousemove", "polygon-layer", handleMouseMove);
        setHoveredFeature(null);
      };
    }
  }, [mapRef.current]);
  const commonMapView = (
    <Map
      ref={mapRef}
      initialViewState={{
        longitude: viewport.longitude,
        latitude: viewport.latitude,
        zoom: viewport.zoom,
      }}
      onLoad={() => console.log("Map loaded successfully")}
      style={{ height: "calc(100vh - 196px)", width: "100%" }}
      mapStyle="mapbox://styles/kyotokal/cllvrk8jq00dw01r4a4v9bxji"
      mapboxAccessToken={token}
      onClick={handleMapClick}
      onZoom={(e) => {
        handleZoom(e.viewState.zoom);
      }}
      interactiveLayerIds={["circle-layer"]}
    >
      <NavigationControl
        position="bottom-left"
        style={{
          position: "fixed",
          bottom: 60 - -70,
          left: "1vw",

          borderRadius: " 0px 0px 5px 5px",
        }}
      />
      <FullscreenControl
        position="bottom-left"
        style={{
          position: "fixed",
          bottom: 147.4 - -70,

          left: "1vw",
          borderBottom: 0,
          borderRadius: "5px 5px 0 0",
        }}
      />
      <div style={{ position: "fixed", bottom: 90, left: 40, zIndex: 999 }}>
        Zoom Level: {Math.round(zoom)}
      </div>
      <Marker latitude={viewport.latitude} longitude={viewport.longitude}>
        <div style={{ color: "blue", fontSize: "24px" }}>
          <Image src="/icons/anchor.svg" alt="Icon" width={30} height={30} />
        </div>
      </Marker>

      {geojsonData && (
        <Source id="geojson-data" type="geojson" data={geojsonData}>
          <Layer
            id="line-layer"
            type="line"
            paint={{
              "line-color": "#088",
              "line-width": 1,
            }}
          />
          <Layer
            id="polygon-layer"
            type="fill"
            paint={{
              "fill-color": "#f00",
              "fill-opacity": 0.1,
            }}
          />
        </Source>
      )}

      {/* efek hover */}
      {geojsonData && (
        <Source id="geojson-data2" type="geojson" data={polygonCoordinates}>
          <Layer
            id="polygon2-layer"
            type="fill"
            paint={{
              "fill-color": "#f00",
              "fill-opacity": 0.3,
            }}
          />
        </Source>
      )}
      {/* efek dot warna warni */}
      {features &&
        features.map((feature, index) => {
          const { type, coordinates } = feature.geometry || {};
          if (
            type === "MultiPolygon" &&
            Array.isArray(coordinates) &&
            coordinates.length > 0
          ) {
            const polygonCoordinates = coordinates[0];
            const centroid = calculatePolygonCentroid(polygonCoordinates);
            if (centroid) {
              const color = getColorByIndex(index);
              return (
                <Marker
                  key={index}
                  latitude={centroid[1]}
                  longitude={centroid[0]}
                  offsetLeft={-12}
                  offsetTop={-24}
                >
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      backgroundColor: color,
                      opacity: 0.8,
                    }}
                  />
                </Marker>
              );
            }
          }
          return null;
        })}

      {hoveredFeature && hoveredFeature?.feature?.properties && (
        <div
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            background: "rgba(255, 255, 255, 0.8)",
            padding: "10px",
            borderRadius: "4px",
          }}
        >
          <h4>Hovered Feature Properties</h4>
          <pre>
            {JSON.stringify(hoveredFeature?.feature?.properties, null, 2)}
          </pre>
        </div>
      )}
    </Map>
  );

  return (
    <>
      <Wrapper>
        <div>Filters</div>
        <Search
          locationClicked={poiData?.metadata?.placename?.text}
          setSearching={setSearching}
          isOpen={isOpen}
          setIsopen={setIsopen}
          setViewport={setViewport}
          viewport={viewport}
          setMiniReload={setMiniReload}
        />
      </Wrapper>
      <div>
        <React.Fragment key="map-reload">{commonMapView}</React.Fragment>
      </div>

      <Summary
        searching={searching}
        resultDataSearch={resultDataSearch}
        viewport={viewport}
      />

      <Legend />
    </>
  );
};

export default AccessibilityMenu;
