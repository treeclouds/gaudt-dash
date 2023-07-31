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
}) => {
  return (
    <SummaryWrapper id={key}>
      <div>
        {data?.category ? (
          <Image
            src={`/icons_maki/${data?.maki}.svg`}
            y
            alt="Icon"
            width={20}
            height={20}
          />
        ) : (
          <Image src="/icons/anchor.svg" y alt="Icon" width={15} height={15} />
        )}
      </div>
      <div className="content">
        <p className="t14-regular grey">{`${
          data?.category ? data?.category : "Selected area"
        }`}</p>
        <p className="t14-bold">{`${data?.name ? data?.name : pinName}`}</p>
        {type === "info" ? (
          <p className="t12-medium">{data.distance} m</p>
        ) : null}
      </div>
      {display !== "hidden" ? (
        <div className="route-wrapper">
          <Image
            src="/icons/arrow-right.svg"
            y
            alt="Icon"
            width={10}
            height={10}
          />{" "}
          <label className="t12-regular">{data?.traveltime}</label>
        </div>
      ) : (
        <Image src="/icons/dots.svg" y alt="Icon" width={20} height={20} />
      )}
    </SummaryWrapper>
  );
};

const Summary = ({ poiData, time, value, customTimeChecked }) => {
  return (
    <Wrapper>
      <p className="t18-semibold">Data Isochrone</p>
      <SummaryList
        display="hidden"
        pinName={poiData?.metadata?.placename?.text}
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
      {console.log(poiData?.metadata?.placename?.text)}
      <ContentWrapper>
        {poiData?.dataset?.source?.length === 0 ? (
          <div>No data to show</div>
        ) : (
          poiData?.dataset?.source?.map((val, index) => {
            return <SummaryList key={index} data={val} type="info" />;
          })
        )}
      </ContentWrapper>
    </Wrapper>
  );
};

export default Summary;
