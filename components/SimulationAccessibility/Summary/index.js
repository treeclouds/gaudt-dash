import Image from "next/image";
import React, { useEffect, useState } from "react";
import {
  ContentWrapper,
  SummaryWrapper,
  Wrapper,
  WrapperCalculation,
} from "./element";
import Button from "@mui/material/Button";

const SummaryList = ({
  miniReload,
  type,
  data,
  key,
  index,
  pinName = "...",
  setMiniReload,
  reset,
  setReset,
}) => {
  const [modifyPOI, setModifyPOI] = useState(false);
  const [value, setValue] = useState(0);

  const incrementNumber = () => {
    setMiniReload(!miniReload);
    setValue((prevNumber) => {
      const newValue = prevNumber + 1;
      updateNewScore(newValue);
      return newValue;
    });
  };

  const decreaseNumber = () => {
    setMiniReload(!miniReload);

    setValue((prevNumber) => {
      const newValue = prevNumber - 1;
      updateNewScore(newValue);
      return newValue;
    });
  };

  const editPoi = () => {
    setReset(false);
    setMiniReload(!miniReload);
    setModifyPOI(true);
    setValue(1); // Start from 1 when editing
    updateNewScore(1); // Ensure new_score is updated immediately
  };
  const updateNewScore = (newValue) => {
    if (data) {
      data.new_score = 15 * newValue;
    }
  };

  useEffect(() => {
    if (data) {
      data.new_score = 15 * value;
    }
    if (reset) {
      setValue(0);
    }
  }, [value, data, reset]);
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
            <>
              <div className="title-score">
                <p className="t14-regular grey">{`${data?.count_in_category} ${data?.category}`}</p>
                <div className="current-box t12-bold">{data.score}</div>
              </div>
              {value > 0 && (
                <div className="title-score">
                  <p className="t14-regular grey">New {value} added POI</p>
                  <div className="new-box t12-bold">{data.new_score}</div>
                </div>
              )}
            </>
          ) : (
            <p className="t14-bold">
              {data?.name ? ` ${data?.name}` : pinName}
            </p>
          )}
        </div>
        {type !== "title" && <hr />}
        <div className="title-score">
          <div>
            {type === "info" && data?.nearest && (
              <p className="t14-bold">{`Nearest: ${data.nearest}`}</p>
            )}
            {type === "info" && data?.distance && (
              <p className="t12-medium">{`${data.distance} m`}</p>
            )}
          </div>
          {type !== "title" &&
            (modifyPOI && value > 0 ? (
              <div className="modify-section">
                <span onClick={decreaseNumber}> - </span>
                <label> {value} </label>
                <span onClick={incrementNumber}> + </span>
              </div>
            ) : (
              <div>
                <button className="styled-button primary" onClick={editPoi}>
                  +
                </button>
              </div>
            ))}
        </div>
      </div>
    </SummaryWrapper>
  );
};

const Summary = ({ poiData, setTime }) => {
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
  const [tempData, setTempData] = useState(dummyObject);
  const [miniReload, setMiniReload] = useState(true);
  const [totalNewScore, setTotalNewScore] = useState(0);
  const [totalNewPoi, setTotalNewPoi] = useState(0);
  const [reset, setReset] = useState(false);

  const propsObjectReset = {
    reset: reset,
    setReset: setReset,
  };

  useEffect(() => {
    const count = tempData.reduce((total, item) => total + item.new_score, 0);
    const newPoi = count / 15;
    setTotalNewScore(count);
    setTotalNewPoi(newPoi);
  }, [miniReload]);

  const handleReset = () => {
    setTempData(dummyObject);
    setReset(true);
    setTotalNewScore(0);
    setTotalNewPoi(0);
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
            <label className="grey t12-medium ">{totalNewPoi} added POI</label>
          </div>
          <div className="t14-bold new-box">{totalNewScore}</div>
        </div>
      </WrapperCalculation>

      <hr />

      <p className="t14-bold">POIs within 800 m radius</p>
      <div className="reset-section">
        <span className="t12-regular">Click “Reset” to cancel simulation</span>

        <div className="t14-semibold reset-btn" onClick={handleReset}>
          Reset
        </div>
      </div>

      <ContentWrapper>
        {tempData &&
          tempData?.map((val, index) => {
            return (
              <React.Fragment key={index}>
                <SummaryList
                  miniReload={miniReload}
                  setMiniReload={setMiniReload}
                  tempData={tempData}
                  data={val}
                  index={index}
                  type="info"
                  {...propsObjectReset}
                />
              </React.Fragment>
            );
          })}
      </ContentWrapper>
    </Wrapper>
  );
};

export default Summary;
