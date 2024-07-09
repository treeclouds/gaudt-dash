import Image from "next/image";
import React, { useEffect, useState } from "react";
import {
  getSummaryDetailNewGoodCityFunction,
  getWalkScoreFunction,
} from "../../../api/saga";
import {
  ContentWrapper,
  FinalWrapper,
  SummaryWrapper,
  WalkScoreWrapper,
  Wrapper,
} from "./element";
import ReactEcharts from "echarts-for-react";
import Switch from "@mui/material/Switch";

const SummaryList = ({ type, key, searching }) => {
  return (
    <SummaryWrapper id={key} style={type === "title" ? { border: "none" } : {}}>
      <div>
        <Image src="/icons/anchor.svg" alt="Icon" width={15} height={15} />
      </div>
      <div className="content">
        <p>{searching || "-"}</p>
      </div>
    </SummaryWrapper>
  );
};

const LastCategoryList = ({ data, key }) => {
  return (
    <FinalWrapper id={key}>
      <label className="t14-bold"> {data?.name} </label>
      <label className="t12-medium">
        Distance: <b>{data?.distance} m</b>{" "}
      </label>
    </FinalWrapper>
  );
};

const Summary = ({ globalAreaA, globalAreaB }) => {
  const dummyObject = [
    {
      category: "Health Care",
      count_in_category: 14,
      distance: 12.1,
      maki: "hospital", // Corrected from "hospital" to "health"
      name: "Superindo Kebayoran Lama",
      traveltime: "< 12 mins",
      sub_category: [
        {
          name: "Public Hospital",
          category: "Health Care",
          distance: 10.1,
          maki: "hospital", // Corrected from "hospital" to "health"
          traveltime: "< 12 mins",
          count_in_category: 2,
          last_category: [
            {
              name: "Hospital A",
              distance: 10.1,
            },
            {
              name: "Hospital B",
              distance: 10.1,
            },
          ],
        },
        {
          name: "Private Hospital",
          category: "Health Care",
          distance: 20.1,
          maki: "hospital", // Corrected from "hospital" to "health"
          traveltime: "< 12 mins",
          count_in_category: 3,
          last_category: [
            {
              name: "Private Hospital C",
              distance: 10.1,
            },
            {
              name: "Private Hospital D",
              distance: 10.1,
            },
            {
              name: "Private Hospital E",
              distance: 10.1,
            },
          ],
        },
      ],
    },
    {
      category: "Park",
      count_in_category: 5,
      distance: 8.2,
      maki: "park",
      name: "Random Park",
      traveltime: "< 10 mins",
      sub_category: [
        {
          category: "Park",
          name: "Central Park",
          distance: 6.5,
          maki: "park",
          traveltime: "< 8 mins",
          count_in_category: 2,
          last_category: [
            {
              name: "Central Park A",
              distance: 6.5,
            },
            {
              name: "Central Park B",
              distance: 7.3,
            },
          ],
        },
      ],
    },
    {
      category: "Shopping Mall",
      count_in_category: 20,
      distance: 15.4,
      maki: "shop", // Corrected from "shop" to "shopping"
      name: "Random Shopping Mall",
      traveltime: "< 20 mins",
      sub_category: [
        {
          category: "Shopping Mall",
          name: "Mall XYZ",
          distance: 12.6,
          maki: "shop", // Corrected from "shop" to "shopping"
          traveltime: "< 15 mins",
          count_in_category: 2,
          last_category: [
            {
              name: "Mall XYZ",
              distance: 12.6,
            },
            {
              name: "Mall ABC",
              distance: 14.3,
            },
          ],
        },
      ],
    },
  ];

  const data = [
    { name: "Primary Healthcare", max: 100, value: 50 },
    { name: "Sports Recreation", max: 100, value: 50 },
    { name: "Greenspace", max: 100, value: 50 },
    { name: "Community Center", max: 100, value: 50 },
    { name: "Public Transit", max: 100, value: 50 },
    { name: "Childcare Facility", max: 100, value: 50 },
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
      radius: "55%",
      shape: "polygon", // Shape of the radar
      indicator: indicatorNames?.map((name) => ({ name, max: 80 })), // Radar indicators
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
            value: [40, 40, 40, 40, 40, 40], // Radar chart values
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
    let nameA = globalAreaA.ntaname || globalAreaA.name || "";

    const SummaryDetail = async function () {
      try {
        const result = await getSummaryDetailNewGoodCityFunction(nameA);
        if (result.status === 200) {
          const keys = [
            "primary_healthcare_score",
            "sports_recreation_score",
            "greenspace_score",
            "community_center_score",
            "public_transit_score",
            "childcare_facility_score",
          ];

          let res = keys.map((key) => ({
            value: result.data[key],
            name: key,
          }));
          const indicatorValues = res?.map((item) => item.value);
          const indicatorNames = res?.map((item) => item.name);
          console.log("indicatorNames", indicatorNames);
          const updatedOptionsRadar = {
            ...radarDataA,

            series: [
              {
                ...radarDataA.series[0],
                data: [
                  {
                    ...radarDataA.series[0].data[0],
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

    let nameB = globalAreaB.ntaname || globalAreaB.name || "";

    const SummaryDetail = async function () {
      try {
        const result = await getSummaryDetailNewGoodCityFunction(nameB);
        if (result.status === 200) {
          const keys = [
            "primary_healthcare_score",
            "sports_recreation_score",
            "greenspace_score",
            "community_center_score",
            "public_transit_score",
            "childcare_facility_score",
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

  const renderJsx = () => {
    let healthScoreA = dataA?.primary_healthcare_score || "none";
    let healthScoreB = dataB?.primary_healthcare_score || "none";

    let transitScoreA = dataA?.public_transit_score || "none";
    let transitScoreB = dataB?.public_transit_score || "none";

    let areaNameA = dataA?.name;
    let areaNameB = dataB?.name;

    if (healthScoreA === "none" && healthScoreB === "none") {
      return <p>...</p>;
    } else if (healthScoreA !== "none" && healthScoreB === "none") {
      return (
        <p>
          The primary healthcare score is <strong>({healthScoreA})</strong>.
          Meanwhile, the public transit score is{" "}
          <strong>({transitScoreA})</strong>, at <strong>{areaNameA}</strong>.
        </p>
      );
    } else if (healthScoreB !== "none" && healthScoreA === "none") {
      return (
        <p>
          The primary healthcare score is <strong>({healthScoreB})</strong>.
          Meanwhile, the public transit score is{" "}
          <strong>({transitScoreB})</strong>, at <strong>{areaNameB}</strong>.
        </p>
      );
    } else {
      let healthComparison = healthScoreA > healthScoreB ? "higher" : "lower";
      let transitComparison =
        transitScoreA > transitScoreB ? "higher" : "lower";

      return (
        <p>
          The primary healthcare score for <strong>{areaNameA}</strong>{" "}
          <strong>({healthScoreA})</strong> is{" "}
          <strong>{healthComparison}</strong> than <strong>{areaNameB}</strong>{" "}
          <strong>({healthScoreB})</strong>. The public transit score for{" "}
          <strong>{areaNameA}</strong> <strong>({transitScoreA})</strong> is{" "}
          <strong>{transitComparison}</strong> than <strong>{areaNameB}</strong>{" "}
          <strong>({transitScoreB})</strong>.
        </p>
      );
    }
  };

  return (
    <Wrapper>
      <p className="t18-semibold">Selected Area </p>
      <div className="destionation-section">
        <SummaryWrapper>
          <div className="red-dot"></div>
          {loading || dataA === null ? (
            <div className="content">
              <p className="t14-semibold">...</p>
            </div>
          ) : (
            <div className="content">
              <p className="t14-semibold">{dataA?.name || "-"}</p>
              <p>District name: {dataA?.district || "0"}</p>
              <p>Population: {dataA?.population || "0"}</p>
              <p>
                Area size: {dataA?.area_km2 || "0"} km<sup>2</sup>
              </p>
            </div>
          )}
        </SummaryWrapper>
        <div className="grey-line"></div>
        <SummaryWrapper>
          <div className="blue-dot"></div>
          {loadingB || dataB === null ? (
            <div className="content">
              <p className="t14-semibold">...</p>
            </div>
          ) : (
            <div className="content">
              <p className="t14-semibold"> {dataB?.name || "-"}</p>
              <p>District name: {dataB?.district || "0"}</p>
              <p>Population: {dataB?.population || "0"}</p>
              <p>
                Area size: {dataB?.area_km2 || "0"} km<sup>2</sup>
              </p>
            </div>
          )}
        </SummaryWrapper>
      </div>
      <br />
      <div className="t14-regular">{renderJsx()}</div>
      <br />

      <p className="t18-semibold">Score </p>
      <WalkScoreWrapper>
        <br />
        <div className="location-wrapper">
          <div className="location-section">
            <div className="red-dot"></div>
            <p className="t14-semibold">{dataA?.name || "-"}</p>
          </div>
          <div>
            <p className="t16-semibold">{dataA?.average_score || 0}</p>
          </div>
        </div>
        <div className="location-wrapper">
          <div className="location-section">
            <div className="blue-dot"></div>
            <p className="t14-semibold">{dataB?.name || "-"}</p>
          </div>
          <div>
            <p className="t16-semibold">{dataB?.average_score || 0}</p>
          </div>
        </div>

        <hr
          style={{
            border: "none",
            borderTop: "1px dotted black",
          }}
        />

        <ReactEcharts
          option={radarDataA}
          style={{ height: "250px", width: "100%" }}
          opts={{ renderer: "svg" }}
          notMerge={true}
        />
      </WalkScoreWrapper>
    </Wrapper>
  );
};

export default Summary;
