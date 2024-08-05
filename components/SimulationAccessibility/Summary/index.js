import Image from "next/image";
import React, { useEffect, useState, useRef } from "react";
import {
  ContentWrapper,
  SummaryWrapper,
  Wrapper,
  WrapperCalculation,
} from "./element";
import Button from "@mui/material/Button";
import { StyledSelect } from "../element";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import ListItemText from "@mui/material/ListItemText";
import MenuItem from "@mui/material/MenuItem";
import Skeleton from "@mui/material/Skeleton";
import Box from "@mui/material/Box";

import {
  getPOICategorySimulationFunction,
  postSimulationFunction,
} from "../../../api/saga";
import { LoadingScreen } from "../..";
const SummaryList = ({
  miniReload,
  type,
  data,
  key,
  summaryPOI,
  setMiniReload,
  setTotalNewScore,
  generateValueProps,
  setNewPOI,
  newPOI,
  applyFilter,
  reset,
  setTotalUpdatePOI,
}) => {
  const [modifyPOI, setModifyPOI] = useState(false);
  const [value, setValue] = useState(0);
  const [newSummaryPOI, setNewSummaryPOI] = useState([]);
  const { generateValue, setGenerateValue } = generateValueProps;

  const incrementNumber = (category) => {
    setMiniReload(!miniReload);
    if (value < 10) {
      setValue((prevNumber) => {
        const newValue = prevNumber + 1;
        return newValue;
      });

      setNewPOI((prevPOI) => {
        const currentValue = prevPOI[category] || 0;
        const newValue = currentValue + 1;
        return {
          ...prevPOI,
          [category]: newValue,
        };
      });
    }
  };

  const decreaseNumber = (category) => {
    setMiniReload(!miniReload);
    setValue((prevNumber) => {
      const newValue = prevNumber - 1;
      return newValue;
    });
    setNewPOI((prevPOI) => {
      const currentValue = prevPOI[category] || 0;
      const newValue = currentValue - 1;
      return {
        ...prevPOI,
        [category]: newValue,
      };
    });
  };

  const editPoi = (category) => {
    setMiniReload(!miniReload);
    setModifyPOI(true);
    setValue(1); // Start from 1 when editing
    setNewPOI((prevPOI) => {
      return {
        ...prevPOI,
        [category]: 1,
      };
    });
  };
  const initialRender = useRef(true);
  useEffect(() => {
    if (initialRender.current) {
      initialRender.current = false;
      return;
    }
    setGenerateValue(true);
    const submitData = async () => {
      let present_score = summaryPOI?.poi?.reduce((acc, val) => {
        acc[val.category] = val.score;
        return acc;
      }, {});

      let present_poi = summaryPOI?.poi?.reduce((acc, val) => {
        acc[val.category] = val.poi_count;
        return acc;
      }, {});

      const initialCategory = {
        childcare_facility: 0,
        community_center: 0,
        food_access: 0,
        greenspace: 0,
        primary_healthcare: 0,
        public_transit: 0,
        retail: 0,
        sports_recreation: 0,
      };

      let payload = {
        present_score: present_score,
        present_poi: present_poi,
        total_score: summaryPOI.total_score,
        average_score: summaryPOI.average_score,
        new_poi: reset ? initialCategory : newPOI,
        coordinates: summaryPOI.coordinates,
        type: summaryPOI.type,
      };

      const totalCalculationPOI = Object.values(newPOI).reduce(
        (sum, value) => sum + value,
        0
      );

      try {
        const result = await postSimulationFunction(payload);
        setNewSummaryPOI(result.data);
        setTotalNewScore(result.data.new_average_score);
        setGenerateValue(false);
        setTotalUpdatePOI(reset ? 0 : totalCalculationPOI);
      } catch (error) {
        console.error("Error in submitData:", error);
      }
    };

    if (reset) {
      setValue(0);
      setTotalNewScore(0);
    }
    submitData();
  }, [applyFilter, reset]);

  return (
    <SummaryWrapper
      currentScore={data?.score}
      id={key}
      style={type === "title" ? { border: "none" } : {}}
    >
      <div>
        {data?.category || data?.icon ? (
          <Image
            src={`/icons_maki/${data?.icon}.svg`}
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
          <div className="title-score">
            <p className="t14-regular grey">{`${data?.poi_count} ${data?.title}`}</p>
            <div className="current-box t12-bold">{data?.score}</div>
          </div>
        </div>
        <hr />
        <div className="title-score">
          <div>
            {!reset && newSummaryPOI?.new_score?.[data?.category] ? (
              <>
                <p className="t14-regular grey">
                  New: {value > 0 ? data?.poi_count + value : value}{" "}
                  {data?.title}
                </p>
              </>
            ) : (
              <>
                <p className="t14-regular grey">New:</p>
              </>
            )}
          </div>
          {modifyPOI && value > 0 ? (
            <div className="modify-section">
              <span onClick={() => decreaseNumber(data.category)}> - </span>
              <label> {value} </label>
              <span onClick={() => incrementNumber(data.category)}> + </span>
            </div>
          ) : (
            <div>
              <button
                className="styled-button primary"
                onClick={() => editPoi(data.category)}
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
  loadingsummaryPOI,
  summaryPOI,
  generateTotalScoreProps,
}) => {
  const [miniReload, setMiniReload] = useState(true);
  const { totalNewScore, setTotalNewScore } = generateTotalScoreProps;
  const [reset, setReset] = useState(false);
  const [generateValue, setGenerateValue] = useState(false);
  const [newPOI, setNewPOI] = useState({});
  const [applyFilter, setApplyFilter] = useState(false); //for useEffect Trigger
  const generateValueProps = {
    generateValue,
    setGenerateValue,
  };
  const [totalUpdatePOI, setTotalUpdatePOI] = useState(0);
  const initialData = [
    {
      category: "childcare_facility",
      icon: "school",
      poi_count: 0,
      score: 0,
      title: "Childcare",
    },
    {
      category: "community_center",
      icon: "residential-community",
      poi_count: 0,
      score: 0,
      title: "Community",
    },
    {
      category: "food_access",
      icon: "restaurant",
      poi_count: 0,
      score: 0,
      title: "Food",
    },
    {
      category: "greenspace",
      icon: "park",
      poi_count: 0,
      score: 0,
      title: "Greenspace",
    },
    {
      category: "primary_healthcare",
      icon: "hospital",
      poi_count: 0,
      score: 0,
      title: "Healthcare",
    },
    {
      category: "public_transit",
      icon: "bus",
      poi_count: 0,
      score: 0,
      title: "Transport",
    },
    {
      category: "retail",
      icon: "shop",
      poi_count: 0,
      score: 0,
      title: "Retail",
    },
    {
      category: "sports_recreation",
      icon: "tennis",
      poi_count: 0,
      score: 0,
      title: "Sports",
    },
  ];

  useEffect(() => {
    setNewPOI({});
  }, [poiData]);

  const handleReset = () => {
    setReset(true);
    setTotalUpdatePOI(0);
  };
  const handleApply = () => {
    setReset(false);
    setApplyFilter(!applyFilter);
  };

  const currentTotal = summaryPOI?.poi?.reduce(
    (total, item) => total + item.poi_count,
    0
  );

  return (
    <Wrapper>
      <p className="t18-semibold">Selected Area </p>
      <div style={{ display: "flex", flexDirection: "row", gap: "0.51rem" }}>
        <Image src="/icons/anchor.svg" alt="Icon" width={15} height={15} />
        <p className="t14-bold">
          {poiData?.metadata?.placename?.text || "..."}
        </p>
      </div>
      <p className="t16-semibold">Accessibility Score</p>
      <WrapperCalculation
        currentTotal={summaryPOI?.average_score}
        totalNewScore={totalNewScore}
      >
        <div className="current-total">
          <div>
            <label className="t14-regular">Current</label>
            <br />
            <label className="grey t12-medium ">
              {currentTotal || 0} exisiting POI
            </label>
          </div>
          <div className="t14-bold current-box">
            {summaryPOI?.average_score?.toFixed(2) || 0}{" "}
          </div>
        </div>
        <div className="new-total">
          <div>
            <label className="primary t14-regular">New</label>
            <br />
            <label className="grey t12-medium ">
              {totalNewScore === 0 ? 0 : totalUpdatePOI} added POI
            </label>
          </div>
          <div className="t14-bold new-box">
            {generateValue ? "..." : totalNewScore?.toFixed(2) || 0}
          </div>
        </div>
      </WrapperCalculation>
      <br />
      <p className="t14-regular">
        Transportation costs are considered affordable if they are 15% or less
        of household income, or $9,258/yr for the Regional Typical Household. In
        this location, estimated driving costs for this household are
        $15,419/yr.
      </p>
      <hr />

      <p className="t14-bold">POIs within 800 m radius</p>
      {/* <p className="t12-regular">Click “Reset” to cancel simulation</p> */}
      {/* <div className="reset-section">
        <FormControl fullWidth>
          <StyledSelect
            IconComponent={ExpandMoreIcon}
            native={false}
            displayEmpty={true}
            inputProps={{ "aria-label": "Without label" }}
            multiple
            fullWidth
            value={newCategory}
            style={{
              fontWeight: 500,
              fontFamily: "Inter",
              fontSize: "14px",
              lineHeight: "20px",
            }}
            renderValue={(selected) => {
              let selectedValue = selected.filter((el) => el !== undefined);
              if (selectedValue.length === 0) {
                return <label className="label-dropdown">Category</label>;
              } else {
                return (
                  <label className="label-dropdown">
                    Category
                    <span className="category-count">
                      {summaryPOI?.poi?.length}
                    </span>
                  </label>
                );
              }
            }}
            onChange={handleChange}
          >
            <MenuItem
              key={"name.title"}
              value={" Check all"}
              style={{ display: "flex", justifyContent: "space-between" }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <ListItemText
                  primaryTypographyProps={{
                    fontSize: "14px",
                    fontFamily: "Inter",
                    fontWeight: 500,
                  }}
                  primary={"Check all"}
                />
              </div>
              <Checkbox
                style={{
                  color: "#625ADF",
                }}
                checked={isChecked}
                onClick={handleCheckAll}
              />
            </MenuItem>
            {!loadingsummaryPOI &&
              names
                .filter((name) => category?.includes(name.category))
                .map((name) => (
                  <MenuItem
                    disabled
                    key={name.title}
                    value={name.title}
                    style={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                      }}
                    >
                      <Image
                        src={`/icons_maki/${name.maki}.svg`}
                        alt="Icon"
                        width={15}
                        height={15}
                      />
                      <ListItemText
                        primaryTypographyProps={{
                          fontSize: "14px",
                          fontFamily: "Inter",
                          fontWeight: 500,
                        }}
                        primary={name.title}
                      />
                    </div>
                    <Checkbox
                      style={{
                        color: "#625ADF",
                      }}
                      checked={true}
                      disabled={true}
                    />
                  </MenuItem>
                ))}

            {!loadingsummaryPOI &&
              names
                .filter((name) => !category?.includes(name.category))
                .map((name) => (
                  <MenuItem
                    key={name.title}
                    value={name.title}
                    style={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                      }}
                    >
                      <Image
                        src={`/icons_maki/${name.maki}.svg`}
                        alt="Icon"
                        width={15}
                        height={15}
                      />
                      <ListItemText
                        primaryTypographyProps={{
                          fontSize: "14px",
                          fontFamily: "Inter",
                          fontWeight: 500,
                        }}
                        primary={name.title + "2"}
                      />
                    </div>
                    <Checkbox
                      style={{
                        color: "#625ADF",
                      }}
                    />
                  </MenuItem>
                ))}
          </StyledSelect>
        </FormControl>
        <div className="t14-semibold reset-btn" onClick={handleReset}>
          Reset
        </div>
      </div> */}
      {loadingsummaryPOI ? (
        <div style={{ textAlign: "right" }}>
          <Button variant="outlined" className="t14-semibold btnApply">
            <Skeleton variant="text" width={30} />
          </Button>

          <Button
            variant="contained"
            color="primary"
            className="t14-semibold btnApply"
            style={{ marginLeft: "10px" }}
          >
            <Skeleton variant="text" width={30} />
          </Button>
        </div>
      ) : (
        <div style={{ textAlign: "right" }}>
          <Button
            variant="outlined"
            className="t14-semibold btnApply"
            onClick={handleReset}
          >
            Reset
          </Button>

          <Button
            variant="contained"
            color="primary"
            className="t14-semibold btnApply"
            onClick={handleApply}
            style={{ marginLeft: "10px" }}
          >
            Apply
          </Button>
        </div>
      )}
      <ContentWrapper>
        {!loadingsummaryPOI && summaryPOI && summaryPOI?.poi?.length > 0
          ? summaryPOI?.poi?.map((val, index) => (
              <div key={index + "_summary"}>
                <SummaryList
                  newPOI={newPOI}
                  setNewPOI={setNewPOI}
                  applyFilter={applyFilter}
                  miniReload={miniReload}
                  setMiniReload={setMiniReload}
                  data={val}
                  summaryPOI={summaryPOI}
                  generateValueProps={generateValueProps}
                  type="info"
                  setTotalNewScore={setTotalNewScore}
                  reset={reset}
                  setTotalUpdatePOI={setTotalUpdatePOI}
                />
              </div>
            ))
          : initialData.map((data, key) => {
              return (
                <SummaryWrapper key={key} id={key}>
                  <div>
                    <Image
                      src={`/icons_maki/${data?.icon}.svg`}
                      alt="Icon"
                      width={20}
                      height={20}
                    />
                  </div>
                  <div className="content">
                    <div>
                      <Skeleton animation="wave" width={"100%"} />
                    </div>
                    <div className="title-score">
                      <div>
                        <Skeleton
                          variant="rectangular"
                          width={250}
                          height={60}
                        />
                      </div>
                      <div>
                        <Skeleton variant="circular" width={40} height={40} />
                      </div>
                    </div>
                  </div>
                </SummaryWrapper>
              );
            })}
      </ContentWrapper>
    </Wrapper>
  );
};

export default Summary;
