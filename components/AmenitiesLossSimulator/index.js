import "mapbox-gl/dist/mapbox-gl.css";
import Image from "next/image";
import React, { useEffect, useState, useMemo } from "react";
import Map, {
  Layer,
  Marker,
  Source,
  FullscreenControl,
  NavigationControl,
} from "react-map-gl";
import { circle as turfCircle } from "@turf/turf";
import {
  getNewVersion3SimulationAccesibilityScoreFunction,
  getPOIFunction,
  getReverseGeocodingFunction,
  getPOICategorySimulationFunction,
} from "../../api/saga";
import { CustomMarker } from "./element";
import Summary from "./Summary";
import { useSharedState } from "../../context/SharedStateContext";

const AccessibilityMenu = () => {
  const [totalNewScore, setTotalNewScore] = useState(0);
  const generateTotalScoreProps = {
    totalNewScore,
    setTotalNewScore,
  };
  const initialCategories = [
    "healthcare",
    "community",
    "food",
    "greenspace",
    "safety",
    "transport",
    "retail",
    "sports",
    "childcare",
  ];
  const [displayCategory, setDisplayCategory] = useState(initialCategories);
  const [deletedCategory, setDeletedCategory] = useState(initialCategories);
  const [categoryCountryList, setCategoryCountryList] = useState([]);
  const [poiData, setPoiData] = useState(null);
  const [streetName, setStreetName] = useState("");
  const [miniReload, setMiniReload] = useState(false);
  const [isOpen, setIsopen] = useState(false);
  const [summaryPOI, setSummaryPOI] = useState([]);
  const [loadingsummaryPOI, setLoadingsummaryPOI] = useState(true);
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
  const tokenMapBox =
    "pk.eyJ1Ijoic2VhcmNoLW1hY2hpbmUtdXNlci0xIiwiYSI6ImNrNnJ6bDdzdzA5cnAza3F4aTVwcWxqdWEifQ.RFF7CVFKrUsZVrJsFzhRvQ";
  const [zoom, setZoom] = useState(14);
  const { sharedValue, cityDetail } = useSharedState();

  const [viewport, setViewport] = useState(() => {
    if (cityDetail?.coordinates?.length >= 2) {
      return {
        latitude: cityDetail.coordinates[0],
        longitude: cityDetail.coordinates[1],
        zoom: 14,
      };
    }
    return null; // don't fire requests until we have real coords
  });
  const markerCoordinates = viewport
    ? [viewport.longitude, viewport.latitude]
    : [0, 0];
  const circleRadius = sharedValue === "singapore" ? 0.4 : 0.8; // in kilometers if singapore is 400m else 800m
  const circleFeature = useMemo(() => {
    if (!viewport) return null; // ← guard against missing viewport
    return turfCircle(markerCoordinates, circleRadius, {
      steps: 64,
      units: "kilometers",
    });
  }, [markerCoordinates]);

  const handleMapClick = (event) => {
    if (!viewport) return;
    const clickedLatitude = event.lngLat.lat;
    const clickedLongitude = event.lngLat.lng;
    setIsopen(false);
    setViewport({
      ...viewport,
      longitude: clickedLongitude,
      latitude: clickedLatitude,
    });
  };

  useEffect(() => {
    if (!viewport) return;
    setTotalNewScore(0);

    const POISummaryList = async function () {
      let coordinatePoint = `${viewport.latitude}, ${viewport.longitude}`;
      setLoadingsummaryPOI(true);
      let result = await getNewVersion3SimulationAccesibilityScoreFunction(
        coordinatePoint,
        sharedValue,
      );

      if (result.status === 200) {
        setSummaryPOI(result.data);
        setLoadingsummaryPOI(false);
      }
      return result;
    };

    const POIGeneralInfo = async function () {
      let payload2 = {
        limit: 50,
        radius: 400,
        location: `${viewport.longitude},${viewport.latitude}`,
      };

      const result = await getPOIFunction(payload2, token);

      if (result.status === 200) {
        setPoiData(result.data);
      }
    };

    const streetNameInfo = async function () {
      let payload3 = {
        token: tokenMapBox,
        location: `${viewport.longitude},${viewport.latitude}`,
      };
      const reverseData = await getReverseGeocodingFunction(payload3);
      if (reverseData.status === 200) {
        setStreetName(reverseData.data.features[0].place_name);
      }
    };

    const getCategoryListCountry = async function () {
      const result = await getPOICategorySimulationFunction(sharedValue);
      if (result.status === 200) {
        setCategoryCountryList(result.data);
      }
    };

    streetNameInfo();
    POISummaryList();
    getCategoryListCountry();
    POIGeneralInfo(); //for displaying location name when clicked
    return () => {
      setPoiData(null);
      setCategoryCountryList([]);
      setDeletedCategory(initialCategories);
      setTotalNewScore(0);
    };
  }, [viewport, sharedValue]); // eslint-disable-line
  const filteredDisplayCategory = initialCategories.filter((category) =>
    deletedCategory.includes(category),
  );
  useEffect(() => {
    const initialCategories = [
      "healthcare",
      "community",
      "food",
      "greenspace",
      "safety",
      "transport",
      "retail",
      "sports",
      "childcare",
    ];
    setDisplayCategory(initialCategories);
    setDisplayCategory(filteredDisplayCategory);
  }, [deletedCategory]);

  const handleZoom = (newZoom) => {
    setZoom(Math.round(newZoom));
  };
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

  const commonMapView = () => (
    <Map
      initialViewState={{
        longitude: viewport.longitude,
        latitude: viewport.latitude,
        zoom: viewport.zoom,
      }}
      style={{ height: "calc(100vh - 116px)", width: "100%" }}
      // style={{ height: "calc(100vh - 186px)", width: "100%" }} //ini pas filternya di hidupin.. nambah 80px
      mapStyle="mapbox://styles/kyotokal/cljp4z80500re01p51k963rcl"
      mapboxAccessToken={token}
      onClick={handleMapClick}
      onZoom={(e) => {
        handleZoom(e.viewState.zoom);
      }}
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

      <Marker latitude={viewport.latitude} longitude={viewport.longitude}>
        <CustomMarker>
          <div className="marker-container">
            <div style={{ color: "blue", fontSize: "24px" }}>
              <Image
                src="/icons/anchor.svg"
                alt="Icon"
                width={30}
                height={30}
              />
            </div>
          </div>
        </CustomMarker>
      </Marker>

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
                  <div style={{ color: "blue", fontSize: "24px" }}>
                    <Image
                      src={`/icons_maki/${item.icon}.svg`}
                      alt="Icon"
                      width={15}
                      height={15}
                    />
                  </div>
                </div>
              </CustomMarker>
            </Marker>
          )),
        )}
      <Source id="circle" type="geojson" data={circleFeature}>
        <Layer
          id="circle-outline"
          type="line"
          paint={{
            "line-color": "#ff0000", // Red color for the border
            "line-width": 2,
            "line-dasharray": [2, 2], // Dashed pattern: 2px dash, 2px gap
          }}
        />
      </Source>
    </Map>
  );

  return (
    <>
      <div>
        {!viewport ? (
          <div>Loading map...</div>
        ) : miniReload ? (
          <React.Fragment key="map-reload">{commonMapView()}</React.Fragment> // ← ()
        ) : (
          commonMapView() // ← ()
        )}
      </div>

      <Summary
        categoryCountryList={categoryCountryList}
        generateTotalScoreProps={generateTotalScoreProps}
        streetName={streetName}
        summaryPOI={summaryPOI}
        poiData={poiData}
        viewport={viewport}
        loadingsummaryPOI={loadingsummaryPOI}
        setDeletedCategory={setDeletedCategory}
        deletedCategory={deletedCategory}
      />
    </>
  );
};

export default AccessibilityMenu;
