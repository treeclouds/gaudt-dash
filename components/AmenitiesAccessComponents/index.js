import "mapbox-gl/dist/mapbox-gl.css";
import React, { useEffect, useRef, useState, useMemo } from "react";
import Map, { Layer, Source } from "react-map-gl";
import {
  getChoroplethDataFunction,
  getLocationBoundaryFunction,
} from "../../api/saga";
import Legend from "./Legend";
import SummarySingapore from "./SummarySingapore";
import { circle as turfCircle, center as turfCenter } from "@turf/turf";

import moment from "moment";
import { debounce } from "lodash";

import { useSharedState } from "../../context/SharedStateContext";
import { OutlineBoundaryGlobal } from "../../utils/formatter";
import VaranasiOverlayMap from "../VaranasiOverlayMap";

// Cities without Amenities Access data yet — skip all goodcity API calls.
export const SKIP_CITIES = [
  "london",
  "manchester",
  "bali",
  "chiyoda",
  "tokyo",
  "manila",
  "hanoi",
  "tnt-pos",
];

const AccessibilityMenu = () => {
  const [outlineGeo, setOutlineGeo] = useState(null);
  const [isGeojsonReady, setIsGeojsonReady] = useState(false);
  const { sharedValue, cityDetail } = useSharedState();
  const [userClickMap, setUserClickMap] = useState(false);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [isOpen, setIsopen] = useState(false);
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
  // Kota aktif -> koordinat [lat, lng] dari /frontend/config lewat SharedStateContext.
  // Komponen ini juga dipakai tanpa FeatureGuard di proptech-analytics dan
  // sdk-analytics-nudge, jadi map baru dirender setelah koordinatnya tersedia.
  const cityCoordinates = cityDetail?.coordinates;
  const hasCityCoordinates =
    Array.isArray(cityCoordinates) && cityCoordinates.length >= 2;

  const initialZoom = sharedValue === "ind-varanasi" ? 13 : 10;
  const [zoom, setZoom] = useState(initialZoom);

  // Hapus yang lama, ganti dengan state
  const [circleFeatureStart, setCircleFeatureStart] = useState(null);
  const [circleFeatureEnd, setCircleFeatureEnd] = useState(null);

  const [clickMode, setClickMode] = useState("start");
  // initialViewState bersifat mount-only, jadi setViewport di sini tidak pernah
  // memindahkan map. Handler tinggal menutup popup.
  const handleMapClick = () => {
    setIsopen(false);
  };

  const handleZoom = (newZoom) => {
    setZoom(Math.round(newZoom));
  };

  const [geojsonData, setGeojsonData] = useState(null);
  const [features, setFeatures] = useState([]);

  useEffect(() => {
    if (SKIP_CITIES.includes(sharedValue?.toLowerCase())) return;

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
  }, [sharedValue, zoom]);

  const [hoveredFeature, setHoveredFeature] = useState(null);

  // Tanpa placeholder polygon: Area A/B baru muncul setelah dipilih user atau
  // setelah default kota ter-fetch. Sebelumnya ada kotak contoh di New York.
  const [polygonCoordinates, setPolygonCoordinates] = useState(null);
  const [polygonStart, setPolygonStart] = useState(null);
  const [polygonEnd, setPolygonEnd] = useState(null);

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

  // Recenter saat kota berganti. Guard isMapLoaded wajib: react-map-gl membuat
  // instance Mapbox secara async, jadi mapRef.current masih null pada effect
  // pertama setelah mount. Dependency sengaja memakai cityCoordinates (bukan
  // sharedValue) supaya tidak lompat dua kali saat config kota baru menyusul.
  useEffect(() => {
    if (!isMapLoaded || !hasCityCoordinates) return;

    mapRef.current?.getMap()?.jumpTo({
      center: [cityCoordinates[1], cityCoordinates[0]],
      zoom: initialZoom,
    });
  }, [cityCoordinates, isMapLoaded]);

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

  const commonMapView = hasCityCoordinates && (
    <Map
      ref={mapRef}
      initialViewState={{
        longitude: cityCoordinates[1],
        latitude: cityCoordinates[0],
        zoom: initialZoom,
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
      {geojsonData && polygonCoordinates && (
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

  const buildPolygon = (data) => ({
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

  const fetchDataAndSetPolygon = async (locationName, setPolygon) => {
    try {
      const result = await getLocationBoundaryFunction(
        sharedValue,
        locationName,
      );

      if (!result?.data?.geometry) return;

      setPolygon(buildPolygon(result.data));
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    }
  };

  useEffect(() => {
    if (isFirstRenderA.current) {
      isFirstRenderA.current = false;
      return;
    }

    if (SKIP_CITIES.includes(sharedValue?.toLowerCase())) return;

    fetchDataAndSetPolygon(globalAreaA?.name, setPolygonStart);
  }, [globalAreaA, sharedValue]);

  useEffect(() => {
    if (isFirstRenderB.current) {
      isFirstRenderB.current = false;
      return;
    }

    if (SKIP_CITIES.includes(sharedValue?.toLowerCase())) return;

    fetchDataAndSetPolygon(globalAreaB?.name, setPolygonEnd);
  }, [globalAreaB, sharedValue]);

  const fetchAndSetDefault = async (name, setPolygon, setGlobalArea) => {
    try {
      const result = await getLocationBoundaryFunction(sharedValue, name);

      if (!result?.data?.geometry) return;

      // Mimic setPolygonStart/End dari click behavior
      setPolygon(buildPolygon(result.data));

      // Mimic setGlobalAreaA/B dari click behavior (full properties untuk SummarySingapore)
      setGlobalArea({ ...result.data.properties, name });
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

    if (sharedValue === "kuala_lumpur") {
      fetchAndSetDefault("TAMAN BUNGA", setPolygonStart, setGlobalAreaA);
      fetchAndSetDefault("PULAPOL", setPolygonEnd, setGlobalAreaB);
    } else if (sharedValue === "singapore") {
      fetchAndSetDefault("VICTORIA", setPolygonStart, setGlobalAreaA);
      fetchAndSetDefault("CHINATOWN", setPolygonEnd, setGlobalAreaB);
    } else if (sharedValue === "ind-varanasi") {
      fetchAndSetDefault("id_1770", setPolygonStart, setGlobalAreaA);
      fetchAndSetDefault("id_1424", setPolygonEnd, setGlobalAreaB);
    }
  }, [geojsonData, sharedValue]);
  return (
    <>
      <div>{commonMapView}</div>

      <SummarySingapore globalAreaA={globalAreaA} globalAreaB={globalAreaB} />

      <Legend />
    </>
  );
};

export default AccessibilityMenu;
