import RemoveIcon from "@mui/icons-material/Remove";
import Button from "@mui/material/Button";
import Skeleton from "@mui/material/Skeleton";
import Switch from "@mui/material/Switch";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { postSimulationFunction } from "../../../api/saga";
import {
  ContentWrapper,
  SummaryWrapper,
  Wrapper,
  WrapperCalculation,
} from "./element";
import { useSharedState } from "../../../context/SharedStateContext";
const SummaryList = ({
  miniReload,
  type,
  data,
  key,
  setMiniReload,
  setTotalNewScore,
  setNewPOI,
  reset,
  setDeletedCategory,
  newSummaryPOI,
}) => {
  const [modifyPOI, setModifyPOI] = useState(false);
  const [value, setValue] = useState(0);
  const [deleteCategory, setDeleteCategory] = useState(true);
  const [modifyNumberPoi, setModifyNumberPoi] = useState(false);

  const incrementNumber = (category) => {
    setMiniReload(!miniReload);
    setModifyNumberPoi(true);

    setValue((prevNumber) => {
      if (prevNumber >= -1) return prevNumber; // stop kalau sudah -1 atau lebih
      return prevNumber + 1;
    });

    setNewPOI((prevPOI) => {
      const currentValue = prevPOI[category] || 0;
      if (currentValue >= -1) return prevPOI; // stop kalau sudah -1
      return {
        ...prevPOI,
        [category]: currentValue + 1,
      };
    });
  };

  const decreaseNumber = (category, limit) => {
    setMiniReload(!miniReload);
    setModifyNumberPoi(true);

    setValue((prevNumber) => {
      if (prevNumber - 1 < -limit) return prevNumber; // stop kalau lebih kecil dari -limit
      return prevNumber - 1;
    });

    setNewPOI((prevPOI) => {
      const currentValue = prevPOI[category] || 0;
      if (currentValue - 1 < -limit) return prevPOI; // stop kalau lebih kecil dari -limit
      return {
        ...prevPOI,
        [category]: currentValue - 1,
      };
    });
  };

  const editPoi = (category) => {
    setMiniReload(!miniReload);
    setModifyPOI(true);
    setValue(-1);
    setModifyNumberPoi(true);
    setNewPOI((prevPOI) => {
      return {
        ...prevPOI,
        [category]: -1,
      };
    });
  };
  const initialRender = useRef(true);
  useEffect(() => {
    if (initialRender.current) {
      initialRender.current = false;
      return;
    }
    setModifyNumberPoi(false);
    if (reset) {
      setModifyPOI(false);
      setValue(data?.poi_count);
      setTotalNewScore(0);
      setNewPOI({});
    }
  }, [newSummaryPOI, reset]);

  const handleIcon = (type, category) => {
    if (type === "delete") {
      setDeleteCategory(true);
      setDeletedCategory((prev) => [...prev, category]);
    } else {
      setDeleteCategory(false);
      setDeletedCategory((prev) => prev.filter((item) => item !== category));
    }
  };

  return (
    <SummaryWrapper
      currentScore={data?.score}
      newScore={newSummaryPOI?.new_score?.[data?.category]}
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

        <div>
          {!reset && newSummaryPOI?.new_score?.[data?.category] > -1 ? (
            <div className="title-score">
              {value < 0 && (
                <>
                  <p className="t14-regular grey">
                    {data?.poi_count + value} {data?.title}
                  </p>
                </>
              )}

              {modifyNumberPoi ? (
                <div className="box-empty t12-bold">...</div>
              ) : value < 0 ? (
                <>
                  <span className="primary" style={{ float: "right" }}>
                    New
                  </span>
                  <div className="new-box t12-bold">
                    {newSummaryPOI?.new_score?.[data?.category]}
                  </div>
                </>
              ) : null}
            </div>
          ) : null}
        </div>
        <hr />
        <div style={{ float: "left" }}>
          <Switch
            size="small"
            checked={deleteCategory}
            onChange={() =>
              handleIcon(deleteCategory ? "add" : "delete", data.category)
            }
          />
        </div>
        <div className="title-score" style={{ float: "right" }}>
          {modifyPOI ? (
            <div className="modify-section no-select">
              <span
                onClick={() => decreaseNumber(data.category, data?.poi_count)}
              >
                {" "}
                -{" "}
              </span>
              <label> {value} </label>
              <span
                onClick={() => incrementNumber(data.category, data?.poi_count)}
              >
                {" "}
                +{" "}
              </span>
            </div>
          ) : (
            <div>
              <button
                disabled={data?.poi_count === 0}
                className="styled-button primary"
                onClick={() => editPoi(data.category)}
              >
                <RemoveIcon fontSize="small" />
              </button>
            </div>
          )}
        </div>
      </div>
    </SummaryWrapper>
  );
};
const Summary = ({
  categoryCountryList,
  streetName,
  poiData,
  loadingsummaryPOI,
  summaryPOI,
  generateTotalScoreProps,
  setDeletedCategory,
  viewport,
}) => {
  const [miniReload, setMiniReload] = useState(true);
  const { totalNewScore, setTotalNewScore } = generateTotalScoreProps;
  const [generateValue, setGenerateValue] = useState(false);
  const [newPOI, setNewPOI] = useState({});
  const [reset, setReset] = useState(null);
  const [newSummaryPOI, setNewSummaryPOI] = useState([]);
  const { sharedValue } = useSharedState();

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

  useEffect(() => {
    setReset(true);
    setNewPOI({});
    setTotalUpdatePOI(0);
  }, [viewport]);

  let present_score = summaryPOI?.poi?.reduce((acc, val) => {
    acc[val.category] = val.score;
    return acc;
  }, {});

  let present_poi = summaryPOI?.poi?.reduce((acc, val) => {
    acc[val.category] = val.poi_count;
    return acc;
  }, {});

  let necessary_pois_count = summaryPOI?.poi?.reduce((acc, val) => {
    if (val.necessary_pois_count != null) {
      acc[val.category] = val.necessary_pois_count;
    }
    return acc;
  }, {});
  const handleReset = async () => {
    setReset(true);
    setNewPOI({});
    setTotalUpdatePOI(0);
    const initialCategory = {
      healthcare: 0,
      community: 0,
      food: 0,
      greenspace: 0,
      safety: 0,
      transport: 0,
      retail: 0,
      sports: 0,
      childcare: 0,
    };

    let payload = {
      coordinates: summaryPOI.coordinates,
      city: sharedValue,
      score: present_score,
      poi_count: present_poi,
      necessary_pois_count: necessary_pois_count,
      new_poi: initialCategory,
      total_score: summaryPOI.total_score,
      average_score: summaryPOI.average_score,
    };

    const result = await postSimulationFunction(payload);
    if (result.status === 200) {
      setNewSummaryPOI(result.data);
      setTotalNewScore(result.data.new_average_score);
      setGenerateValue(false);
    }
  };
  const handleApply = async () => {
    setReset(false);

    let payload = {
      coordinates: summaryPOI.coordinates,
      city: sharedValue,
      score: present_score,
      poi_count: present_poi,
      necessary_pois_count: necessary_pois_count,
      new_poi: newPOI,
      total_score: summaryPOI.total_score,
      average_score: summaryPOI.average_score,
    };
    const totalCalculationPOI = Object.values(newPOI).reduce(
      (sum, value) => sum + value,
      0
    );

    const result = await postSimulationFunction(payload);
    if (result.status === 200) {
      setNewSummaryPOI(result.data);
      setTotalNewScore(result.data.new_average_score);
      setGenerateValue(false);
      setTotalUpdatePOI(totalCalculationPOI);
    }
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
          {poiData?.metadata?.placename?.text || streetName || "..."}
        </p>
      </div>
      <p className="t16-semibold">Amenities Score</p>
      <WrapperCalculation
        currentTotal={summaryPOI?.average_score}
        totalNewScore={totalNewScore}
      >
        <div className="current-total">
          <div>
            <label className="t14-regular">Current Score</label>
            <br />
            <label className="grey t12-medium ">
              {loadingsummaryPOI ? "0" : currentTotal || 0} exisiting POI
            </label>
          </div>
          <div className="t14-bold current-box">
            {loadingsummaryPOI
              ? "..."
              : summaryPOI?.average_score?.toFixed(2) || 0.0}{" "}
          </div>
        </div>
        <div className="new-total">
          <div>
            <label className="primary t14-regular">
              Score After Amenities Loss
            </label>
            <br />
            <label className="grey t12-medium ">
              {totalUpdatePOI} reduce POI
            </label>
          </div>
          <div className="t14-bold new-box">
            {generateValue || loadingsummaryPOI
              ? "..."
              : totalNewScore?.toFixed(2) || 0.0}
          </div>
        </div>
      </WrapperCalculation>
      <br />

      <p className="t14-bold">
        General POIs within 400 m radius
        <br />
        <span
          className="t12-regular"
          style={{ fontWeight: "normal", color: "grey" }}
        >
          <i>Public Safety POIs within 5Km radius</i>
        </span>
      </p>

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
          ? summaryPOI?.poi
              ?.filter((item) =>
                categoryCountryList?.some(
                  (cat) => cat?.category === item?.category
                )
              )
              ?.map((val, index) => (
                <div key={index + "_summary"}>
                  <SummaryList
                    setNewPOI={setNewPOI}
                    setMiniReload={setMiniReload}
                    data={val}
                    type="info"
                    setTotalNewScore={setTotalNewScore}
                    reset={reset}
                    setDeletedCategory={setDeletedCategory}
                    newSummaryPOI={newSummaryPOI}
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
                          width={120}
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
