import React from "react";
import { Wrapper, SummaryWrapper, ContentWrapper } from "./element";
import { StyledSelect } from "../element";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Image from "next/image";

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
          data?.name ? `Terdekat adalah ${data?.name}` : pinName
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
  console.log("poi", poiData);
  console.log("buildingCategoryAccepted", buildingCategoryAccepted);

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
      <StyledSelect
        disabled={true}
        IconComponent={ExpandMoreIcon}
        native={false}
        displayEmpty={true}
        inputProps={{ "aria-label": "Without label" }}
        multiple
        fullWidth
        value={time}
        style={{
          fontWeight: 500,
          fontFamily: "Inter",
          fontSize: "14px",
          lineHeight: "20px",
        }}
        renderValue={(selected) => {
          let selectedValue = selected.filter((el) => el !== undefined);
          if (selectedValue.length === 0 && customTimeChecked) {
            return `${value} minutes`; // Show custom time text directly
          } else if (customTimeChecked && selectedValue.length > 0) {
            return `${selectedValue.join(", ")}, ${value} Minutes`;
          } else {
            return selectedValue.join(", ");
          }
        }}
      />
      <ContentWrapper>
        {poiData?.dataset?.source?.length === 0 ? (
          <div>No data to show</div>
        ) : (
          poiData?.dataset?.source?.filter((item) => {
              if (buildingCategoryAccepted?.length === 0) {
                return true; 
              }
             else{ return buildingCategoryAccepted.includes(item.category);}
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
