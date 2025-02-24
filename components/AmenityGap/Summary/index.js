import React, { useEffect, useState } from "react";
import { ContainerInfo, Wrapper } from "./element";
import { Select, MenuItem, FormControl } from "@mui/material";
import { useSharedState } from "../../../context/SharedStateContext";
import {
  getAmenitiesSubCategoryFunction,
  getPOICategorySimulationFunction,
} from "../../../api/saga";
const Summary = ({ setFinalDemandParameter }) => {
  const { sharedValue, cityDetail } = useSharedState();

  const [categoryList, setCategoryList] = useState([]); //category list
  const [subList, setSubList] = useState([]); //subcategory list

  const [subSelected, setSubSelected] = useState("");
  const [categorySelected, setCategoryValueSelected] = useState(
    "health_social_service"
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (sharedValue) {
          const result = await getPOICategorySimulationFunction(
            sharedValue || "singapore"
          );
          if (result) setCategoryList(result.data);
        }

        if (categorySelected) {
          const formData = new FormData();
          formData.append("category", categorySelected);
          const result = await getAmenitiesSubCategoryFunction(formData);
          if (result) {
            console.log("sub category", result);
            setSubList(result.data);
          }
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [sharedValue, categorySelected]);
  const handleChange = (event) => {
    setCategoryValueSelected(event.target.value);
    setSubSelected("");
  };

  const handleChangeSub = (event) => {
    setSubSelected(event.target.value);
    const newFormData = new FormData();
    newFormData.append("subcategory", event.target.value); // Append file
    newFormData.append("category", categorySelected); // Append file
    setFinalDemandParameter(newFormData);
  };

  function formatValValue(val) {
    if (!val || typeof val !== "string") return "";

    return val
      .replace(/_/g, " ") // Replace underscores with spaces
      .split(" ") // Split into words
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalize first letter of each word
      .join(" "); // Join words back together
  }

  const colorRanges = [
    { color: "#989898", description: "No Amenities Gap < 2 (Gray)" },
    { color: "#f6b108", description: "2-5 = Low Amenities Gap (Yellow)" },
    { color: "#ee3d14", description: "5-9 = Med. Amenities Gap (Orange)" },
    { color: "#960017", description: ">9 = High Amenities Gap (Dark Red)" },
    { color: "#fff", description: "Default: No data available (White)" },
  ];
  
  
  return (
    <Wrapper>
      <div className="dropdown-section">
        <FormControl fullWidth>
          <Select
            value={categorySelected}
            onChange={handleChange}
            style={{ background: "white", border: "1px solid" }}
          >
            {categoryList?.map((val) => (
              <MenuItem key={val.description} value={val.category}>
                {val.title}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl fullWidth>
          <Select
            disabled={!categorySelected || sharedValue !== "singapore"}
            value={subSelected}
            onChange={handleChangeSub}
            style={{ background: "white", border: "1px solid" }}
          >
            {subList?.map((val) => (
              <MenuItem key={val.description} value={val.value}>
                {formatValValue(val.value)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>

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
