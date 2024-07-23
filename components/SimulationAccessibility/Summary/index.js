import Image from "next/image";
import React, { useEffect, useState } from "react";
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
import {
  getPOICategorySimulationFunction,
  postSimulationFunction,
} from "../../../api/saga";
const SummaryList = ({
  miniReload,
  type,
  data,
  key,
  summaryPOI,
  setMiniReload,
  setTotalNewScore,
  setReset,
}) => {
  const [modifyPOI, setModifyPOI] = useState(false);
  const [value, setValue] = useState(0);
  const [categoryToSubmit, setCategoryToSubmit] = useState("");
  const [newSummaryPOI, setNewSummaryPOI] = useState([]);

  const incrementNumber = (category) => {
    setMiniReload(!miniReload);
    setCategoryToSubmit(category);
    setValue((prevNumber) => {
      const newValue = prevNumber + 1;
      updateNewScore(newValue);
      return newValue;
    });
  };

  const decreaseNumber = (category) => {
    setMiniReload(!miniReload);
    setCategoryToSubmit(category);
    setValue((prevNumber) => {
      const newValue = prevNumber - 1;
      updateNewScore(newValue);
      return newValue;
    });
  };

  const editPoi = (category) => {
    setCategoryToSubmit(category);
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
    const submitData = async () => {
      let present_score = summaryPOI?.poi?.reduce((acc, val) => {
        acc[val.category] = val.score;
        return acc;
      }, {});

      let present_poi = summaryPOI?.poi?.reduce((acc, val) => {
        acc[val.category] = val.poi_count;
        return acc;
      }, {});

      let payload = {
        present_score: present_score,
        present_poi: present_poi,
        total_score: summaryPOI.total_score,
        average_score: summaryPOI.average_score,
        new_poi: {
          [categoryToSubmit]: value,
        },
        coordinates: summaryPOI.coordinates,
        type: summaryPOI.type,
      };

      try {
        const result = await postSimulationFunction(payload);
        console.log("submit result:", result);
        setNewSummaryPOI(result.data);
        setTotalNewScore(result.data.new_average_score);
      } catch (error) {
        console.error("Error in submitData:", error);
      }
    };

    if (value !== 0) {
      submitData();
    }
  }, [value]);

  return (
    <SummaryWrapper id={key} style={type === "title" ? { border: "none" } : {}}>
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
            <div className="current-box t12-bold">{data.score}</div>
          </div>
        </div>
        <hr />
        <div className="title-score">
          <div>
            {value > 0 ? (
              <>
                <p className="t14-regular grey">
                  New: {value} {data?.title}
                </p>
                <p className="new-box t12-bold">{data.new_score}</p>
              </>
            ) : (
              <>
                <p className="t14-regular grey">New:</p>
                <p className="box-empty t12-bold"> - </p>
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
const Summary = ({ poiData, setTime, summaryPOI }) => {
  const dummyObject = [
    {
      category: "Primary healthcare",
      count_in_category: 14,
      distance: 200,
      maki: "hospital",
      nearest: "Superindo Kebayoran Lama",
      traveltime: "< 12 mins",
      score: 45,
      new_score: 0,
    },
    {
      category: "Retail",
      count_in_category: 10,
      distance: 150,
      maki: "shop",
      nearest: "Gandaria City Mall",
      traveltime: "< 10 mins",
      score: 30,
      new_score: 0,
    },
    {
      category: "Public transit",
      count_in_category: 8,
      distance: 250,
      maki: "bus",
      nearest: "TransJakarta Bus Stop",
      traveltime: "< 15 mins",
      score: 35,
      new_score: 0,
    },
    {
      category: "Food Access",
      count_in_category: 20,
      distance: 100,
      maki: "restaurant",
      nearest: "Local Eatery",
      traveltime: "< 5 mins",
      score: 50,
      new_score: 0,
    },
    {
      category: "Greenspace",
      count_in_category: 5,
      distance: 300,
      maki: "park",
      nearest: "Al-Azhar park",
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
  const [isChecked, setIsChecked] = useState(false);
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

  const [category, setCategory] = useState([]);
  const [newCategory, setNewCategory] = useState([]);

  const [resetCounter, setResetCounter] = useState(0);

  const [names, setNamesCategory] = useState([]);
  const [additionalPOI, setAdditionalPOI] = useState([]);
  useEffect(() => {
    const POICategory = async function () {
      const result = await getPOICategorySimulationFunction();
      if (result.status === 200) {
        const makiMapping = {
          "Childcare facility": "playground",
          "Community center": "place-of-worship",
          "Food Access": "grocery",
          Greenspace: "park",
          "Primary healthcare": "hospital",
          "Public transit": "bus",
          Retail: "shop",
          "Sports and Recreation": "pitch",
        };
        const newData = result.data.map((item) => ({
          ...item,
          maki: makiMapping[item.title],
        }));

        setNamesCategory(newData);
        const initialCategories = dummyObject.map((item) => item.category);

        setCategory(initialCategories);
      }
      return result;
    };

    POICategory();
    return () => {
      setNamesCategory([]);
    };
  }, []); // eslint-disable-line

  const handleChange = (event) => {
    setNewCategory(event.target.value);
  };

  useEffect(() => {
    const makiMapping = {
      "Childcare facility": "playground",
      "Community center": "place-of-worship",
      "Food Access": "grocery",
      Greenspace: "park",
      "Primary healthcare": "hospital",
      "Public transit": "bus",
      Retail: "shop",
      "Sports and Recreation": "pitch",
    };

    const newObjects = newCategory.map((category) => ({
      category: category,
      count_in_category: 0,
      distance: 0,
      maki: makiMapping[category],
      nearest: "Superindo Kebayoran Lama",
      traveltime: "< 12 mins",
      score: 0,
      new_score: 0,
    }));

    console.log(newObjects);

    setAdditionalPOI(newObjects);
  }, [newCategory]);

  const handleCheckAll = () => {
    setIsChecked(!isChecked);
  };

  useEffect(() => {
    if (isChecked) {
      let selectAll = [
        "Primary healthcare",
        "Retail",
        "Greenspace",
        "Childcare facility",
        "Community center",
        "Food Access",
        "Public transit",
        "Sports and Recreation",
      ];
      setNewCategory(selectAll);
    } else {
      let selectAll = [
        "Primary healthcare",
        "Retail",
        "Greenspace",
        "Food Access",
        "Public transit",
      ];

      setNewCategory(selectAll);
    }
  }, [isChecked]);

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
      <WrapperCalculation>
        <div className="current-total">
          <div>
            <label className="t14-regular">Current</label>
            <br />
            <label className="grey t12-medium ">
              {summaryPOI?.poi?.length || 0} exisiting POI
            </label>
          </div>
          <div className="t14-bold current-box">
            {summaryPOI?.average_score || 0}{" "}
          </div>
        </div>
        <div className="new-total">
          <div>
            <label className="primary t14-regular">New</label>
            <br />
            <label className="grey t12-medium ">added POI</label>
          </div>
          <div className="t14-bold new-box">{totalNewScore}</div>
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
      <p className="t12-regular">Click “Reset” to cancel simulation</p>
      <div className="reset-section">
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
                      {selectedValue.length + category.length}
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

            {names
              .filter((name) => category.indexOf(name.title) > -1)
              .map((name) => (
                <MenuItem
                  key={name.title}
                  disabled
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

            {names
              .filter((name) => category.indexOf(name.title) === -1)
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
                      primary={name.title}
                    />
                  </div>
                  <Checkbox
                    style={{
                      color: "#625ADF",
                    }}
                    checked={newCategory.indexOf(name.title) > -1}
                  />
                </MenuItem>
              ))}
          </StyledSelect>
        </FormControl>
        <div className="t14-semibold reset-btn" onClick={handleReset}>
          Reset
        </div>
      </div>
      <ContentWrapper>
        {summaryPOI && summaryPOI?.poi?.length > 0 ? (
          summaryPOI?.poi?.map((val, index) => (
            <React.Fragment key={index}>
              <SummaryList
                miniReload={miniReload}
                setMiniReload={setMiniReload}
                data={val}
                index={index}
                summaryPOI={summaryPOI}
                type="info"
                setTotalNewScore={setTotalNewScore}
                {...propsObjectReset}
              />
            </React.Fragment>
          ))
        ) : (
          <div className="t14-semibold ">Empty list</div>
        )}

        {/* {additionalPOI &&
          additionalPOI?.length > 0 &&
          additionalPOI.map((val, index) => (
            <React.Fragment key={index}>
              <SummaryList
                miniReload={miniReload}
                setMiniReload={setMiniReload}
                tempData={additionalPOI}
                data={val}
                index={index}
                type="info"
                {...propsObjectReset}
              />
            </React.Fragment>
          ))} */}
      </ContentWrapper>
    </Wrapper>
  );
};

export default Summary;
