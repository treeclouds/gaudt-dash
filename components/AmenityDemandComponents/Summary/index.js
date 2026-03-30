import React, { useEffect, useState } from "react";
import {
  ContainerInfo,
  Wrapper,
  Container,
  Circle,
  LegendContainer,
} from "./element";
import { Select, MenuItem, FormControl } from "@mui/material";
import { useSharedState } from "../../../context/SharedStateContext";
import {
  getAmenitiesSubCategoryFunction,
  getPOICategorySimulationFunction,
} from "../../../api/saga";

const Summary = ({ setFinalDemandParameter, colorRanges }) => {
  const initialColor = [
    { color: "#FAE300", label: 1, size: 6 },
    { color: "#F5C600", label: 2, size: 9 },
    { color: "#FF9219", label: 3, size: 12 },
    { color: "#FF6A50", label: 4, size: 15 },
    { color: "#EA4242", label: 5, size: 19 },
    { color: "#D22055", label: 6, size: 23 },
    { color: "#C00B68", label: 7, size: 27 },
    { color: "#A51F7E", label: 8, size: 31 },
    { color: "#892B8D", label: 9, size: 35 },
    { color: "#223F9A", label: 10, size: 38 },
  ];

  const { sharedValue, cityDetail } = useSharedState();

  const [categoryList, setCategoryList] = useState([]); //category list
  const [subList, setSubList] = useState([]); //subcategory list

  const [subSelected, setSubSelected] = useState("");
  const [categorySelected, setCategoryValueSelected] = useState("healthcare");

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (sharedValue) {
          const result = await getPOICategorySimulationFunction(
            sharedValue || "singapore",
          );
          if (result) {
            //temp only remove food and retail in new_york
            const filteredData =
              sharedValue === "new_york"
                ? result.data.filter(
                    (item) =>
                      item.category !== "food" && item.category !== "retail",
                  )
                : result.data;

            setCategoryList(filteredData);
          }
        }

        if (categorySelected) {
          const formData = new FormData();
          formData.append("category", categorySelected);
          formData.append("country", sharedValue); // Append file
          const result = await getAmenitiesSubCategoryFunction(formData);
          console.log("Subcategory result:", result);
          if (result) {
            setSubList(result.data);

            if (result?.data?.length > 0) {
              const firstSub = result.data[0].value;
              const newFormData = new FormData();
              newFormData.append("subcategory", firstSub);
              newFormData.append("category", categorySelected);
              newFormData.append("country", sharedValue);
              setSubSelected(firstSub);
              setFinalDemandParameter(newFormData);
            }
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
    newFormData.append("country", sharedValue); // Append file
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
  const primeNumbers = [1, 3, 5, 7, 11, 13, 17, 19, 23, 29];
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
            disabled={!categorySelected}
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
        <LegendContainer>
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <h2 style={{ marginBottom: "0px", fontSize: "24px" }}>Legend</h2>
            <span style={{ fontSize: "16px" }}>Footfall per month</span>
          </div>
          {colorRanges &&
            colorRanges
              .filter(
                (val) =>
                  val.description !== "" &&
                  val.description !== "No data available",
              )
              .map((val, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <div
                    style={{
                      backgroundColor: val.color,
                      width: "15px",
                      height: "15px",
                      border: "1px solid",
                    }}
                  ></div>
                  <span>{val.description}</span>
                </div>
              ))}
        </LegendContainer>

        {colorRanges.filter(
          (val) =>
            val.description !== "" && val.description !== "No data available",
        ).length > 1 ? (
          <Container>
            {initialColor
              .filter((item) =>
                colorRanges.some(
                  (obj) =>
                    obj.color === item.color &&
                    obj.description !== "" &&
                    obj.description !== "No data available",
                ),
              )
              .map((item, index) => {
                return (
                  <Circle
                    key={item.label}
                    style={{
                      width: `${item.size * 6}px`,
                      height: `${item.size * 6}px`,
                      backgroundColor: item.color,
                      zIndex: initialColor.length - index,
                    }}
                  />
                );
              })}
          </Container>
        ) : null}
      </ContainerInfo>
    </Wrapper>
  );
};

export default Summary;
