import "mapbox-gl/dist/mapbox-gl.css";
import Image from "next/image";
import React, { useEffect, useState, useMemo, useRef } from "react";
import Map, {
  Layer,
  Marker,
  Source,
  FullscreenControl,
  NavigationControl,
} from "react-map-gl";
import {
  getReverseGeocodingFunction,
  getPOICategorySimulationFunction,
  getChoroplethDataFunction,
  BASE_URL_DEV,
  getSearchResultFunction,
} from "../../api/saga";
import { CustomMarker } from "./element";
import Summary from "./Summary";
import { useSharedState } from "../../context/SharedStateContext";
import moment from "moment";
import { circle as turfCircle, center as turfCenter } from "@turf/turf";
import { OutlineBoundaryGlobal } from "../../utils/formatter";

const AccessibilityMenu = () => {
  const mapRef = useRef(null);
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
  const { sharedValue, cityDetail } = useSharedState();
  const [globalAreaA, setGlobalAreaA] = useState("");

  const isFirstRenderA = useRef(true);

  // Map & GeoJSON State
  const [geojsonData, setGeojsonData] = useState(null);
  const [viewport, setViewport] = useState({
    longitude: -73.9654,
    latitude: 40.7829,
    zoom: 13,
  });

  // Polygon State
  const squareGeoJson = useMemo(
    () => ({
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          geometry: {
            type: "Polygon",
            coordinates: [
              [
                [-73.95, 40.7501],
                [-73.95, 40.75],
                [-73.9499, 40.75],
                [-73.9499, 40.7501],
                [-73.95, 40.7501],
              ],
            ],
          },
          properties: { id: 1, name: "Square" },
        },
      ],
    }),
    [],
  );

  const [polygonStart, setPolygonStart] = useState(squareGeoJson);
  const [polygonCoordinates, setPolygonCoordinates] = useState(squareGeoJson);

  // POI & Category State
  const initialCategories = [
    "healthcare",
    "safety",
    "toilet",
    "tourism",
    "religious",
  ];
  const [displayCategory, setDisplayCategory] = useState(initialCategories);
  const [deletedCategory, setDeletedCategory] = useState([]);
  const [categoryCountryList, setCategoryCountryList] = useState([]);
  const [summaryPOI, setSummaryPOI] = useState([]);
  const [loadingsummaryPOI, setLoadingsummaryPOI] = useState(true);

  // Other State
  const [streetName, setStreetName] = useState("");
  const [miniReload, setMiniReload] = useState(false);

  // Map Click Handler
  const handleMapClick = (event) => {
    const { lat: clickedLatitude, lng: clickedLongitude } = event.lngLat;
    setViewport({
      ...viewport,
      longitude: clickedLongitude,
      latitude: clickedLatitude,
    });
  };

  // Polygon Drawing Effect (for ind-varanasi with circle)
  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (!map || !polygonStart) return;

    const addLayers = () => {
      // Cleanup existing layers
      [
        "clicked-polygon-layer-start",
        "clicked-polygon-outline-start",
        "circle-radius-start",
      ].forEach((layerId) => {
        if (map.getLayer(layerId)) map.removeLayer(layerId);
      });
      ["geojson-data-click-start", "circle-radius-source-start"].forEach(
        (sourceId) => {
          if (map.getSource(sourceId)) map.removeSource(sourceId);
        },
      );

      // Add polygon
      map.addSource("geojson-data-click-start", {
        type: "geojson",
        data: polygonStart,
      });

      map.addLayer({
        id: "clicked-polygon-outline-start",
        type: "line",
        source: "geojson-data-click-start",
        paint: { "line-color": "#000", "line-width": 2 },
      });

      map.addLayer({
        id: "clicked-polygon-layer-start",
        type: "fill",
        source: "geojson-data-click-start",
        paint: { "fill-color": "#F04438", "fill-opacity": 1 },
      });

      // Add circle for ind-varanasi only
      if (sharedValue === "ind-varanasi") {
        try {
          const centerPoint = turfCenter(polygonStart);
          const circle = turfCircle(centerPoint, 0.4, {
            steps: 64,
            units: "kilometers",
          });

          map.addSource("circle-radius-source-start", {
            type: "geojson",
            data: circle,
          });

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

    // ← INI YANG BELUM ADA di component ini!
    if (!map.isStyleLoaded()) {
      map.once("idle", addLayers);
    } else {
      addLayers();
    }

    return () => {
      map.off("idle", addLayers);
    };
  }, [polygonStart, sharedValue]);

  // Polygon Interaction Effect
  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (!map) return;

    const handleMouseMove = (e) => {
      const features = map.queryRenderedFeatures(e.point, {
        layers: ["polygon-layer"],
      });
      const hoveredFeature = features[0];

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
              properties: { id: 1, name: "Square" },
            },
          ],
        });
      }
    };

    const handleClick = (e) => {
      const features = map.queryRenderedFeatures(e.point, {
        layers: ["polygon-layer"],
      });
      const clickedFeature = features[0];

      if (clickedFeature) {
        setGlobalAreaA(clickedFeature.properties);

        setPolygonStart({
          type: "FeatureCollection",
          features: [
            {
              type: "Feature",
              geometry: {
                type: clickedFeature.geometry.type,
                coordinates: clickedFeature.geometry.coordinates,
              },
              properties: { id: 1, name: "Square" },
            },
          ],
        });
      }
    };

    map.on("mousemove", "polygon-layer", handleMouseMove);
    map.on("click", "polygon-layer", handleClick);

    return () => {
      map.off("mousemove", "polygon-layer", handleMouseMove);
      map.off("click", "polygon-layer", handleClick);
    };
  }, [mapRef.current]);

  // Data Fetching Effect
  useEffect(() => {
    const fetchAllData = async () => {
      const coordinatePoint = `${viewport.latitude}, ${viewport.longitude}`;

      // Street Name
      const reverseData = await getReverseGeocodingFunction({
        token:
          "pk.eyJ1Ijoic2VhcmNoLW1hY2hpbmUtdXNlci0xIiwiYSI6ImNrNnJ6bDdzdzA5cnAza3F4aTVwcWxqdWEifQ.RFF7CVFKrUsZVrJsFzhRvQ",
        location: `${viewport.longitude},${viewport.latitude}`,
      });
      if (reverseData.status === 200) {
        setStreetName(reverseData.data.features[0].place_name);
      }

      // Choropleth Data
      const choroplethResult = await getChoroplethDataFunction(
        "no_level_required",
        sharedValue,
      );
      const url =
        choroplethResult?.data?.url + `?request_time=${moment().format()}`;
      const response = await fetch(url);
      const data = await response.json();
      setGeojsonData(data);

      // Category List
      const categoryResult =
        await getPOICategorySimulationFunction(sharedValue);
      if (categoryResult.status === 200) {
        setCategoryCountryList(categoryResult.data);
      }
    };

    fetchAllData();

    return () => {
      setCategoryCountryList([]);
      setDeletedCategory([]);
    };
  }, [viewport, sharedValue]);

  // Update Display Category
  useEffect(() => {
    const filteredCategories = initialCategories.filter(
      (category) => !deletedCategory.includes(category),
    );
    setDisplayCategory(filteredCategories);
  }, [deletedCategory]);

  // Update Viewport on City Change
  useEffect(() => {
    if (cityDetail?.coordinates?.length >= 2) {
      setViewport((prev) => ({
        ...prev,
        latitude: cityDetail.coordinates[0],
        longitude: cityDetail.coordinates[1],
      }));
      setMiniReload((prev) => !prev);
    }
  }, [sharedValue, cityDetail]);

  // Map Component
  const mapComponent = (
    <Map
      ref={mapRef}
      initialViewState={{
        longitude: viewport.longitude,
        latitude: viewport.latitude,
        zoom: viewport.zoom,
      }}
      style={{ height: "calc(100vh - 116px)", width: "100%" }}
      mapStyle="mapbox://styles/kyotokal/cllvrk8jq00dw01r4a4v9bxji"
      mapboxAccessToken={token}
      onClick={handleMapClick}
      interactiveLayerIds={["polygon-layer"]}
    >
      <NavigationControl
        position="bottom-left"
        style={{
          position: "fixed",
          bottom: 130,
          left: "1vw",
          borderRadius: "0px 0px 5px 5px",
        }}
      />
      <FullscreenControl
        position="bottom-left"
        style={{
          position: "fixed",
          bottom: 217.4,
          left: "1vw",
          borderBottom: 0,
          borderRadius: "5px 5px 0 0",
        }}
      />

      {/* Choropleth Layers */}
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

      {/* Hover Highlight */}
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

      {/* POI Markers */}
      {summaryPOI?.poi
        ?.filter((val) => displayCategory.includes(val.category))
        ?.map((item, dataIndex) =>
          item.coordinates.map((coordinates, coordIndex) => (
            <Marker
              key={`${dataIndex}-${coordIndex}`}
              latitude={coordinates.lat || coordinates.latitude}
              longitude={coordinates.lng || coordinates.longitude}
            >
              <CustomMarker>
                <div className="marker-container">
                  <Image
                    src={`/icons_maki/${item.icon}.svg`}
                    alt="Icon"
                    width={15}
                    height={15}
                  />
                </div>
              </CustomMarker>
            </Marker>
          )),
        )}

      <OutlineBoundaryGlobal />
    </Map>
  );

  useEffect(() => {
    setLoadingsummaryPOI(false);

    if (isFirstRenderA.current) {
      isFirstRenderA.current = false;
      return;
    }

    const run = async () => {
      setLoadingsummaryPOI(true);

      const encodedName = encodeURIComponent(globalAreaA?.name);
      const result = await getSearchResultFunction(encodedName, sharedValue);
      if (result.status !== 200) return;
      setLoadingsummaryPOI(false);
      setSummaryPOI(result.data);
    };

    run();
  }, [globalAreaA]);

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
      isFirstRenderA.current = false;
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
  }, [geojsonData, sharedValue]);

  return (
    <>
      <div>
        {miniReload ? (
          <React.Fragment key="map-reload">{mapComponent}</React.Fragment>
        ) : (
          mapComponent
        )}
      </div>

      <Summary
        categoryCountryList={categoryCountryList}
        streetName={streetName}
        summaryPOI={summaryPOI}
        viewport={viewport}
        loadingsummaryPOI={loadingsummaryPOI}
        setDeletedCategory={setDeletedCategory}
        deletedCategory={deletedCategory}
      />
    </>
  );
};

export default AccessibilityMenu;
