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
} from "react-map-gl";
import {
  getIsochroneJsonFunction,
  getMultiModalAccessFunctions,
  getNearByPointIconBuildingFunction,
  getPOIFunction,
  getReverseGeocodingFunction,
  getStoredPOIFunction,
} from "../../api/saga";
import Filter from "../filter/components/layer";
import { CustomTimeWrapper, StyledSelect, Wrapper } from "./element";
import Legend from "./Legend";
import Summary from "./Summary";
import SummarySingapore from "./SummarySingapore";

import EmptyComponent from "./EmptyContent";
import Search from "./dropDownSearch";
import { useSharedState } from "../../context/SharedStateContext";
import { city, cityCoordinates } from "../../utils/config";
import { LoadingOverlay } from "../AmenityGap/element";
import Loading from "react-loading";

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

  const names = ["15 Minutes", "30 Minutes", "60 Minutes"];
  const [isoData, setIsoData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [iconBuildings, setIconBuildings] = useState(null);
  const [poiData, setPoiData] = useState(null);
  const [miniReload, setMiniReload] = useState(false);
  const [isOpen, setIsopen] = useState(false);
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
  const { sharedValue, cityDetail } = useSharedState();
  const isSingaporeReady = useRef(false);
  const [time, setTime] = useState(["15 Minutes"]);
  const [value, setValue] = useState(5);
  const [zoom, setZoom] = useState(14);
  const [newPOI, setNewPoi] = useState([]);
  const [customTimeChecked, setCustomTimeChecked] = useState(false);
  const [streetName, setStreetName] = useState("");
  const [filter, setFilter] = useState([
    { label: "Driving", value: "driving" },
  ]);
  const [viewport, setViewport] = useState({
    longitude: 103.8607,
    latitude: 1.283,
    zoom: sharedValue === "singapore" ? 10 : 13,
  });

  useEffect(() => {
    isSingaporeReady.current = false; // reset immediately on any city change
  }, [sharedValue]);

  const categoryIcons = {
    health_social_service: "/icons_maki/hospital.svg",
    community_support: "/icons_maki/police.svg",
    healthy_food: "/icons_maki/cafe.svg",
    greenspace: "/icons_maki/park.svg",
    community_safety: "/icons_maki/safety.svg",
    public_transit: "/icons_maki/bus.svg",
    education_health_literature: "/icons_maki/playground.svg",
  };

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
  const handleChangeSlider = (event, newValue) => {
    setValue(newValue);
  };
  const handleChange = (event) => {
    setTime(event.target.value);
  };

  const handleCustomTimeCheck = (event) => {
    setCustomTimeChecked(event.target.checked);
  };
  useEffect(() => {
    const IsoChrone = async function () {
      const newTime = customTimeChecked ? [...time, value] : time;
      const resultTime = newTime
        .map((item) => {
          if (typeof item === "string") {
            const valueWithoutMinutes = item.replace(/ minutes/gi, "");
            return parseInt(valueWithoutMinutes);
          } else {
            return item;
          }
        })
        .filter((item) => !isNaN(item));

      const uniqueResultTime = [...new Set(resultTime)]; //remove duplicate minutes
      let payload = {
        time: uniqueResultTime.join(),
        mode: filter[0].value,
        location: `${viewport.longitude},${viewport.latitude}`,
      };
      setLoading(true);

      const result = await getMultiModalAccessFunctions(payload);
      if (result.status === 200) {
        setIsoData(result.data);
      }
      return result;
    };

    const POI = async function () {
      const newTime = customTimeChecked ? [...time, value] : time;
      const resultTime = newTime
        .map((item) => {
          if (typeof item === "string") {
            const valueWithoutMinutes = item.replace(/ minutes/gi, "");
            return parseInt(valueWithoutMinutes);
          } else {
            return item;
          }
        })
        .filter((item) => !isNaN(item));

      let payload2 = {
        limit: 50,
        radius: 400,
        location: `${viewport.longitude},${viewport.latitude}`,
      };

      let payload3 = {
        radius: 400,
        location: `${viewport.latitude},${viewport.longitude}`,
        city: sharedValue,
      };

      const result = await getPOIFunction(payload2, token);
      const isSingaporeCoords =
        viewport.latitude >= 1.1 &&
        viewport.latitude <= 1.5 &&
        viewport.longitude >= 103.6 &&
        viewport.longitude <= 104.1;
      if (
        sharedValue === "singapore" &&
        isSingaporeCoords &&
        isSingaporeReady.current
      ) {
        const newResult = await getStoredPOIFunction(payload3, token);

        if (newResult?.status === 200) {
          setLoading(false);
          setNewPoi(newResult?.data);
        } else {
          setLoading(false);
        }
      } else {
        setNewPoi([]); // ✅ clear stale Singapore POI data when switching city
      }
      setLoading(false);

      if (result?.status === 200) {
        const minDistances = {};

        const filteredArray = result?.data?.dataset.source.reduce(
          (result, item) => {
            const category = item.category;
            const distance = item.distance;

            if (!minDistances[category] || distance < minDistances[category]) {
              minDistances[category] = distance;
              result[category] = [item];
            } else if (distance === minDistances[category]) {
              result[category].push(item);
            }

            return result;
          },
          {},
        );

        const finalResult = Object.values(filteredArray).flatMap(
          (items) => items,
        );

        result.data.dataset.source = finalResult;

        setPoiData(result?.data);

        let poiDataID = result?.data?.metadata?.json_id;
        if (poiDataID) {
          const encodedUrl = poiDataID.replace("+", "%2B");
          const resultIcon =
            await getNearByPointIconBuildingFunction(encodedUrl);
          if (resultIcon?.status === 200) {
            let modifiedFeatures;

            modifiedFeatures = resultIcon?.data?.features?.filter((val) => {
              const zoomToAcceptedCategories = {
                13: ["Mall", "Airport", "Hospital", "University", "College"],
                14: [
                  "Museum",
                  "Park",
                  "Supermarket",
                  "Marketplace",
                  "Convenience Store",
                ],
                15: [
                  "Car Parking",
                  "Gas Station",
                  "Clinic",
                  "Stadium",
                  "Commercial Area",
                  "Fire Station",
                ],
                16: [
                  "Playground",
                  "Church",
                  "Pitch",
                  "Place of Worship",
                  "Kindergarten",
                  "Dentist",
                  "Pharmacy",
                  "Buddhist Temple",
                ],
                17: ["Hotel", "Bakery", "Restaurant", "Cafe", "Mosque"],
              };
              if (zoom >= 18) {
                return true;
              }
              const acceptedCategories = zoomToAcceptedCategories[zoom];
              if (acceptedCategories) {
                return acceptedCategories.includes(val.properties.category_en);
              }
            });
            const modifiedResultIcon = {
              ...resultIcon.data,
              features: modifiedFeatures,
            };
            const originalIcon = { ...resultIcon.data };
            setIconBuildings(modifiedResultIcon); //display initially first
            setOriginalIconBuildings(originalIcon); //for generate whole iconPOI for filter without API
          }
        }
      }
      return result;
    };
    const streetNameInfo = async function () {
      const tokenMapBox =
        "pk.eyJ1Ijoic2VhcmNoLW1hY2hpbmUtdXNlci0xIiwiYSI6ImNrNnJ6bDdzdzA5cnAza3F4aTVwcWxqdWEifQ.RFF7CVFKrUsZVrJsFzhRvQ";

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
    POI();
    IsoChrone();
    return () => {
      setIsoData(null);
      setPoiData(null);
      setIconBuildings(null);
    };
  }, [time, value, filter, viewport, sharedValue]); // eslint-disable-line

  const [originalIcon, setOriginalIconBuildings] = useState(null);
  const handleZoom = (newZoom) => {
    setZoom(Math.round(newZoom));
    handleIconBuildingsModification(); // useCallback for performance
  };

  const handleIconBuildingsModification = useCallback(() => {
    let modifiedFeatures = originalIcon?.features?.filter((val) => {
      const zoomToAcceptedCategories = {
        13: ["Mall", "Airport", "Hospital", "University", "College"],
        14: [
          "Mall",
          "Airport",
          "Hospital",
          "University",
          "College",
          "Museum",
          "Park",
          "Supermarket",
          "Marketplace",
          "Convenience Store",
        ],
        15: [
          "Car Parking",
          "Gas Station",
          "Clinic",
          "Stadium",
          "Commercial Area",
          "Fire Station",
          "Museum",
          "Park",
          "Supermarket",
          "Marketplace",
          "Convenience Store",
        ],
        16: [
          "Car Parking",
          "Gas Station",
          "Clinic",
          "Stadium",
          "Commercial Area",
          "Fire Station",
          "Playground",
          "Church",
          "Pitch",
          "Place of Worship",
          "Kindergarten",
          "Dentist",
          "Pharmacy",
          "Buddhist Temple",
        ],
        17: [
          "Hotel",
          "Bakery",
          "Restaurant",
          "Cafe",
          "Mosque",
          "Playground",
          "Church",
          "Pitch",
          "Place of Worship",
          "Kindergarten",
          "Dentist",
          "Pharmacy",
          "Buddhist Temple",
        ],
      };
      if (zoom >= 18) {
        return true;
      }
      const acceptedCategories = zoomToAcceptedCategories[zoom];
      if (acceptedCategories) {
        return acceptedCategories.includes(val.properties.category_en);
      }
    });
    const modifiedResultIcon = {
      ...originalIcon,
      features: modifiedFeatures,
    };
    setIconBuildings(modifiedResultIcon);
  }, [originalIcon, zoom]);

  const filteredIconBuildings = {
    ...iconBuildings,
    features:
      buildingCategoryAccepted.length === 0
        ? iconBuildings?.features
        : iconBuildings?.features?.filter((feature) =>
            buildingCategoryAccepted.includes(feature?.properties?.category_en),
          ),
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
      isSingaporeReady.current = sharedValue === "singapore";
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
      mapStyle="mapbox://styles/kyotokal/cllvrk8jq00dw01r4a4v9bxji"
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
      {/* <div style={{ position: "fixed", bottom: 90, left: 40, zIndex: 999 }}>
        Zoom Level: {Math.round(zoom)}
      </div> */}
      <Marker latitude={viewport.latitude} longitude={viewport.longitude}>
        <div style={{ color: "blue", fontSize: "24px" }}>
          <Image src="/icons/anchor.svg" alt="Icon" width={30} height={30} />
        </div>
      </Marker>
      {/* {newPOI &&
        newPOI?.map((item, index) =>
          item.geometry.map((coord, idx) => (
            <Marker
              key={`${index}-${idx}`}
              latitude={coord.lat}
              longitude={coord.lon}
            >
              <Image
                src={categoryIcons[item.category] || "/icons/info_1.svg"}
                alt={item.category}
                width={15}
                height={15}
              />
            </Marker>
          ))
        )} */}

      {/* comment this first just in case */}
      {/* {filteredIconBuildings &&
        filteredIconBuildings?.features?.map((val, index) => (
          <div key={index}>
            <Marker
              latitude={val.geometry.coordinates[1]}
              longitude={val.geometry.coordinates[0]}
            >
              <div
                style={{
                  color: "black",
                  fontSize: "12px",
                  fontFamily: "Inter",
                }}
              >
                <Image
                  src={`/icons_maki/${val.properties.maki}.svg`}
                  alt="Icon"
                  width={15}
                  height={15}
                />
                <label> {val?.properties?.name || ""}</label>
              </div>
            </Marker>
          </div>
        ))} */}

      {isoData && (
        <Source id="iso" type="geojson" data={isoData}>
          <Layer
            id="isoLayer"
            type="fill"
            paint={{
              "fill-color": [
                "match",
                ["get", "contour"],
                30,
                "#625ADF",
                15,
                "#64B6E1",
                60,
                "#FEC84B",
                "#FF7043",
              ],
              "fill-opacity": 0.4,
            }}
          />
          <Layer
            id="isoOutline"
            type="line"
            paint={{
              "line-color": [
                "match",
                ["get", "contour"],
                30,
                "#4B3EB5", // darker than #625ADF
                15,
                "#2B7DA8", // darker than #64B6E1
                60,
                "#D6A637", // darker than #FEC84B
                "#B91C1C", // darker than #EF4444
              ],
              "line-width": 2,
              "line-opacity": 1,
              "line-dasharray": [1, 2], // <-- dashed style
            }}
          />
        </Source>
      )}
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
        <div style={{ zIndex: "200" }}>
          <Filter
            options={intialData}
            value={filter}
            setValue={setFilter}
            searchBar="hidden"
          />
        </div>
        <div>
          <FormControl fullWidth>
            <StyledSelect
              IconComponent={ExpandMoreIcon}
              native={false}
              displayEmpty={true}
              inputProps={{ "aria-label": "Without label" }}
              multiple
              fullWidth
              value={time}
              style={{
                fontWeight: 500,
                fontFamily: "Inter",
                fontSize: "14px",
                lineHeight: "20px",
              }}
              onChange={handleChange}
              renderValue={(selected) => {
                let selectedValue = selected.filter((el) => el !== undefined);
                if (selectedValue.length === 0 && customTimeChecked === false) {
                  return <label className="label-dropdown">Select time</label>;
                } else if (selectedValue.length === 0 && customTimeChecked) {
                  return (
                    <label className="label-dropdown">{`${value} minutes`}</label>
                  );
                } else if (customTimeChecked && selectedValue.length > 0) {
                  return (
                    <label className="label-dropdown">{`${selectedValue.join(
                      ", ",
                    )}, ${value} Minutes`}</label>
                  );
                } else {
                  return (
                    <label className="label-dropdown">
                      {selectedValue.join(", ")}
                    </label>
                  );
                }
              }}
            >
              <p className="label-dropdown" style={{ marginLeft: "1rem" }}>
                Select time
              </p>

              {names.map((name) => (
                <MenuItem key={name} value={name}>
                  <Checkbox
                    style={{
                      color: "#625ADF",
                    }}
                    checked={time.indexOf(name) > -1}
                  />
                  <ListItemText
                    primaryTypographyProps={{
                      fontSize: "14px",
                      fontFamily: "Inter",
                      fontWeight: 500,
                    }}
                    primary={name}
                  />
                </MenuItem>
              ))}
              <hr />

              <p className="label-dropdown" style={{ marginLeft: "1rem" }}>
                Custom time
              </p>
              <MenuItem>
                <Checkbox
                  style={{
                    color: "#625ADF",
                  }}
                  checked={customTimeChecked}
                  onChange={handleCustomTimeCheck}
                />
                <ListItemText
                  primaryTypographyProps={{
                    fontSize: "14px",
                    fontFamily: "Inter",
                    fontWeight: 600,
                  }}
                  primary={`${value} Minutes`}
                />
              </MenuItem>
              <CustomTimeWrapper>
                <Slider
                  style={{
                    color: "#625ADF",
                  }}
                  aria-label="Volume"
                  marks={true}
                  step={5}
                  min={5}
                  max={60}
                  defaultValue={15}
                  valueLabelDisplay="auto"
                  disabled={!customTimeChecked}
                  value={value}
                  onChange={handleChangeSlider}
                />
              </CustomTimeWrapper>
            </StyledSelect>
          </FormControl>
        </div>
      </Wrapper>
      <div>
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
      </div>

      {time?.length === 0 ? (
        <EmptyComponent />
      ) : sharedValue === "singapore" ? (
        <SummarySingapore
          streetName={streetName}
          newPOI={newPOI}
          viewport={viewport}
          setTime={setTime}
          buildingCategoryAccepted={buildingCategoryAccepted}
        />
      ) : (
        <Summary
          streetName={streetName}
          poiData={poiData}
          newPOI={newPOI}
          viewport={viewport}
          setTime={setTime}
          buildingCategoryAccepted={buildingCategoryAccepted}
        />
      )}

      <Legend />
    </>
  );
};

export default AccessibilityMenu;
