import React, { useEffect, useState } from "react";
import { ContainerInfo, Wrapper, Container } from "./element";
import { Select, MenuItem, FormControl, Box } from "@mui/material";
import { useSharedState } from "../../../context/SharedStateContext";
import {
  getAmenitiesSubCategoryFunction,
  getPOICategorySimulationFunction,
} from "../../../api/saga";
import { CustomTooltip } from "../../../utils/formatter";
import InfoIcon from "@mui/icons-material/Info";

const Summary = ({ setFinalDemandParameter }) => {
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
          formData.append("country", sharedValue);
          const result = await getAmenitiesSubCategoryFunction(formData);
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

  const colorRanges = [
    { color: "#989898", description: "No Amenities Gap" },
    { color: "#f6b108", description: " Low Amenities Gap" },
    { color: "#ee3d14", description: " Med. Amenities Gap " },
    { color: "#960017", description: "High Amenities Gap " },
  ];

  const InfoTooltipContent = () => {
    return (
      <div>
        <p style={{ fontWeight: "normal", textAlign: "justify" }}>
          The amenities gap is based on the number of people aged 65+ and the
          expected demand in the area, helping estimate how many amenities are
          needed. The gap is divided into four levels:
        </p>
        <ul>
          <li>No amenities gap: 1–2 additional amenities needed</li>
          <li>Low amenities gap: 3–5 additional amenities needed</li>
          <li>Med. amenities gap: 5–9 additional amenities needed</li>
          <li>High amenities gap: 10 or more additional amenities needed</li>
        </ul>
      </div>
    );
  };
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
              <MenuItem key={val.category} value={val.category}>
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
              <MenuItem key={val.value} value={val.value}>
                {formatValValue(val.value)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>

      <ContainerInfo>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <h2 style={{ marginBottom: "0px", fontSize: "24px" }}>Legend</h2>
          <CustomTooltip placement="top-start" title={<InfoTooltipContent />}>
            <Box
              sx={{
                display: "flex",
                gap: "5px",
                alignItems: "center",
                cursor: "pointer",
                color: "black",
                "&:hover": { color: "#625ADF" }, // ✅ Both icon & text change color on hover
              }}
            >
              <InfoIcon sx={{ fontSize: 20 }} />
              <p style={{ margin: 0 }}>Info</p>
            </Box>
          </CustomTooltip>
        </div>

        <Container>
          {colorRanges.map((val, index) => {
            return (
              <div className="item-color" key={index}>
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
              </div>
            );
          })}
        </Container>
      </ContainerInfo>
    </Wrapper>
  );
};

export default Summary;
