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
  getChoroplethDataFunction,
  getChoroplethPointDataFunction,
  getSearchResultFunction,
} from "../../api/saga";
import Legend from "./Legend";
import Summary from "./Summary";
import { Wrapper, WrapperPoint } from "./element";

import Search from "./dropDownSearch";
const useSearchResults = (searchTerm, setResultData) => {
  useEffect(() => {
    const fetchSearchResults = async () => {
      const result = await getSearchResultFunction(searchTerm);
      if (result.status === 200) {
        setResultData(result.data);
      }
    };
    fetchSearchResults();
  }, [searchTerm]);
};

const AccessibilityMenu = () => {
  const [searching, setSearching] = useState("");
  const [searchingAreaB, setSearchingAreaB] = useState("");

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
  const [points, setPoints] = useState(null);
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

    // MASIH 403 dari API.. check lagi nanti

    // const ChoroplethDataPoint = async function () {
    //   try {
    //     const result = await getChoroplethPointDataFunction();
    //     const response = await fetch(result.data.url);
    //     console.log("aaa", response);
    //     if (!response.ok) {
    //       throw new Error("Network response was not ok");
    //     }
    //     const data = await response.json();
    //     setPoints(data);

    //     console.log("point", data);
    //   } catch (error) {
    //     console.error("Error fetching GeoJSON data:", error);
    //   }
    // };

    // ChoroplethDataPoint();
    ChoroplethData();
  }, []);

  useSearchResults(searching, setResultDataSearch);
  useSearchResults(searchingAreaB, setResultDataSearchB);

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

  const dataPoint = {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: {
          score: 9.2,
        },
        geometry: {
          type: "Point",
          coordinates: [-73.9857, 40.7484], // Near Empire State Building
        },
      },
      {
        type: "Feature",
        properties: {
          score: 6.2,
        },
        geometry: {
          type: "Point",
          coordinates: [-73.9851, 40.7589], // Near Times Square
        },
      },
      {
        type: "Feature",
        properties: {
          score: 3.1,
        },
        geometry: {
          type: "Point",
          coordinates: [-73.9742, 40.7831], // Near Central Park
        },
      },
      {
        type: "Feature",
        properties: {
          score: 7.5,
        },
        geometry: {
          type: "Point",
          coordinates: [-73.968, 40.7616], // Near Rockefeller Center
        },
      },
      {
        type: "Feature",
        properties: {
          score: 5.8,
        },
        geometry: {
          type: "Point",
          coordinates: [-73.9819, 40.7587], // Near Bryant Park
        },
      },
      {
        type: "Feature",
        properties: {
          score: 4.5,
        },
        geometry: {
          type: "Point",
          coordinates: [-73.9903, 40.758], // Near Hudson Yards
        },
      },
      {
        type: "Feature",
        properties: {
          score: 8.0,
        },
        geometry: {
          type: "Point",
          coordinates: [-73.9841, 40.7693], // Near Carnegie Hall
        },
      },
      // Add more features here...
    ],
  };

  const handleMarkerClick = (score) => {
    alert(`Score: ${score}`);
  };

  useEffect(() => {
    const map = mapRef.current?.getMap();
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
              "line-dasharray": [2, 2],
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

      <Source id="points" type="geojson" data={dataPoint}>
        <Layer
          id="points-layer"
          type="circle"
          paint={{
            "circle-radius": 25,
            "circle-color": [
              "interpolate",
              ["linear"],
              ["get", "score"],
              0,
              "#DC143C", // Crimson Red for score 0-2
              2,
              "#FFC0CB", // Pink for score 2-4
              4,
              "#FFA500", // Orange for score 4-6
              6,
              "#90EE90", // Light Green for score 6-8
              8,
              "#008000", // Green for score > 8
            ],
          }}
        />
      </Source>

      {dataPoint?.features.map((feature, index) => (
        <Marker
          key={index}
          latitude={feature.geometry.coordinates[1]}
          longitude={feature.geometry.coordinates[0]}
        >
          <WrapperPoint
            className="marker"
            onClick={() => handleMarkerClick(feature.properties.score)}
          >
            <span>{feature.properties.score}</span>
          </WrapperPoint>
        </Marker>
      ))}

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
        <div>
          <span>
            <div class="red-dot"></div>
          </span>
          Area 1
        </div>
        <Search
          locationClicked={poiData?.metadata?.placename?.text}
          setSearching={setSearching}
          isOpen={isOpen}
          setIsopen={setIsopen}
          setViewport={setViewport}
          viewport={viewport}
        />

        <div>
          <span>
            <div class="blue-dot"></div>
          </span>
          Area 2
        </div>
        <Search
          locationClicked={poiData?.metadata?.placename?.text}
          setSearching={setSearchingAreaB}
          isOpen={isOpen}
          setIsopen={setIsopen}
          setViewport={setViewport}
          viewport={viewport}
        />
      </Wrapper>
      <div>
        <React.Fragment key="map-reload">{commonMapView}</React.Fragment>
      </div>

      <Summary
        searching={searching}
        resultDataSearchB={resultDataSearchB}
        resultDataSearch={resultDataSearch}
        viewport={viewport}
      />

      <Legend />
    </>
  );
};

export default AccessibilityMenu;
