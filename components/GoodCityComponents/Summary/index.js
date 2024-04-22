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

const SummaryList = ({
  display = "appear",
  type,
  data,
  key,
  pinName = "...",
  setTime,
  viewport,
  poiData,
  onClick,
}) => {
  return (
    <SummaryWrapper
      onClick={onClick}
      id={key}
      style={type === "title" ? { border: "none" } : {}}
    >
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
        {data?.category ? (
          <p className="t14-regular grey">{`${data?.count_in_category} ${
            data?.category
          }${data?.count_in_category > 1 ? "s" : ""}`}</p>
        ) : (
          <p className="t14-bold">{data?.name ? ` ${data?.name}` : pinName}</p>
        )}

        <p className="t14-bold">{`${
          type === "info" && data?.name ? ` ${data?.name}` : ""
        }`}</p>
        {type === "info" ? (
          <p className="t12-medium">{data.distance} m</p>
        ) : null}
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
      const address = poiData?.metadata?.placename?.text;
      const apiKey = "db804b6a2cd7716ba5d698df7ff8dff8";
      const result = await getWalkScoreFunction(lat, lon, address, apiKey);

      if (result.status === 200) {
        setWalkScore(result.data);
      }

      return result;
    };
    WalkingScore();
  }, [viewport]);

  return (
    <Wrapper>
      <p className="t18-semibold">Selected Area </p>

      <SummaryList
        display="hidden"
        pinName={poiData?.metadata?.placename?.text}
        setTime={setTime}
        type="title"
      />

      <p className="t18-semibold">Walk score</p>
      <WalkScoreWrapper>
        <div className="row">
          <div className="cell">
            <p className="t14-bold avatar-section">Walk</p>
            <p className="score-section t18-bold">
              {walkScore?.walkscore || 0}
            </p>
          </div>
          <div className="cell">
            <p className="t14-bold avatar-section">Transit</p>
            <p className="score-section t18-bold">
              {walkScore?.transit?.score || 0}
            </p>
          </div>
          <div className="cell">
            <p className="t14-bold avatar-section">Cycle</p>
            <p className="score-section t18-bold">
              {walkScore?.bike?.score || 0}
            </p>
          </div>
        </div>
      </WalkScoreWrapper>
      <hr />

      <p className="t14-bold">POIs within 800 m radius</p>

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
      {level === "sub" || level === "last" ? (
        <>
          <Image
            onClick={level === "last" ? handleReturnSub : handleReturn}
            src={`/icons/arrow-right.svg`}
            alt="Icon"
            width={20}
            height={20}
          />{" "}
          Back
        </>
      ) : null}

      <ContentWrapper>
        {tempData &&
          tempData?.map((val, index) => {
            return (
              <React.Fragment key={index}>
                {level === "last" ? (
                  <>
                    <LastCategoryList key={index} data={val} />
                  </>
                ) : (
                  <SummaryList
                    data={val}
                    type="info"
                    onClick={() => {
                      if (level === "sub") {
                        HandleDisplayDeepestCategory(val.name);
                      } else if (level === "last") {
                        // Do nothing for the "last" level
                      } else {
                        HandleDisplaySubCategory(val.name);
                      }
                    }}
                  />
                )}
              </React.Fragment>
            );
          })}
      </ContentWrapper>
    </Wrapper>
  );
};

export default Summary;
