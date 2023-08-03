import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import ListItemText from "@mui/material/ListItemText";
import MenuItem from "@mui/material/MenuItem";
import Slider from "@mui/material/Slider";
import React, { useState, useEffect } from "react";
import Filter from "../filter/components/layer";
import { CustomTimeWrapper, StyledSelect, Wrapper } from "./element";
import Map, { Layer, Source, Marker } from "react-map-gl";
import Image from "next/image";
import "mapbox-gl/dist/mapbox-gl.css";
import {
  getIsochroneJsonFunction,
  getPOIFunction,
  getNearByPointIconBuildingFunction,
} from "../../api/saga";
import Summary from "./Summary";
import Legend from "./Legend";

import SearchControlMap from "../../features/affordability/components/SearchControlMap";
import { getDataAffordability } from "../../api";
import EmptyComponent from "./EmptyContent";

const AccessibilityMenu = () => {
  const intialData = [
    { label: "Driving", value: "driving" },
    { label: "Driving-Traffic", value: "driving-traffic" },
    { label: "Walking", value: "walking" },
    { label: "Cycling", value: "cycling" },
  ];
  const [dataLocation, setDataLocation] = useState(null);
  const names = ["15 Minutes", "30 Minutes", "60 Minutes"];
  const [poiDataID, setPoiDataID] = useState("");
  const [isoData, setIsoData] = useState(null);
  const [iconBuildings, setIconBuildings] = useState(null);
  const [poiData, setPoiData] = useState(null);
  const token =
    "pk.eyJ1Ijoia3Jpc3RpYW4yNyIsImEiOiJjbGZtN3d3aG0wOWF0NDNsbHdjZXRrd24zIn0.OekZakK-ssflmiDa2kdalw";
  const [time, setTime] = useState(["30 Minutes"]);
  const [value, setValue] = useState(5);

  const [customTimeChecked, setCustomTimeChecked] = useState(false);
  const [filter, setFilter] = useState([
    { label: "Driving", value: "driving" },
  ]);
  const [viewport, setViewport] = useState({
    longitude: 106.8456,
    latitude: -6.2088,
    zoom: 12,
  });
  const handleMapClick = (event) => {
    const clickedLatitude = event.lngLat.lat;
    const clickedLongitude = event.lngLat.lng;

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
      const result = await getIsochroneJsonFunction(payload, token);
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
        radius: Math.max(...resultTime),
        location: `${viewport.longitude},${viewport.latitude}`,
      };

      const result = await getPOIFunction(payload2, token);
      if (result.status === 200) {
        setPoiData(result.data);
        setPoiDataID(result.data.metadata.api_data_id);
        const encodedUrl = result.data.metadata.api_data_id.replace("+", "%2B");
        const resultIcon = await getNearByPointIconBuildingFunction(encodedUrl);
        if (resultIcon.status === 200) {
          setIconBuildings(resultIcon.data);
        }
      }
      return result;
    };

    // const ListLocation = async function () {
    //   const results = await getDataAffordability();
    //   if (results) {
    //     let tempFeature = [];
    //     results.features.forEach((item) => {
    //       tempFeature.push(item.properties);
    //     });
    //     const uniqueData = [...new Set(tempFeature.map((item) => item.WADMKD))];
    //     setDataLocation(uniqueData);
    //   }
    // };
    // ListLocation();
    POI();
    IsoChrone();
    return () => {
      setIsoData(null);
      setPoiData(null);
      setIconBuildings(null);
    };
  }, [time, value, filter, viewport]); // eslint-disable-line

  const filteredIconBuildings = {
    ...iconBuildings,
    features: iconBuildings?.features?.filter((feature) =>
      [
        "Tower",
        "Restaurant",
        "Cafe",
        "Hotel",
        "Bank",
        "Convenience Store",
        "Bakery",
        "Mosque",
        "Retail Building",
        "Car Parking",
        "Police",
      ].includes(feature?.properties?.category_en)
    ),
  };

  // console.log(filteredIconBuildings);
  // console.log(iconBuildings);

  return (
    <>
      <Wrapper>
        <div>Layer</div>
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
                if (selectedValue.length === 0) {
                  return <em>Select time</em>;
                } else if (selectedValue.length === 0 && customTimeChecked) {
                  return `${value} minutes`; // Show custom time text directly
                } else if (customTimeChecked && selectedValue.length > 0) {
                  return `${selectedValue.join(", ")}, ${value} Minutes`;
                } else {
                  return selectedValue.join(", ");
                }
              }}
            >
              <p className="label-dropdown" style={{ marginLeft: "1rem" }}>
                Select time
              </p>

              {names.map((name) => (
                <MenuItem className="label-dropdown" key={name} value={name}>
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
                      fontWeight: 600,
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
                  min={0}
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

      <Map
        initialViewState={{
          longitude: viewport.longitude,
          latitude: viewport.latitude,
          zoom: viewport.zoom,
        }}
        style={{ height: "100vh", width: "100vw" }}
        mapStyle="mapbox://styles/mapbox/light-v10"
        mapboxAccessToken={token}
        onClick={handleMapClick}
      >
        <Marker latitude={viewport.latitude} longitude={viewport.longitude}>
          <div style={{ color: "blue", fontSize: "24px" }}>
            <Image src="/icons/anchor.svg" alt="Icon" width={30} height={30} />
          </div>
        </Marker>
        {filteredIconBuildings &&
          filteredIconBuildings?.features?.map((val, index) => {
            return (
              <div key={index}>
                <Marker
                  latitude={val.geometry.coordinates[1]}
                  longitude={val.geometry.coordinates[0]}
                >
                  <div style={{ color: "blue", fontSize: "24px" }}>
                    <Image
                      src={`/icons_maki/${val.properties.maki}.svg`}
                      alt="Icon"
                      width={15}
                      height={15}
                    />
                  </div>
                </Marker>
              </div>
            );
          })}

        {isoData && (
          <Source id="iso" type="geojson" data={isoData}>
            <Layer
              id="isoLayer"
              type="fill"
              paint={{
                "fill-color": [
                  "match",
                  ["get", "contour"],
                  15,
                  "#625ADF",
                  30,
                  "#64B6E1",
                  60,
                  "#FEC84B",
                  "#F79009",
                ],
                "fill-opacity": 0.2,
              }}
            />
          </Source>
        )}
      </Map>

      {time?.length === 0 ? (
        <EmptyComponent />
      ) : (
        <Summary
          poiData={poiData}
          time={time}
          value={value}
          customTimeChecked={customTimeChecked}
          setTime={setTime}
        />
      )}
      <Legend />

      <SearchControlMap data={dataLocation} positionTop={"210px"} />
    </>
  );
};

export default AccessibilityMenu;
