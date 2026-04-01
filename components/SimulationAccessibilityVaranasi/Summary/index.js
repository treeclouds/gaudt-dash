import Button from "@mui/material/Button";
import Skeleton from "@mui/material/Skeleton";
import { TextField, Tooltip, IconButton } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import DescriptionBox from "../descriptionBox";
import { useSharedState } from "../../../context/SharedStateContext";
import {
  ContentWrapper,
  SummaryWrapper,
  Wrapper,
  GapsChartWrapper,
  DetailChartWrapper,
} from "./element";
import { postVaranasiSimulation } from "../../../api/saga";
import { useRef } from "react";

// ============================================
// DEFAULT VALUES
// ============================================
const DEFAULT_THRESHOLDS = {
  healthcare: 500,
  safety: 1000,
  toilet: 500,
  tourism: 1000,
  parking: 500,
  publicservices: 500,
};

// ============================================
// SummaryList Component
// ============================================
const SummaryList = ({ data, value, onUpdateThreshold }) => {
  // Format number with commas
  const formatNumberWithCommas = (num) => {
    if (!num && num !== 0) return "";
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Remove commas
  const removeCommas = (str) => {
    return str.replace(/,/g, "");
  };

  const handleChange = (e) => {
    const rawValue = removeCommas(e.target.value);

    if (rawValue === "" || /^\d+$/.test(rawValue)) {
      onUpdateThreshold(data.category, parseInt(rawValue) || 0);
    }
  };

  const handleFocus = (e) => {
    e.target.select();
  };

  return (
    <SummaryWrapper currentScore={data?.score}>
      <div>
        <Image
          src={`/icons_maki/${data?.category}.svg`}
          alt="Icon"
          width={20}
          height={20}
        />
      </div>

      <div className="content">
        <div className="title-score">
          <p className="t14-regular grey">{`${data?.count} ${data?.title} ${data?.category === "publicservices" ? "(Toilet)" : ""}`}</p>
        </div>

        <hr />

        <TextField
          size="small"
          variant="outlined"
          placeholder="0"
          value={formatNumberWithCommas(value)}
          onChange={handleChange}
          onFocus={handleFocus}
          fullWidth
          InputProps={{
            sx: {
              fontSize: "0.875rem",
              "& fieldset": {
                borderColor: "rgba(0, 0, 0, 0.23)",
              },
              "&:hover fieldset": {
                borderColor: "rgba(0, 0, 0, 0.87)",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#1976d2",
              },
            },
          }}
        />
      </div>
    </SummaryWrapper>
  );
};

// ============================================
// Summary Component (Main)
// ============================================
const Summary = ({
  categoryCountryList,
  streetName,
  loadingsummaryPOI,
  summaryPOI,
  viewport,
}) => {
  const { sharedValue } = useSharedState();

  // Initialize dengan DEFAULT_THRESHOLDS
  const [thresholds, setThresholds] = useState(DEFAULT_THRESHOLDS);
  const [gaps, setGaps] = useState({});

  const skeletonData = [
    { category: "childcare_facility", icon: "school", title: "Childcare" },
    { category: "food_access", icon: "restaurant", title: "Food" },
    { category: "greenspace", icon: "park", title: "Greenspace" },
    { category: "primary_healthcare", icon: "hospital", title: "Healthcare" },
    { category: "public_transit", icon: "bus", title: "Transport" },
  ];

  const cleanSummaryPOI = Object.fromEntries(
    Object.entries(summaryPOI)
      .filter(([k, v]) => v !== null)
      .filter(([k]) => !k.startsWith("religious_")),
  );

  const filteredData = categoryCountryList
    .map((cat) => {
      const countKey = `${cat.category}_count`;
      const scoreKey = `${cat.category}_score`;

      if (
        cleanSummaryPOI[countKey] !== undefined &&
        cleanSummaryPOI[scoreKey] !== undefined
      ) {
        return {
          category: cat.category,
          title: cat.title,
          count: cleanSummaryPOI[countKey],
          score: cleanSummaryPOI[scoreKey],
        };
      }
      return null;
    })
    .filter((item) => item !== null);

  const present_poi = filteredData?.reduce((acc, val) => {
    acc[val.category] = val.count;
    return acc;
  }, {});

  // Update threshold dari child
  const handleUpdateThreshold = (category, value) => {
    setThresholds((prev) => ({
      ...prev,
      [category]: value,
    }));
  };

  // Handle Apply
  const handleApply = async () => {
    try {
      const poi_count_with_suffix = Object.fromEntries(
        Object.entries(present_poi).map(([key, value]) => [
          `${key}_count`,
          value,
        ]),
      );

      const payload = {
        city: sharedValue,
        thresholds: thresholds,
        poi_count: poi_count_with_suffix,
        population_event: cleanSummaryPOI?.population_event || 0,
      };

      const response = await postVaranasiSimulation(payload);

      if (response?.status === 200 || response?.data) {
        setGaps(response.data.gaps);
      } else {
        console.error("Unexpected response:", response);
      }
    } catch (error) {
      console.error("Error calling simulation API:", error);
    }
  };

  // RESET ke DEFAULT_THRESHOLDS tiap viewport berubah
  useEffect(() => {
    setThresholds(DEFAULT_THRESHOLDS);
    setGaps({});
  }, [viewport]);

  const hasAutoApplied = useRef(false);

  useEffect(() => {
    hasAutoApplied.current = false; // reset tiap sharedValue berubah
  }, [sharedValue]);

  useEffect(() => {
    if (sharedValue !== "ind-varanasi") return;
    if (loadingsummaryPOI) return;
    if (!summaryPOI || Object.keys(summaryPOI).length === 0) return;
    if (!categoryCountryList || categoryCountryList.length === 0) return;
    if (hasAutoApplied.current) return;

    hasAutoApplied.current = true;
    handleApply();
  }, [summaryPOI, loadingsummaryPOI, categoryCountryList, sharedValue]);

  return (
    <Wrapper>
      <DescriptionBox />
      <p className="t18-semibold">Selected Area</p>
      <div style={{ display: "flex", flexDirection: "row", gap: "0.51rem" }}>
        <Image src="/icons/anchor.svg" alt="Icon" width={15} height={15} />
        <p className="t14-bold">{streetName || "..."}</p>
      </div>
      <p className="t14-bold">General POIs within 400 m radius</p>

      <DetailChartWrapper className="detail-chart-grid">
        <div className="header">
          <div
            style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}
          >
            Population
            <Tooltip
              title="Average maximum observed population as of 26th April 2024, data source: CITYDATA.ai"
              arrow
              placement="top"
            >
              <IconButton size="small" sx={{ padding: "2px" }}>
                <InfoOutlinedIcon sx={{ fontSize: "1rem", color: "#666" }} />
              </IconButton>
            </Tooltip>
          </div>
          <div className="header-title">
            {cleanSummaryPOI.population_event || "0"}
          </div>
        </div>
      </DetailChartWrapper>

      <GapsChartWrapper>
        <div className="header">
          <div>Category</div>
          <div className="header-title">Gaps</div>
        </div>
        <hr />

        {gaps && Object.keys(gaps).length > 0
          ? Object.entries(gaps).map(([category, value], index) => {
              const numValue = parseFloat(value);
              const valueClass =
                numValue > 0
                  ? "positive"
                  : numValue < 0
                    ? "negative"
                    : "neutral";

              return (
                <div key={`gap_${category}_${index}`} className="gaps-row">
                  <div className="category-label">
                    <img
                      src={`/icons_maki/${category}.svg`}
                      alt={category}
                      onError={(e) =>
                        (e.currentTarget.src = "/icons/close.svg")
                      }
                      className="category-icon"
                    />
                    {category === "publicservices"
                      ? "Public Services"
                      : category}
                    {category === "publicservices" ? " (toilet)" : ""}
                  </div>
                  <div className={`gap-value ${valueClass}`}>
                    {numValue > 0 ? "+" : ""}
                    {numValue.toFixed(2)}
                  </div>
                </div>
              );
            })
          : categoryCountryList
              .filter((val) => val.category !== "religious")
              .map((cat, index) => (
                <div key={`gap_empty_${index}`} className="gaps-row">
                  <div className="category-label">
                    <img
                      src={`/icons_maki/${cat.category}.svg`}
                      alt={cat.category}
                      onError={(e) =>
                        (e.currentTarget.src = "/icons/close.svg")
                      }
                      className="category-icon"
                    />
                    {cat.category === "publicservices"
                      ? "Public Services"
                      : cat.category}
                    {cat.category === "publicservices" ? " (toilet)" : ""}
                  </div>
                  <div className="gap-value">----</div>
                </div>
              ))}
      </GapsChartWrapper>

      <br />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "1rem",
        }}
      >
        <p className="t14-bold" style={{ margin: 0 }}>
          Number of POIs within 400 meters
        </p>

        {loadingsummaryPOI ? (
          <Button
            variant="contained"
            color="primary"
            className="t14-semibold btnApply"
          >
            <Skeleton variant="text" width={30} />
          </Button>
        ) : (
          <Button
            variant="contained"
            color="primary"
            className="t14-semibold btnApply"
            onClick={handleApply}
          >
            Apply
          </Button>
        )}
      </div>
      <ContentWrapper>
        {!loadingsummaryPOI && filteredData?.length > 0
          ? filteredData.map((val, index) => (
              <SummaryList
                key={`${val.category}_${index}`}
                data={val}
                value={thresholds[val.category] || 0}
                onUpdateThreshold={handleUpdateThreshold}
              />
            ))
          : skeletonData.map((data, index) => (
              <SummaryWrapper key={`skeleton_${index}`}>
                <div>
                  <Image
                    src={`/icons_maki/${data.icon}.svg`}
                    alt="Icon"
                    width={20}
                    height={20}
                  />
                </div>
                <div className="content">
                  <Skeleton animation="wave" width="100%" />
                  <div className="title-score">
                    <Skeleton variant="rectangular" width={120} height={60} />
                    <Skeleton variant="circular" width={40} height={40} />
                  </div>
                </div>
              </SummaryWrapper>
            ))}
      </ContentWrapper>
    </Wrapper>
  );
};

export default Summary;
