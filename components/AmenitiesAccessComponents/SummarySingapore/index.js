import Image from "next/image";
import React, { useEffect, useState } from "react";
import {
  getSummaryDetailNewGoodCityFunction,
} from "../../../api/saga";
import {
  SummaryWrapper,
  WalkScoreWrapper,
  Wrapper,
} from "./element";
import ReactEcharts from "echarts-for-react";
import { useSharedState } from "../../../context/SharedStateContext";
import ElderlyIcon from "@mui/icons-material/Elderly";
const Summary = ({ globalAreaA, globalAreaB }) => {
  const { sharedValue, cityDetail } = useSharedState();

  const data = [
    { name: "Healthcare", max: 100, value: 50 },
    { name: "Community", max: 100, value: 50 },
    { name: "HealthyFood", max: 100, value: 50 },
    { name: "Greenspace", max: 100, value: 50 },
    { name: "Safety", max: 100, value: 50 },
    { name: "Transport", max: 100, value: 50 },
    { name: "Education", max: 100, value: 50 },
  ];

  const [dataA, setDataA] = useState(null);
  const indicatorNames = data?.map((item) => item.name);
  const indicatorValues = data?.map((item) => item.value);

  const optionsRadar = {
    tooltip: {
      trigger: "item", // Trigger the tooltip for individual items
      position: function (point, params, dom, rect, size) {
        const { viewSize, contentSize } = size;

        // Calculate the tooltip position to be at the center top
        const tooltipX = (viewSize[0] - contentSize[0]) / 2; // Center horizontally
        const tooltipY = 10 - contentSize[1] * 0.8; // Position 10px from the top of the chart

        return [tooltipX, tooltipY];
      },
      extraCssText: "z-index: 10001;", // Ensure the z-index is high
    },
    radar: {
      radius: "50%",
      shape: "polygon", // Shape of the radar
      indicator: indicatorNames?.map((name) => ({ name, max: 100 })), // Radar indicators
    },
    series: [
      {
        type: "radar",
        data: [
          {
            value: indicatorValues && indicatorValues, // Radar chart values
            name: "Area 1", // Series name
            areaStyle: {
              color: "rgba(255, 0, 0, 0.3)", // Updated area fill color (red with transparency)
            },
            lineStyle: {
              width: 1, // Line width
            },
            itemStyle: {
              color: "rgba(255, 0, 0, 1)", // Color of the symbol (dot)
            },
          },
          {
            itemStyle: {
              color: "rgb(0, 0, 255)", // Color of the symbol (dot)
            },
            value: [40, 40, 40, 40, 40, 40, 40], // Radar chart values
            name: "Area 2", // Series name
            areaStyle: {
              color: "rgba(0, 128, 255, 0.3)", // Area fill color
            },
            lineStyle: {
              width: 1, // Line width
            },
          },
        ],
      },
    ],
  };

  const [radarDataA, setRadarDataA] = useState(optionsRadar);

  const [dataB, setDataB] = useState(null);

  const [loading, setLoading] = useState(false);
  const [loadingB, setLoadingB] = useState(false);

  useEffect(() => {
    setLoading(true);
    let nameA =
      globalAreaA.ntaname || globalAreaA.name || globalAreaA.SUBZONE_N || "";

    console.log("nameA", nameA);

    const SummaryDetail = async function () {
      try {
        const result = await getSummaryDetailNewGoodCityFunction(
          nameA,
          sharedValue
        );
        if (result.status === 200) {
          const keys = [
            "health_social_service_score",
            "community_support_score",
            "healthy_food_score",
            "greenspace_score",
            "community_safety_score",
            "public_transit_score",
            "education_health_literature_score",
          ];
          let res = keys.map((key) => ({
            value: result.data[key],
            name: key,
          }));
          const indicatorValues = res?.map((item) => item.value);
          const indicatorNames = res?.map((item) => item.name);

          const updatedOptionsRadar = {
            ...radarDataA,

            series: [
              {
                ...radarDataA.series[0],
                data: [
                  {
                    ...radarDataA.series[0].data[0],
                    name: nameA,
                    value: indicatorValues && indicatorValues, // New value for the second data object
                  },
                  {
                    ...radarDataA.series[0].data[1],
                  },
                ],
              },
            ],
          };
          setRadarDataA(updatedOptionsRadar);
          setDataA(result.data);
          setLoading(false);
        }
      } catch (error) {
        console.error("Error fetching GeoJSON data:", error);
      }
    };

    SummaryDetail();
  }, [globalAreaA]);

  useEffect(() => {
    setLoadingB(true);

    let nameB =
      globalAreaB.ntaname || globalAreaB.name || globalAreaB.SUBZONE_N || "";

    const SummaryDetail = async function () {
      try {
        const result = await getSummaryDetailNewGoodCityFunction(
          nameB,
          sharedValue
        );
        if (result.status === 200) {
          const keys = [
            "health_social_service_score",
            "community_support_score",
            "healthy_food_score",
            "greenspace_score",
            "community_safety_score",
            "public_transit_score",
            "education_health_literature_score",
          ];

          let res = keys.map((key) => ({
            value: result.data[key],
            name: key,
          }));

          const indicatorValues = res?.map((item) => item.value);
          const indicatorNames = res?.map((item) => item.name);

          const updatedOptionsRadar = {
            ...radarDataA,

            series: [
              {
                ...radarDataA.series[0],
                data: [
                  {
                    ...radarDataA.series[0].data[0],
                  },
                  {
                    ...radarDataA.series[0].data[1],
                    name: nameB,
                    value: indicatorValues && indicatorValues, // New value for the second data object
                  },
                ],
              },
            ],
          };

          setRadarDataA(updatedOptionsRadar);
          setDataB(result.data);
          setLoadingB(false);
        }
      } catch (error) {
        console.error("Error fetching GeoJSON data:", error);
      }
    };

    SummaryDetail();
  }, [globalAreaB]);

  const truncateName = (name, maxLength = 27) => {
    if (name && name.length > maxLength) {
      return name.slice(0, maxLength) + "...";
    }
    return name;
  };

  const formatNumber = (number) => {
    if (number !== undefined && number !== null) {
      return number.toLocaleString();
    }
    return number;
  };

  const comparismRender = () => {
    let primaryHealthcare_scoreA = dataA?.health_social_service_score;
    let primaryHealthcare_scoreB = dataB?.health_social_service_score;
    let publicScoreA = dataA?.public_transit_score;
    let publicScoreB = dataB?.public_transit_score;

    let populationA = dataA?.population;
    let populationB = dataB?.population;

    let elderlyA = dataA?.population_65_plus;
    let elderlyB = dataB?.population_65_plus;

    let totalScoreA = dataA?.total_score;
    let totalScoreB = dataB?.total_score;

    let nameA = dataA?.name;
    let nameB = dataB?.name;

    const compareScores = (scoreA, scoreB, category) => {
      if (nameA && nameB) {
        if (scoreA > scoreB) {
          return (
            <label className="t14-regular">
              The current {category} in {nameA} (<b>{scoreA}</b>) is{" "}
              <b>higher</b> than in {nameB} (<b>{scoreB}</b>).
            </label>
          );
        } else if (scoreA < scoreB) {
          return (
            <label className="t14-regular">
              The current {category} in {nameA} (<b>{scoreA}</b>) is{" "}
              <b>lower</b> than in {nameB} (<b>{scoreB}</b>).
            </label>
          );
        } else {
          return (
            <label className="t14-regular">
              The current {category} in {nameA} (<b>{scoreA}</b>) is equal to{" "}
              {nameB} (<b>{scoreB}</b>).
            </label>
          );
        }
      } else if (nameA) {
        return (
          <label className="t14-regular">
            The current {category} score in {nameA} is <b>{scoreA}</b>.
          </label>
        );
      } else if (nameB) {
        return (
          <label className="t14-regular">
            The current {category} score in {nameB} is <b>{scoreB}</b>.
          </label>
        );
      } else {
        return <p className="t14-regular">No data available for {category}.</p>;
      }
    };

    return (
      <div>
        {compareScores(populationA, populationB, "Total population")}
        <span>and</span>
        {compareScores(
          elderlyA,
          elderlyB,
          "Population elderly above 65 years old"
        )}
        <span>therefore,</span>
        {compareScores(totalScoreA, totalScoreB, "Total score")}
      </div>
    );
  };

  return (
    <Wrapper>
      <p className="t18-semibold">Selected Area </p>
      <div className="destination-section">
        <SummaryWrapper>
          <div className="red-dot"></div>
          {loading || dataA === null ? (
            <div className="content">
              <p className="t14-semibold">...</p>
            </div>
          ) : (
            <div className="content">
              <div className="t14-semibold title-content">
                {truncateName(dataA?.name) || "-"}
              </div>
              <div className="sub-content">
                <img
                  src={"/icons/newgoodcity/location-icon.svg"}
                  alt="accessibility-icon"
                />
                <p>{dataA?.district || "0"}</p>
              </div>
              <div className="sub-content">
                <img
                  src={"/icons/newgoodcity/population-icon.svg"}
                  alt="accessibility-icon"
                />
                <p style={{ whiteSpace: "nowrap" }}>
                  {formatNumber(dataA?.population) || "0"} people
                </p>
              </div>
              <div className="sub-content">
                <ElderlyIcon fontSize="small" />
                <p style={{ whiteSpace: "nowrap" }}>
                  {formatNumber(dataA?.population_65_plus) || "0"} people
                </p>
              </div>
              <div className="sub-content">
                <img
                  src={"/icons/newgoodcity/area-icon.svg"}
                  alt="accessibility-icon"
                />{" "}
                <p>
                  {" "}
                  {dataA?.area_km2 || "0"} km<sup>2</sup>
                </p>
              </div>
            </div>
          )}
        </SummaryWrapper>
        <SummaryWrapper>
          <div className="blue-dot"></div>
          {loadingB || dataB === null ? (
            <div className="content">
              <p className="t14-semibold">...</p>
            </div>
          ) : (
            <div className="content">
              <div className="t14-semibold title-content">
                {truncateName(dataB?.name) || "-"}
              </div>
              <div className="sub-content">
                <img
                  src={"/icons/newgoodcity/location-icon.svg"}
                  alt="accessibility-icon"
                />
                <p>{dataB?.district || "0"}</p>
              </div>
              <div className="sub-content">
                <img
                  src={"/icons/newgoodcity/population-icon.svg"}
                  alt="accessibility-icon"
                />{" "}
                <p style={{ whiteSpace: "nowrap" }}>
                  {" "}
                  {formatNumber(dataB?.population) || "0"} people
                </p>
              </div>
              <div className="sub-content">
                <ElderlyIcon fontSize="small" />
                <p style={{ whiteSpace: "nowrap" }}>
                  {formatNumber(dataB?.population_65_plus) || "0"} people
                </p>
              </div>
              <div className="sub-content">
                <img
                  src={"/icons/newgoodcity/area-icon.svg"}
                  alt="accessibility-icon"
                />{" "}
                <p>
                  {" "}
                  {dataB?.area_km2 || "0"} km<sup>2</sup>
                </p>
              </div>
            </div>
          )}
        </SummaryWrapper>
      </div>

      <br />
      {comparismRender()}

      <br />

      <p className="t18-semibold">Amenities Access Score </p>
      <WalkScoreWrapper>
        <div className="score-wrapper">
          <div className="location-wrapper">
            <div className="red-dot"></div>
            <div className="location-section t14-semibold">
              {truncateName(dataA?.name, 15) || "-"}
            </div>
            <div className="separator"></div>
            <div className="t16-semibold">{dataA?.average_score || 0}</div>
          </div>
          <br />
          <div className="location-wrapper">
            <div className="blue-dot"></div>
            <div className="location-section t14-semibold">
              {truncateName(dataB?.name, 15) || "-"}
            </div>
            <div className="separator"></div>
            <div className="t16-semibold">{dataB?.average_score || 0}</div>
          </div>
        </div>
        <ReactEcharts
          option={radarDataA}
          style={{ height: "550px", width: "100%", margin: " -120px 0" }}
          opts={{ renderer: "svg" }}
          notMerge={true}
        />
      </WalkScoreWrapper>
    </Wrapper>
  );
};

export default Summary;
