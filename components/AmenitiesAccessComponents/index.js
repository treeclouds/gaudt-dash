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
  getChoroplethDataFunction,
  getChoroplethPointDataFunction,
  getPOIDetailPointNewGoodCityFunction,
  getSearchResultFunction,
} from "../../api/saga";
import Legend from "./Legend";
import Summary from "./Summary";
import SummarySingapore from "./SummarySingapore";
import {
  Wrapper,
  WrapperPoint,
  SearchpointAWrapper,
  SearchpointBWrapper,
} from "./element";
import moment from "moment";
import { debounce } from "lodash";
import PersonPinCircleIcon from "@mui/icons-material/PersonPinCircle";
import Search from "./dropDownSearch";
import { useSharedState } from "../../context/SharedStateContext";
const useSearchResults = (searchTerm, setResultData, sharedValue) => {
  useEffect(() => {
    const fetchSearchResults = async () => {
      const result = await getSearchResultFunction(searchTerm, sharedValue);
      if (result.status === 200) {
        setResultData(result.data);
      }
    };
    fetchSearchResults();
  }, [searchTerm]);
};

const extractPolygonCoordinates = (coordinates) => {
  // second alternative
  // const flattenedArrays = randomArray.map(innerArray => innerArray.flat());

  // const longestArray = flattenedArrays.reduce((longest, current) => {
  //   return current.length > longest.length ? current : longest;
  // }, []);

  // console.log("longestArray", longestArray);

  let longestArray = [];

  if (coordinates.length === 1) {
    longestArray = coordinates;
  } else {
    longestArray = coordinates.filter((polygon) => polygon[0].length > 20);
  }

  // console.log("longestArray", longestArray);
  // console.log("coordinates", coordinates);
  const flatArrayCoordinate = longestArray.flat(Infinity);
  let finalCoordinate = flatArrayCoordinate.reduce(
    (acc, value, index, array) => {
      if (index % 2 === 0) {
        acc.push([array[index], array[index + 1]]);
      }
      return acc;
    },
    []
  );

  return finalCoordinate;
};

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

  const [searchPointA, setSearchPoint] = useState([]);
  const [searchPointB, setSearchPointB] = useState([]);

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

    const fetchChoroplethPointData = async (levelType) => {
      try {
        const result = await getChoroplethPointDataFunction(
          levelType,
          sharedValue
        );
        const url = result.data.url + `?request_time=${moment().format()}`;
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setPoints(data);
      } catch (error) {
        console.error("Error fetching GeoJSON data:", error);
      }
    };

    const fetchDataBasedOnZoom = debounce(async () => {
      if (sharedValue === "singapore") {
        await fetchChoroplethData("subzone");
        await fetchChoroplethPointData("subzone");
      } else {
        if (zoom <= 10) {
          await fetchChoroplethData("borough");
          await fetchChoroplethPointData("borough");
        } else if (zoom >= 11) {
          await fetchChoroplethData("nta");
          await fetchChoroplethPointData("nta");
        }
      }
    }, 300); // Adjust the debounce delay as needed

    fetchDataBasedOnZoom();

    return () => {
      fetchDataBasedOnZoom.cancel();
    };
  }, [miniReload, zoom]);

  useSearchResults(searching, setResultDataSearch, sharedValue);
  useSearchResults(searchingAreaB, setResultDataSearchB, sharedValue);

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

  const handleMarkerClick = (data) => {
    if (clickMode === "start") {
      setArea1(data.properties);
      setGlobalAreaA(data.properties); //just for the sake of label search
    } else if (clickMode === "end") {
      setArea2(data.properties);
      setGlobalAreaB(data.properties);
    }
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
      style={{ height: "calc(100vh - 196px)", width: "100%" }}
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
              "line-color": "#088",
              "line-width": 1,
              "line-dasharray": [2, 2],
            }}
            interactive={true}
          />
          {sharedValue === "singapore" ? (
            <Layer
              id="polygon-layer"
              type="fill"
              paint={{
                "fill-color": [
                  "interpolate",
                  ["linear"],
                  ["get", "average_score"],
                  0,
                  "#f04438", // Red for score 0-1
                  10,
                  "#f97066", // Light Red for score 1-2
                  20,
                  "#f2a46a", // Orange for score 2-3
                  30,
                  "#f79009", // Yellow-Orange for score 3-4
                  40,
                  "#fae451", // Light Yellow for score 4-5
                  50,
                  "#f6d809", // Yellow for score 5-6
                  60,
                  "#6ce9a6", // Light Green for score 6-7
                  70,
                  "#12b76a", // Green for score 7-8
                  80,
                  "#12b76a", // Green for score > 8
                ],
                "fill-opacity": 0.5, // Adjust opacity as needed
              }}
            />
          ) : (
            <Layer
              id="polygon-layer"
              type="fill"
              paint={{
                "fill-color": "#f00",
                "fill-opacity": 0.1,
              }}
            />
          )}
        </Source>
      )}

      {/* hover */}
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

      {/* click start */}
      {polygonStart && (
        <Source
          id="geojson-data-click-start"
          type="geojson"
          data={polygonStart}
        >
          <Layer
            id="clicked-polygon-layer-start"
            type="fill"
            paint={{
              "fill-color": "#F04438",
              "fill-opacity": 1,
            }}
          />
        </Source>
      )}

      {/* click end */}
      {polygonEnd && (
        <Source id="geojson-data-click-end" type="geojson" data={polygonEnd}>
          <Layer
            id="clicked-polygon-layer-end"
            type="fill"
            paint={{
              "fill-color": "#625ADF",
              "fill-opacity": 1,
            }}
          />
        </Source>
      )}

      {sharedValue !== "singapore" && (
        <>
          <Source id="points" type="geojson" data={points}>
            <Layer
              id="points-layer"
              type="circle"
              paint={{
                "circle-radius": 25,
                "circle-color": [
                  "interpolate",
                  ["linear"],
                  ["get", "average_score"],
                  0,
                  "#f04438", // Red for score 0-1
                  10,
                  "#f97066", // Light Red for score 1-2
                  20,
                  "#f2a46a", // Orange for score 2-3
                  30,
                  "#f79009", // Yellow-Orange for score 3-4
                  40,
                  "#fae451", // Light Yellow for score 4-5
                  50,
                  "#f6d809", // Yellow for score 5-6
                  60,
                  "#6ce9a6", // Light Green for score 6-7
                  70,
                  "#12b76a", // Green for score 7-8
                  80,
                  "#12b76a", // Green for score > 8
                ],
              }}
            />
          </Source>

          {points?.features.map((feature, index) => (
            <Marker
              key={index}
              latitude={feature.geometry.coordinates[1]}
              longitude={feature.geometry.coordinates[0]}
            >
              <WrapperPoint
                className="marker"
                onClick={() => handleMarkerClick(feature)}
              >
                <span>{feature.properties.average_score}</span>
              </WrapperPoint>
            </Marker>
          ))}
        </>
      )}
    </Map>
  );

  const fetchDataAndSetPolygon = async (url, setPolygon) => {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();
      const polygonCoordinates = extractPolygonCoordinates(
        data.geometry.coordinates
      );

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
    } else {
      const encodedName = encodeURIComponent(
        sharedValue === "singapore"
          ? globalAreaA?.SUBZONE_N
          : globalAreaA?.ntaname
      );

      fetchDataAndSetPolygon(
        `${BASE_URL_DEV}/goodcity/score?city=${
          sharedValue || "new_york"
        }&location=${encodedName}&level=${
          sharedValue === "singapore" ? "subzone" : "nta"
        }&f=geojson`,
        setPolygonStart
      );
    }
  }, [globalAreaA]);

  useEffect(() => {
    if (isFirstRenderB.current) {
      isFirstRenderB.current = false;
    } else {
      const encodedName = encodeURIComponent(
        sharedValue === "singapore"
          ? globalAreaB?.SUBZONE_N
          : globalAreaB?.ntaname
      );
      fetchDataAndSetPolygon(
        `${BASE_URL_DEV}/goodcity/score?city=${
          sharedValue || "new_york"
        }&location=${encodedName}&level=${
          sharedValue === "singapore" ? "subzone" : "nta"
        }&f=geojson`,
        setPolygonEnd
      );
    }
  }, [globalAreaB]);

  const [userClickMap, setUserClickMap] = useState(false);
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
          globalArea={globalAreaA}
          isOpen={isOpen}
          setIsopen={setIsopen}
          setSearching={setSearching}
          setArea={setGlobalAreaA}
          setSearchPoint={setSearchPoint}
          userClickMap={userClickMap}
          setUserClickMap={setUserClickMap}
        />

        <div>
          <span>
            <div class="blue-dot"></div>
          </span>
          Area 2
        </div>
        <Search
          globalArea={globalAreaB}
          isOpen={isOpen}
          setIsopen={setIsopen}
          setSearching={setSearchingAreaB}
          setArea={setGlobalAreaB}
          setSearchPoint={setSearchPointB}
          userClickMap={userClickMap}
          setUserClickMap={setUserClickMap}
        />
      </Wrapper>
      <div>
        {miniReload ? (
          <React.Fragment key="map-reload">{commonMapView}</React.Fragment>
        ) : (
          commonMapView
        )}
      </div>

      {sharedValue === "singapore" ? (
        <SummarySingapore globalAreaA={globalAreaA} globalAreaB={globalAreaB} />
      ) : (
        <Summary globalAreaA={globalAreaA} globalAreaB={globalAreaB} />
      )}

      {/* <Legend /> */}
    </>
  );
};

export default AccessibilityMenu;
