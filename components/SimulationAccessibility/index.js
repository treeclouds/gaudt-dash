import "mapbox-gl/dist/mapbox-gl.css";
import Image from "next/image";
import React, { useEffect, useState, useCallback, useMemo } from "react";
import Map, {
  Layer,
  Marker,
  Source,
  FullscreenControl,
  NavigationControl,
} from "react-map-gl";
import { circle as turfCircle } from "@turf/turf";
import {
  getPOIFunction,
  getPOIIconBuildingSimulation,
  getReverseGeocodingFunction,
  getSimulationAccesibilityScoreFunction,
  getVersion2SimulationAccesibilityScoreFunction,
} from "../../api/saga";
import { CustomMarker, Wrapper } from "./element";
import Summary from "./Summary";
import SummaryOriginal from "./SummaryOriginal";
import Search from "./dropDownSearch";
import { useSharedState } from "../../context/SharedStateContext";

const AccessibilityMenu = () => {
  const intialData = [
    { label: "Driving", value: "driving" },
    { label: "Driving-Traffic", value: "driving-traffic" },
    { label: "Walking", value: "walking" },
    { label: "Cycling", value: "cycling" },
  ];

  //if u want to display selected category just uncomment the one that you wanted to display
  const buildingCategoryAccepted = [
    // "Airport",
    // "Mall",
    // "Hospital",
    // "University",
    // "College",
    // "School",
    // "Kindergarten",
    // "Commercial Area",
    // "Convenience Store",
    // "Marketplace",
    // "Park",
    // "Playground",
    // "Pitch",
    // "Car Parking",
    // "Church",
    // "Place of Worship",
    // "Buddhist Temple",
    // "Mosque",
    // "Clinic",
    // "Dentist",
    // "Pharmacy",
    // "Hotel",
    // "Bakery",
    // "Restaurant",
    // "Cafe",
    // "Gas Station",
    // "Fire Station",
  ];
  const [totalNewScore, setTotalNewScore] = useState(0);
  const generateTotalScoreProps = {
    totalNewScore,
    setTotalNewScore,
  };
  const initialCategories = [
    "education_health_literature",
    "health_social_service",
    "community_support",
    "healthy_food",
    "community_safety",
    "childcare_facility",
    "community_center",
    "food_access",
    "greenspace",
    "primary_healthcare",
    "public_transit",
    "retail",
    "sports_recreation",
  ];
  const [displayCategory, setDisplayCategory] = useState(initialCategories);
  const [deletedCategory, setDeletedCategory] = useState(initialCategories);

  const [iconBuildings, setIconBuildings] = useState(null);
  const [poiData, setPoiData] = useState(null);
  const [streetName, setStreetName] = useState("");
  const [miniReload, setMiniReload] = useState(false);
  const [isOpen, setIsopen] = useState(false);
  const [summaryPOI, setSummaryPOI] = useState([]);
  const [loadingsummaryPOI, setLoadingsummaryPOI] = useState(true);
  const token =
    "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ";
  const tokenMapBox =
    "pk.eyJ1Ijoic2VhcmNoLW1hY2hpbmUtdXNlci0xIiwiYSI6ImNrNnJ6bDdzdzA5cnAza3F4aTVwcWxqdWEifQ.RFF7CVFKrUsZVrJsFzhRvQ";
  const [zoom, setZoom] = useState(14);
  const { sharedValue, cityDetail } = useSharedState();

  const [viewport, setViewport] = useState({
    longitude: -73.9654,
    latitude: 40.7829,
    zoom: 10,
  });
  const markerCoordinates = [viewport.longitude, viewport.latitude];
  const circleRadius = 0.4; // in kilometers
  const circleFeature = useMemo(() => {
    return turfCircle(markerCoordinates, circleRadius, {
      steps: 64,
      units: "kilometers",
    });
  }, [markerCoordinates]);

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

  useEffect(() => {
    setTotalNewScore(0);

    const POISummaryList = async function () {
      let coordinatePoint = `${viewport.latitude}, ${viewport.longitude}`;
      setLoadingsummaryPOI(true);
      const result = await (sharedValue === "singapore"
        ? getVersion2SimulationAccesibilityScoreFunction
        : getSimulationAccesibilityScoreFunction)(coordinatePoint, sharedValue);

      if (result.status === 200) {
        setSummaryPOI(result.data);
        setLoadingsummaryPOI(false);
      }
      return result;
    };

    const POIIconsOnMap = async function () {
      let coordinatePoint = `${viewport.latitude}, ${viewport.longitude}`;
      let radius = 400;
      const result = await getPOIIconBuildingSimulation(
        coordinatePoint,
        sharedValue,
        radius
      );
      if (result.status === 200) {
        setIconBuildings(result.data.poi);
        setDeletedCategory(initialCategories);
      }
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

    streetNameInfo();
    POISummaryList();
    POIIconsOnMap();
    POIGeneralInfo(); //for displaying location name when clicked
    return () => {
      setPoiData(null);
      setIconBuildings(null);
      setDeletedCategory(initialCategories);
      setTotalNewScore(0);
    };
  }, [viewport, sharedValue]); // eslint-disable-line
  const filteredDisplayCategory = initialCategories.filter(
    (category) => !deletedCategory.includes(category)
  );
  useEffect(() => {
    const initialCategories = [
      "education_health_literature",
      "health_social_service",
      "community_support",
      "healthy_food",
      "community_safety",
      "childcare_facility",
      "community_center",
      "food_access",
      "greenspace",
      "primary_healthcare",
      "public_transit",
      "retail",
      "sports_recreation",
    ];
    setDisplayCategory(initialCategories);
    setDisplayCategory(filteredDisplayCategory);
  }, [deletedCategory]);

  const [originalIcon, setOriginalIconBuildings] = useState(null);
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

  const commonMapView = (
    <Map
      initialViewState={{
        longitude: viewport.longitude,
        latitude: viewport.latitude,
        zoom: viewport.zoom,
      }}
      style={{ height: "calc(100vh - 196px)", width: "100%" }}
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
      {console.log(
        "okeh",
        summaryPOI?.poi?.filter((val) => displayCategory.includes(val.category))
      )}
      {summaryPOI?.poi
        ?.filter((val) => displayCategory.includes(val.category))
        ?.map((item, dataIndex) =>
          item.coordinates.map((coordinates, coordIndex) => (
            <Marker
              key={`${dataIndex}-${coordIndex}`}
              latitude={coordinates.lat}
              longitude={coordinates.lng}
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
          ))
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
      <Wrapper>
        <div>Filters</div>
        <Search
          locationClicked={poiData?.metadata?.placename?.text}
          isOpen={isOpen}
          setIsopen={setIsopen}
          setViewport={setViewport}
          viewport={viewport}
          setMiniReload={setMiniReload}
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
        <Summary
          generateTotalScoreProps={generateTotalScoreProps}
          streetName={streetName}
          summaryPOI={summaryPOI}
          poiData={poiData}
          viewport={viewport}
          loadingsummaryPOI={loadingsummaryPOI}
          buildingCategoryAccepted={buildingCategoryAccepted}
          setDeletedCategory={setDeletedCategory}
          deletedCategory={deletedCategory}
        />
      ) : (
        <SummaryOriginal
          streetName={streetName}
          generateTotalScoreProps={generateTotalScoreProps}
          summaryPOI={summaryPOI}
          poiData={poiData}
          viewport={viewport}
          loadingsummaryPOI={loadingsummaryPOI}
          buildingCategoryAccepted={buildingCategoryAccepted}
          setDeletedCategory={setDeletedCategory}
          deletedCategory={deletedCategory}
        />
      )}
    </>
  );
};

export default AccessibilityMenu;
