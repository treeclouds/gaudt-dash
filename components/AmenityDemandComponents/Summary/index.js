import React from "react";
import { ContainerInfo, Wrapper } from "./element";
import { Select, MenuItem, FormControl } from "@mui/material";
const Summary = ({ dropdown, setDropdown }) => {
  const handleChange = (event) => {
    setDropdown(event.target.value);
  };

  const colorRanges = [
    { color: "#FFD700", description: "Less than 1000: Yellow" },
    { color: "#FFA500", description: "1000 to 2999: Orange" },
    { color: "#FF4500", description: "3000 to 4999: Orangered" },
    { color: "#D8BFD8", description: "5000 to 6999: Light Purple" },
    { color: "#800080", description: "7000 to 9999: Dark Purple" },
    { color: "#00008B", description: "10000 or more: Dark Blue" },
    {
      color: "#fff",
      description: "Default: White (if bin_range_num is missing)",
    },
  ];
  return (
    <Wrapper>
      <FormControl fullWidth>
        <Select
          value={dropdown}
          onChange={handleChange}
          style={{ background: "white", width: "300px", border: "1px solid" }}
        >
          <MenuItem value={"health_clinic"}>Health Clinic</MenuItem>
          <MenuItem value={"health_other"}>Other Health Services</MenuItem>
        </Select>
      </FormControl>

      <ContainerInfo>
        {colorRanges.map((val, index) => {
          return (
            <>
              <div
                style={{
                  backgroundColor: val.color,
                  width: "15px",
                  height: "15px",
                  border: "1px solid",
                }}
              ></div>
              <div>
                <span>{val.description}</span>
              </div>
            </>
          );
        })}
      </ContainerInfo>
    </Wrapper>
  );
};

export default Summary;
