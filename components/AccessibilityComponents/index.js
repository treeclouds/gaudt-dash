import React, { useState } from "react";
import {
  Wrapper,
  CustomTimeWrapper,
  StyledSelect,
  StyledMenuItem,
  StyledListItemText,
} from "./element";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import ListItemText from "@mui/material/ListItemText";
import Select from "@mui/material/Select";
import Checkbox from "@mui/material/Checkbox";
import Slider from "@mui/material/Slider";
import Filter from "../filter/components/layer";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const AccessibilityMenu = () => {
  const [time, setTime] = useState(["30 Minutes"]);
  const [mode, setMode] = useState("Driving");
  const [value, setValue] = useState(5);
  const [customTimeChecked, setCustomTimeChecked] = useState(false);
  const [filter, setFilter] = useState([
    { label: "Driving", value: "Driving" },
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
    { label: "Driving", value: "Driving" },
    { label: "Transit", value: "Transit" },
    { label: "Walking", value: "Walking" },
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

  const handleChangeMode = (event) => {
    setMode(event.target.value);
  };

  return (
    <Wrapper>
      <div>Layer</div>
      <div>
        <Filter options={intialData} value={filter} setValue={setFilter} searchBar="false"/>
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
        <Filter options={poiArray} value={filterPoi} setValue={setFilterPoi} searchBar="false" />
      </div>
    </Wrapper>
  );
};

export default AccessibilityMenu;
