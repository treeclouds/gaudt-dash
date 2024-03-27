import Image from "next/image";
import React, { useEffect, useState } from "react";
import { getWalkScoreFunction } from "../../../api/saga";
import {
  ContentWrapper,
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
  poiData
}) => {
  const [walkScore, setWalkScore] = useState(null);


  useEffect(() => {
    const WalkingScore = async function () {
      const lat = viewport?.latitude;
      const lon = viewport?.longitude;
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
    <SummaryWrapper id={key} style={type === "title" ? { border: "none" } : {}}>
      <div>
        {data?.category ? (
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
          <p className="t14-bold">
            {data?.name ? `Nearest ${data?.name}` : pinName}
          </p>
        )}

        <p className="t14-bold">{`${
          type === "info" && data?.name ? `Nearest ${data?.name}` : ""
        }`}</p>
        {type === "info" ? (
          <p className="t12-medium">{data.distance} m</p>
        ) : null}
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

  const [walkScore, setWalkScore] = useState(null);

  console.log("walkScore", walkScore);

  useEffect(() => {
    const WalkingScore = async function () {
      const lat = viewport.latitude;
      const lon = viewport.longitude;
      const address = poiData?.metadata?.placename?.text;
      const apiKey = "db804b6a2cd7716ba5d698df7ff8dff8";
      const result = await getWalkScoreFunction(lat, lon, address, apiKey);
      console.log(result);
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

      <ContentWrapper>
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
      </ContentWrapper>
    </Wrapper>
  );
};

export default Summary;
