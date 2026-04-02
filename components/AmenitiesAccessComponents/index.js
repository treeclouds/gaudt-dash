import "mapbox-gl/dist/mapbox-gl.css";
import React, { useEffect, useRef, useState, useMemo } from "react";
import Map, { Layer, Source } from "react-map-gl";
import { BASE_URL_DEV, getChoroplethDataFunction } from "../../api/saga";
import Legend from "./Legend";
import SummarySingapore from "./SummarySingapore";
import { circle as turfCircle, center as turfCenter } from "@turf/turf";

import moment from "moment";
import { debounce } from "lodash";

import { useSharedState } from "../../context/SharedStateContext";
import { OutlineBoundaryGlobal } from "../../utils/formatter";
import VaranasiOverlayMap from "../VaranasiOverlayMap";

const AccessibilityMenu = () => {
  const [outlineGeo, setOutlineGeo] = useState(null);
  const [isGeojsonReady, setIsGeojsonReady] = useState(false);
  const [miniReload, setMiniReload] = useState(false);
  const { sharedValue, cityDetail } = useSharedState();
  const [userClickMap, setUserClickMap] = useState(false);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [isOpen, setIsopen] = useState(false);
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
  const [zoom, setZoom] = useState(14);

  const [viewport, setViewport] = useState({
    longitude: -73.9654,
    latitude: 40.7829,
    zoom: 15,
  });

  // Hapus yang lama, ganti dengan state
  const [circleFeatureStart, setCircleFeatureStart] = useState(null);
  const [circleFeatureEnd, setCircleFeatureEnd] = useState(null);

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
  const [features, setFeatures] = useState([]);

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
        setIsGeojsonReady(true);
        const extractedFeatures = data.features || [];
        setFeatures(extractedFeatures);
      } catch (error) {
        console.error("Error fetching GeoJSON data:", error);
      }
    };

    const fetchDataBasedOnZoom = debounce(async () => {
      if (sharedValue === "new_york") {
        if (zoom <= 10) {
          await fetchChoroplethData("borough");
        } else if (zoom >= 11) {
          await fetchChoroplethData("nta");
        }
      } else {
        await fetchChoroplethData("no_level_required");
      }
    }, 300);

    fetchDataBasedOnZoom();

    return () => {
      fetchDataBasedOnZoom.cancel();
    };
  }, [miniReload, zoom]);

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
              [-73.95, 40.7501], // Top-left corner
              [-73.95, 40.75], // Bottom-left corner
              [-73.9499, 40.75], // Bottom-right corner
              [-73.9499, 40.7501], // Top-right corner
              [-73.95, 40.7501], // Closing the polygon by repeating the first point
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
  const [polygonStart, setPolygonStart] = useState(squareGeoJson);
  const [polygonEnd, setPolygonEnd] = useState(squareGeoJson);

  const mapRef = useRef(null);

  const isFirstRenderA = useRef(true);
  const isFirstRenderB = useRef(true);

  const [area1, setArea1] = useState(null);
  const [area2, setArea2] = useState(null);

  const [globalAreaA, setGlobalAreaA] = useState("");
  const [globalAreaB, setGlobalAreaB] = useState("");

  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (map) {
      const handleMouseMove = (e) => {
        const features = map.queryRenderedFeatures(e.point, {
          layers: ["polygon-layer"],
        });
        const hoveredFeature = features.length > 0 ? features[0] : null;
        if (hoveredFeature) {
          setPolygonCoordinates({
            type: "FeatureCollection",
            features: [
              {
                type: "Feature",
                geometry: {
                  type: hoveredFeature.geometry.type,
                  coordinates: hoveredFeature.geometry.coordinates,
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

      const handleClick = (e) => {
        const features = map.queryRenderedFeatures(e.point, {
          layers: ["polygon-layer"],
        });
        setUserClickMap(true); //user Click the map for search purpose

        if (features.length > 0) {
          const clickedFeature = features[0];
          if (clickMode === "start") {
            setGlobalAreaA(clickedFeature.properties);
            setClickMode("end");
            setPolygonStart({
              type: "FeatureCollection",
              features: [
                {
                  type: "Feature",
                  geometry: {
                    type: clickedFeature.geometry.type,
                    coordinates: clickedFeature.geometry.coordinates,
                  },
                  properties: {
                    id: 1,
                    name: "Square",
                  },
                },
              ],
            });
          } else if (clickMode === "end") {
            setGlobalAreaB(clickedFeature.properties);
            setClickMode("start");
            setPolygonEnd({
              type: "FeatureCollection",
              features: [
                {
                  type: "Feature",
                  geometry: {
                    type: clickedFeature.geometry.type,
                    coordinates: clickedFeature.geometry.coordinates,
                  },
                  properties: {
                    id: 1,
                    name: "Square",
                  },
                },
              ],
            });
          }
        }
      };

      map.on("mousemove", "polygon-layer", handleMouseMove);
      map.on("click", "polygon-layer", handleClick);

      return () => {
        map.off("mousemove", "polygon-layer", handleMouseMove);
        map.off("click", "polygon-layer", handleClick);
        setHoveredFeature(null);
      };
    }
  }, [mapRef.current, clickMode]);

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
        zoom: sharedValue === "ind-varanasi" ? 13 : 10,
      }));

      setMiniReload((prevReload) => !prevReload); // More common toggle approach
    }
  }, [sharedValue, cityDetail]);

  // Red Polygon Start
  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (!map || !polygonStart) return;

    const addLayers = () => {
      // Remove existing layers
      if (map.getLayer("clicked-polygon-layer-start")) {
        map.removeLayer("clicked-polygon-layer-start");
        map.removeLayer("clicked-polygon-outline-start");
      }
      if (map.getLayer("circle-radius-start")) {
        map.removeLayer("circle-radius-start");
      }
      if (map.getSource("geojson-data-click-start")) {
        map.removeSource("geojson-data-click-start");
      }
      if (map.getSource("circle-radius-source-start")) {
        map.removeSource("circle-radius-source-start");
      }

      // Add polygon source
      map.addSource("geojson-data-click-start", {
        type: "geojson",
        data: polygonStart,
      });

      // Add polygon outline
      map.addLayer({
        id: "clicked-polygon-outline-start",
        type: "line",
        source: "geojson-data-click-start",
        paint: {
          "line-color": "#000",
          "line-width": 2,
        },
      });

      // Add polygon fill
      map.addLayer({
        id: "clicked-polygon-layer-start",
        type: "fill",
        source: "geojson-data-click-start",
        paint: {
          "fill-color": "#F04438",
          "fill-opacity": 1,
        },
      });

      // Create circle 400m radius ONLY for ind-varanasi
      if (sharedValue === "ind-varanasi") {
        try {
          const centerPoint = turfCenter(polygonStart);
          const circle = turfCircle(centerPoint, 0.4, {
            steps: 64,
            units: "kilometers",
          });

          // Add circle source
          map.addSource("circle-radius-source-start", {
            type: "geojson",
            data: circle,
          });

          // Add circle layer (dashed line)
          map.addLayer({
            id: "circle-radius-start",
            type: "line",
            source: "circle-radius-source-start",
            paint: {
              "line-color": "#000000",
              "line-width": 2,
              "line-dasharray": [4, 4],
            },
          });
        } catch (error) {
          console.error("Error creating circle:", error);
        }
      }
    };

    if (!map.isStyleLoaded()) {
      map.once("idle", addLayers);
    } else {
      addLayers();
    }

    return () => {
      map.off("idle", addLayers);
    };
  }, [polygonStart, sharedValue]); // Tambahkan sharedValue ke dependency

  // Blue Polygon End
  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (!map || !polygonEnd) return;

    const addLayers = () => {
      // Remove existing layers
      if (map.getLayer("clicked-polygon-layer-end")) {
        map.removeLayer("clicked-polygon-layer-end");
        map.removeLayer("clicked-polygon-outline-end");
      }
      if (map.getLayer("circle-radius-end")) {
        map.removeLayer("circle-radius-end");
      }
      if (map.getSource("geojson-data-click-end")) {
        map.removeSource("geojson-data-click-end");
      }
      if (map.getSource("circle-radius-source-end")) {
        map.removeSource("circle-radius-source-end");
      }

      // Add polygon source
      map.addSource("geojson-data-click-end", {
        type: "geojson",
        data: polygonEnd,
      });

      // Add polygon outline
      map.addLayer({
        id: "clicked-polygon-outline-end",
        type: "line",
        source: "geojson-data-click-end",
        paint: {
          "line-color": "#000",
          "line-width": 2,
        },
      });

      // Add polygon fill
      map.addLayer({
        id: "clicked-polygon-layer-end",
        type: "fill",
        source: "geojson-data-click-end",
        paint: {
          "fill-color": "#625ADF",
          "fill-opacity": 1,
        },
      });

      // Create circle 400m radius ONLY for ind-varanasi
      if (sharedValue === "ind-varanasi") {
        try {
          const centerPoint = turfCenter(polygonEnd);
          const circle = turfCircle(centerPoint, 0.4, {
            steps: 64,
            units: "kilometers",
          });

          // Add circle source
          map.addSource("circle-radius-source-end", {
            type: "geojson",
            data: circle,
          });

          // Add circle layer (dashed line)
          map.addLayer({
            id: "circle-radius-end",
            type: "line",
            source: "circle-radius-source-end",
            paint: {
              "line-color": "#000000",
              "line-width": 2,
              "line-dasharray": [4, 4],
            },
          });
        } catch (error) {
          console.error("Error creating circle:", error);
        }
      }
    };

    if (!map.isStyleLoaded()) {
      map.once("idle", addLayers);
    } else {
      addLayers();
    }

    return () => {
      map.off("idle", addLayers);
    };
  }, [polygonEnd, sharedValue]); // Tambahkan sharedValue ke dependency

  const commonMapView = (
    <Map
      ref={mapRef}
      initialViewState={{
        longitude: viewport.longitude,
        latitude: viewport.latitude,
        zoom: viewport.zoom,
        maxZoom: 15,
        minZoom: 5,
      }}
      onLoad={() => {
        console.log("Map loaded successfully");
        setIsMapLoaded(true);
      }}
      // style={{ height: "calc(100vh - 196px)", width: "100%" }}
      style={{ height: "calc(100vh - 116px)", width: "100%" }}
      mapStyle="mapbox://styles/kyotokal/cllvrk8jq00dw01r4a4v9bxji"
      mapboxAccessToken={token}
      onClick={handleMapClick}
      onZoom={(e) => {
        handleZoom(e.viewState.zoom);
      }}
      interactiveLayerIds={["polygon-layer"]}
    >
      {/* Main data with average_score fill */}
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
            interactive={true}
          />
          <Layer
            id="polygon-layer"
            type="fill"
            paint={{
              "fill-color": [
                "interpolate",
                ["linear"],
                ["get", "average_score"],
                0,
                "#d0d0d0",
                10,
                "#f97066",
                20,
                "#f2a46a",
                30,
                "#f79009",
                40,
                "#fae451",
                50,
                "#f6d809",
                60,
                "#6ce9a6",
                70,
                "#12b76a",
                80,
                "#0f8a56",
              ],
              "fill-opacity": 0.5,
            }}
          />
        </Source>
      )}

      {/* hover highlight */}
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
      {isGeojsonReady && <VaranasiOverlayMap />}

      <OutlineBoundaryGlobal />
    </Map>
  );

  const fetchDataAndSetPolygon = async (url, setPolygon) => {
    try {
      const newUrl = new URL(url);
      newUrl.searchParams.delete("level");

      const response = await fetch(newUrl.toString());
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();

      setPolygon({
        type: "FeatureCollection",
        features: [
          {
            type: "Feature",
            geometry: {
              type: data.geometry.type,
              coordinates: data.geometry.coordinates,
            },
            properties: {
              id: 1,
              name: "Square",
            },
          },
        ],
      });
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    }
  };

  useEffect(() => {
    if (isFirstRenderA.current) {
      isFirstRenderA.current = false;
      return;
    }

    const encodedName = encodeURIComponent(globalAreaA?.name);

    let levelParam = "";
    if (sharedValue === "new_york") {
      levelParam = "&level=nta";
    }

    const url = `${BASE_URL_DEV}/goodcity/score?city=${
      sharedValue || "new_york"
    }&location=${encodedName}${levelParam}&f=geojson`;

    fetchDataAndSetPolygon(url, setPolygonStart);
  }, [globalAreaA, sharedValue]);

  useEffect(() => {
    if (isFirstRenderB.current) {
      isFirstRenderB.current = false;
      return;
    }

    const encodedName = encodeURIComponent(globalAreaB?.name);

    let levelParam = "";
    if (sharedValue === "new_york") {
      levelParam = "&level=nta";
    }

    const url = `${BASE_URL_DEV}/goodcity/score?city=${
      sharedValue || "new_york"
    }&location=${encodedName}${levelParam}&f=geojson`;

    fetchDataAndSetPolygon(url, setPolygonEnd);
  }, [globalAreaB, sharedValue]);

  const fetchAndSetDefault = async (name, setPolygon, setGlobalArea) => {
    try {
      const encoded = encodeURIComponent(name);
      const levelParam = sharedValue === "new_york" ? "&level=nta" : "";
      const url = `${BASE_URL_DEV}/goodcity/score?city=${sharedValue || "new_york"}&location=${encoded}${levelParam}&f=geojson`;

      const newUrl = new URL(url);
      newUrl.searchParams.delete("level");

      const response = await fetch(newUrl.toString());
      const data = await response.json();

      // Mimic setPolygonStart/End dari click behavior
      setPolygon({
        type: "FeatureCollection",
        features: [
          {
            type: "Feature",
            geometry: {
              type: data.geometry.type,
              coordinates: data.geometry.coordinates,
            },
            properties: { id: 1, name: "Square" },
          },
        ],
      });

      // Mimic setGlobalAreaA/B dari click behavior (full properties untuk SummarySingapore)
      setGlobalArea({ ...data.properties, name });
    } catch (error) {
      console.error("Error setting default area:", error);
    }
  };
  const hasSetDefault = useRef(false);

  // Reset flag ketika sharedValue berubah
  useEffect(() => {
    hasSetDefault.current = false;
  }, [sharedValue]);
  useEffect(() => {
    if (!geojsonData) return;
    if (hasSetDefault.current) return;
    hasSetDefault.current = true;
    fetchAndSetDefault("id_1770", setPolygonStart, setGlobalAreaA);
    fetchAndSetDefault("id_1424", setPolygonEnd, setGlobalAreaB);
  }, [geojsonData, sharedValue]);
  return (
    <>
      <div>
        {miniReload ? (
          <React.Fragment key="map-reload">{commonMapView}</React.Fragment>
        ) : (
          commonMapView
        )}
      </div>

      <SummarySingapore globalAreaA={globalAreaA} globalAreaB={globalAreaB} />

      <Legend />
    </>
  );
};

export default AccessibilityMenu;
