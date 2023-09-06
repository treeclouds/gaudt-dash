import Image from "next/image";
import React from "react";
import { ContentWrapper, SummaryWrapper, Wrapper } from "./element";

const SummaryList = ({
  display = "appear",
  type = "title",
  data,
  key,
  pinName = "...",
  setTime,
}) => {
  return (
    <SummaryWrapper id={key}>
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
        <p className="t14-regular grey">{`${
          data?.category
            ? `${data?.count_in_category} ${data?.category}`
            : "Selected area"
        }`}</p>
        <p className="t14-bold">{`${
          data?.name ? `Nearest ${data?.name}` : pinName
        }`}</p>
        {type === "info" ? (
          <p className="t12-medium">{data.distance} m</p>
        ) : null}
      </div>
      {display !== "hidden" ? (
        <div className="route-wrapper">
          <Image
            src="/icons/arrow-right.svg"
            alt="Icon"
            width={10}
            height={10}
          />{" "}
          <label className="t12-regular">{data?.traveltime}</label>
        </div>
      ) : (
        <Image
          src="/icons/dots.svg"
          alt="Icon"
          width={20}
          height={20}
          style={{ cursor: "pointer" }}
          onClick={() => setTime([])}
        />
      )}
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
}) => {
  const customCategoryOrder = 
  [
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
]

  return (
    <Wrapper>
      <p className="t18-semibold">Data Isochrone</p>
      <SummaryList
        display="hidden"
        pinName={poiData?.metadata?.placename?.text}
        setTime={setTime}
      />
      <hr />
      <p className="t14-bold">Isochrone Minutes</p>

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
