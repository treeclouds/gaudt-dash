import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import ListItemText from "@mui/material/ListItemText";
import MenuItem from "@mui/material/MenuItem";
import Slider from "@mui/material/Slider";
import React, { useState, useEffect } from "react";
import Filter from "../filter/components/layer";
import { CustomTimeWrapper, StyledSelect, Wrapper } from "./element";
import Map, { Layer, Source } from "react-map-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { getIsochroneJsonFunction } from "../../api/saga";

const AccessibilityMenu = () => {
  const token =
    "pk.eyJ1Ijoia3Jpc3RpYW4yNyIsImEiOiJjbGZtN3d3aG0wOWF0NDNsbHdjZXRrd24zIn0.OekZakK-ssflmiDa2kdalw";
  const [lngLat, setlngLat] = useState({
    lng: 106.8456,
    lat: -6.2088,
  });
  const [time, setTime] = useState(["30 Minutes"]);
  const [value, setValue] = useState(5);
  const [customTimeChecked, setCustomTimeChecked] = useState(false);
  const [filter, setFilter] = useState([
    { label: "Driving", value: "driving" },
  ]);
  const [filterPoi, setFilterPoi] = useState([
    { label: "Transportation Points", value: "Transportation Points" },
  ]);

  const handleChangeSlider = (event, newValue) => {
    setValue(newValue);
  };
  const handleChange = (event) => {
    setTime(event.target.value);
  };
  const handleChangeInterest = (event) => {
    setInterest(event.target.value);
  };
  const handleCustomTimeCheck = (event) => {
    setCustomTimeChecked(event.target.checked);
  };

  const intialData = [
    { label: "Driving", value: "driving" },
    { label: "Driving-Traffic", value: "driving-traffic" },
    { label: "Walking", value: "walking" },
    { label: "Cycling", value: "cycling" },

  ];

  const names = ["15 Minutes", "30 Minutes", "60 Minutes"];
  const poi = [
    "Transportation Points",
    "Hospital",
    "School",
    "Gas Station",
    "Mall (Shopping)",
    "Religious Places (Church, Mosque, etc)",
    "Public Places (Parks, Administrative Places)",
  ];
  const poiArray = poi.map((item) => ({ label: item, value: item }));

  const [isoData, setIsoData] = useState(null);

  useEffect(() => {
    const IsoChrone = async function () {

      const newTime = customTimeChecked ? [...time, value] : time;
      const resultTime = newTime.map((item) => {
        if (typeof item === "string") {
          const valueWithoutMinutes = item.replace(/ minutes/gi, "");
          return parseInt(valueWithoutMinutes);
        } else {
          return item;
        }
      }).filter(item => !isNaN(item)); 


      let payload = {
        time: resultTime.join(),
        mode: filter[0].value,
        location: `${lngLat.lng},${lngLat.lat}`,
      };
      const result = await getIsochroneJsonFunction(payload, token);
      if (result.status === 200) {
        setIsoData(result.data);
      }
      return result;
    };

    IsoChrone();
  }, [time, value, filter]); // eslint-disable-line

  return (
    <>
    HELLO {time}
      <Wrapper>
        <div>Layer</div>
        <div>
          <Filter
            options={intialData}
            value={filter}
            setValue={setFilter}
            searchBar="false"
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
              onChange={handleChange}
              renderValue={(selected) => {
                let selectedValue = selected.filter((el) => el !== undefined);
                if (selectedValue.length === 0 && customTimeChecked) {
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
                      fontWeight: "bold",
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
                    fontWeight: "bold",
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
        <div>
          <Filter
            options={poiArray}
            value={filterPoi}
            setValue={setFilterPoi}
            searchBar="false"
          />
        </div>
      </Wrapper>
      <Map
        initialViewState={{
          longitude: lngLat.lng,
          latitude: lngLat.lat,
          zoom: 13,
        }}
        style={{ height: "100vh", width: "100vw" }}
        mapStyle="mapbox://styles/mapbox/streets-v11"
        mapboxAccessToken={token}
      >
        {isoData && (
          <Source id="iso" type="geojson" data={isoData}>
            <Layer
              id="isoLayer"
              type="fill"
              paint={{
                "fill-color": "#5a3fc0",
                "fill-opacity": 0.2,
              }}
            />
          </Source>
        )}
      </Map>
    </>
  );
};

export default AccessibilityMenu;
