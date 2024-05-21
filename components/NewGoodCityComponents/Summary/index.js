import Image from "next/image";
import React, { useEffect, useState } from "react";
import { getWalkScoreFunction } from "../../../api/saga";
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

const Summary = ({
  searching,
  resultDataSearch,
  resultDataSearchB,
  viewport,
}) => {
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
    { value: 100, name: "Public Space", icon: "/icons/circleblue.svg" },
    { value: 50, name: "Shopping", icon: "/icons/co2.svg" },
    { value: 70, name: "School", icon: "/icons/co2.svg" },
    { value: 69, name: "Transit", icon: "/icons/co2.svg" },
    { value: 80, name: "Gas Station", icon: "/icons/co2.svg" },
    { value: 50, name: "Entertainment", icon: "/icons/co2.svg" },
    { value: 70, name: "Housing", icon: "/icons/co2.svg" },
    { value: 49, name: "Hospital", icon: "/icons/co2.svg" },
  ];

  const indicatorNames = data.map((item) => item.name);
  const indicatorValues = data.map((item) => item.value);
  const maxValue = Math.max(...indicatorValues);
  const optionsRadar = {
    tooltip: {},
    radar: {
      radius: "55%",
      shape: "polygon", // Shape of the radar
      indicator: indicatorNames.map((name) => ({ name, max: maxValue })), // Radar indicators
    },
    series: [
      {
        type: "radar",
        data: [
          {
            value: indicatorValues, // Radar chart values
            name: "Value", // Series name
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
  // Calculate angles for each category
  const total = data.reduce((acc, cur) => acc + cur.value, 0);
  const angles = data.map((item) => (item.value / total) * 360);
  const getColorByValue = (value) => {
    if (value > 60) {
      return "#625ADF";
    } else if (value <= 60 && value > 30) {
      return "#D0CDF5";
    } else {
      return "#EFEEFC";
    }
  };

  const options = {
    series: [
      {
        type: "pie",
        radius: ["15%", "60%"],
        roseType: "area",
        label: {
          show: true,
          position: "outside",
        },
        data: data.map((item) => ({
          value: item.value,
          name: item.name,
          itemStyle: {
            color: getColorByValue(item.value),
          },
        })),
      },
    ],
    tooltip: {
      trigger: "item", // Show tooltip on hover over chart elements
      formatter: "{b}: {c}", // Format tooltip content (b: category name, c: value)
    },
  };

  const [walkScore, setWalkScore] = useState(null);
  const [level, setLevel] = useState("main");
  const [tempName, setTempName] = useState("");
  const [tempData, setTempData] = useState(dummyObject);

  const HandleDisplayDeepestCategory = (targetName) => {
    let obj = tempData.find((obj) => obj.name === targetName);
    setTempData(obj.last_category);
    setLevel("last");
  };

  const handleReturn = () => {
    setTempData(dummyObject);
    setLevel("main");
  };

  const HandleDisplaySubCategory = (targetName) => {
    setTempName(targetName);
    let obj = dummyObject.find((obj) => obj.name === targetName);
    setTempData(obj.sub_category);
    setLevel("sub");
  };

  const handleReturnSub = () => {
    setLevel("sub");
    let obj = dummyObject.find((obj) => obj.name === tempName);
    setTempData(obj.sub_category);
  };
  useEffect(() => {
    const WalkingScore = async function () {
      const lat = viewport.latitude;
      const lon = viewport.longitude;
      const address = searching;
      const apiKey = "db804b6a2cd7716ba5d698df7ff8dff8";
      const result = await getWalkScoreFunction(lat, lon, address, apiKey);

      if (result.status === 200) {
        setWalkScore(result.data);
      }

      return result;
    };
    WalkingScore();
  }, [viewport]);
  const label = { inputProps: { "aria-label": "Size switch demo" } };
  const [switching, setSwitching] = useState(true);

  const handleSwitchChange = (event) => {
    setSwitching(event.target.checked);
  };
  return (
    <Wrapper>
      <p className="t18-semibold">Selected Area </p>
      <div className="destionation-section">
        <SummaryWrapper>
          <div className="red-dot"></div>
          <div className="content">
            <p className="t14-semibold">{resultDataSearch?.location || "-"}</p>
            <p>width: 800m </p>
          </div>
        </SummaryWrapper>
        <div className="grey-line"></div>
        <SummaryWrapper>
          <div className="blue-dot"></div>
          <div className="content">
            <p className="t14-semibold">{resultDataSearchB?.location || "-"}</p>
            <p>width: 800m </p>
          </div>
        </SummaryWrapper>
      </div>
      <br />
      <div className="t14-regular">
        Transportation costs are considered affordable if they are 15% or less
        of household income, or $9,258/yr for the Regional Typical Household. In
        this location, estimated driving costs for this household are
        $15,419/yr.
      </div>
      <br />
      <p className="t18-semibold">Walk score</p>
      <WalkScoreWrapper>
        <div className="row">
          <div className="cell">
            <p className="t14-bold avatar-section">Walk</p>
            <p className="score-section t18-bold">
              {resultDataSearch?.greenspace_score || 0}
            </p>
          </div>
          <div className="cell">
            <p className="t14-bold avatar-section">Transit</p>
            <p className="score-section t18-bold">
              {resultDataSearch?.public_transit_score || 0}
            </p>
          </div>
          <div className="cell">
            <p className="t14-bold avatar-section">Total</p>
            <p className="score-section t18-bold">
              {resultDataSearch?.total_score || 0}
            </p>
          </div>
        </div>
      </WalkScoreWrapper>
      <hr />

      <p className="t14-semibold">Score </p>
      <WalkScoreWrapper>
        <br />
        <div className="location-wrapper">
          <div className="location-section">
            <span className="red-dot"></span>
            <p className="t14-semibold">{resultDataSearch?.location || "-"}</p>
          </div>
          <div>
            <p className="t16-semibold">
              {" "}
              {resultDataSearch?.total_score || 0}
            </p>
          </div>
        </div>
        <div className="location-wrapper">
          <div className="location-section">
            <span className="blue-dot"></span>
            <p className="t14-semibold">{resultDataSearchB?.location || "-"}</p>
          </div>
          <div>
            <p className="t16-semibold">
              {resultDataSearchB?.total_score || 0}
            </p>
          </div>
        </div>

        <hr
          style={{
            border: "none",
            borderTop: "1px dotted black",
          }}
        />
        <span> {!switching ? "Radar Chart" : "Nightingale Chart"} </span>
        <Switch {...label} onChange={handleSwitchChange} defaultChecked />
        <ReactEcharts
          option={switching ? options : optionsRadar}
          style={{ height: "400px", width: "100%" }}
          opts={{ renderer: "svg" }}
          notMerge={true}
        />
      </WalkScoreWrapper>
    </Wrapper>
  );
};

export default Summary;
