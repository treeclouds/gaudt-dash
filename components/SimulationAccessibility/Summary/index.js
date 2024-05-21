import Image from "next/image";
import React, { useEffect, useState } from "react";
import { getWalkScoreFunction } from "../../../api/saga";
import {
  ContentWrapper,
  FinalWrapper,
  SummaryWrapper,
  WalkScoreWrapper,
  Wrapper,
  WrapperCalculation,
} from "./element";
import ReactEcharts from "echarts-for-react";
import Switch from "@mui/material/Switch";

const SummaryList = ({
  display = "appear",
  type,
  data,
  key,
  pinName = "...",
  setTime,
  viewport,
  poiData,
}) => {
  const [modifyPOI, setModifyPOI] = useState(false);
  const [value, setValue] = useState(1);

  const decreaseNumber = () => {
    setValue((prevNumber) => prevNumber - 1);
  };

  const incrementNumber = () => {
    setValue((prevNumber) => prevNumber + 1);
  };

  return (
    <SummaryWrapper id={key} style={type === "title" ? { border: "none" } : {}}>
      <div>
        {data?.category || data?.maki ? (
          <Image
            src={`/icons_maki/${data?.maki}.svg`}
            alt="Icon"
            width={20}
            height={20}
          />
        ) : (
          <Image src="/icons/anchor.svg" alt="Icon" width={15} height={15} />
        )}
      </div>
      <div className="content">
        <div>
          {data?.category ? (
            <div className="title-score">
              <p className="t14-regular grey">{`${data?.count_in_category} ${data?.category}`}</p>
              <div className="current-box t12-bold">{data.score}</div>
            </div>
          ) : (
            <p className="t14-bold">
              {data?.name ? ` ${data?.name}` : pinName}
            </p>
          )}
        </div>
        <hr />
        <div className="title-score">
          <div>
            {type === "info" && data?.nearest && (
              <p className="t14-bold">{`Nearest: ${data.nearest}`}</p>
            )}
            {type === "info" && data?.distance && (
              <p className="t12-medium">{`${data.distance} m`}</p>
            )}
          </div>
          {modifyPOI ? (
            <div className="modify-section">
              <span onClick={decreaseNumber}> - </span>
              <label> {value} </label>
              <span onClick={incrementNumber}> + </span>
            </div>
          ) : (
            <div>
              <button
                className="styled-button primary"
                onClick={() => setModifyPOI(true)}
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </SummaryWrapper>
  );
};

const Summary = ({
  poiData,
  time,
  value,
  customTimeChecked,
  setTime,
  buildingCategoryAccepted,
  viewport,
}) => {
  const customCategoryOrder = [
    "Airport",
    "Mall",
    "Hospital",
    "University",
    "College",
    "School",
    "Kindergarten",
    "Commercial Area",
    "Convenience Store",
    "Marketplace",
    "Park",
    "Playground",
    "Pitch",
    "Car Parking",
    "Church",
    "Place of Worship",
    "Buddhist Temple",
    "Mosque",
    "Clinic",
    "Dentist",
    "Pharmacy",
    "Hotel",
    "Bakery",
    "Restaurant",
    "Cafe",
    "Gas Station",
    "Fire Station",
  ];

  const dummyObject = [
    {
      category: "Health Care",
      count_in_category: 14,
      distance: 200,
      maki: "hospital",
      nearest: "Superindo Kebayoran Lama",
      traveltime: "< 12 mins",
      score: 45,
      new_score: 0,
    },
    {
      category: "Recreation",
      count_in_category: 10,
      distance: 150,
      maki: "park",
      nearest: "Gandaria City Mall",
      traveltime: "< 10 mins",
      score: 30,
      new_score: 0,
    },
    {
      category: "Shopping",
      count_in_category: 8,
      distance: 250,
      maki: "shop",
      nearest: "Pondok Indah Mall",
      traveltime: "< 15 mins",
      score: 30,
      new_score: 0,
    },
    {
      category: "Education",
      count_in_category: 5,
      distance: 300,
      maki: "school",
      nearest: "Al-Azhar School",
      traveltime: "< 20 mins",
      score: 30,
      new_score: 0,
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

  const label = { inputProps: { "aria-label": "Size switch demo" } };
  const [switching, setSwitching] = useState(true);

  const handleSwitchChange = (event) => {
    setSwitching(event.target.checked);
  };
  return (
    <Wrapper>
      <p className="t18-semibold">Selected Area </p>
      <SummaryList
        display="hidden"
        pinName={poiData?.metadata?.placename?.text}
        setTime={setTime}
        type="title"
      />

      <p className="t14-regular">
        Transportation costs are considered affordable if they are 15% or less
        of household income, or $9,258/yr for the Regional Typical Household. In
        this location, estimated driving costs for this household are
        $15,419/yr.
      </p>

      <hr />
      <p className="t16-semibold">Accessibility Score</p>

      <WrapperCalculation>
        <div className="current-total">
          <div>
            <label className="t14-regular">Current</label>
            <br />
            <label className="grey t12-medium ">7 exisiting POI</label>
          </div>
          <div className="t14-bold current-box">45</div>
        </div>
        <div className="new-total">
          <div>
            <label className="primary t14-regular">New</label>
            <br />
            <label className="grey t12-medium ">3 added POI</label>
          </div>
          <div className="t14-bold new-box">65</div>
        </div>
      </WrapperCalculation>

      <hr />

      <p className="t14-bold">POIs within 800 m radius</p>
      <span className="t12-regular">Click “Reset” to cancel simulation</span>
      {/* <ContentWrapper>
        {poiData?.dataset?.source?.length === 0 ? (
          <div>No data to show</div>
        ) : (
          poiData?.dataset?.source
            ?.filter((item) => {
              if (buildingCategoryAccepted?.length === 0) {
                return true;
              } else {
                return buildingCategoryAccepted.includes(item.category);
              }
            })
            .sort((a, b) => {
              const indexA = customCategoryOrder.indexOf(a.category);
              const indexB = customCategoryOrder.indexOf(b.category);

              if (indexA !== -1 && indexB !== -1) {
                return indexA - indexB;
              }

              if (indexA !== -1) {
                return -1;
              }
              if (indexB !== -1) {
                return 1;
              }

              return 0;
            })
            .map((val, index) => {
              return (
                <React.Fragment key={index}>
                  <SummaryList data={val} type="info" />
                </React.Fragment>
              );
            })
        )}
      </ContentWrapper> */}
      {/* --- dummy ---- */}

      <ContentWrapper>
        {tempData &&
          tempData?.map((val, index) => {
            return (
              <React.Fragment key={index}>
                <SummaryList data={val} type="info" />
              </React.Fragment>
            );
          })}
      </ContentWrapper>
    </Wrapper>
  );
};

export default Summary;
