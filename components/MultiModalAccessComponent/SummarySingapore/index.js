import Image from "next/image";
import React from "react";
import { SummaryWrapper, Wrapper } from "./element";

const SummaryList = ({ type, data, key, streetName, onClick }) => {
  return (
    <SummaryWrapper
      onClick={onClick}
      id={key}
      style={type === "title" ? { border: "none" } : {}}
    >
      <div>
        {data?.category ? (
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
        {data?.category ? (
          <p className="t14-regular grey">{`${data?.count} ${data?.title}${
            data?.count_in_category > 1 ? "s" : ""
          }`}</p>
        ) : (
          <p className="t14-bold">
            {data?.name ? ` ${data?.name}` : streetName}
          </p>
        )}

        {type === "info" ? (
          <p className="t12-medium">{data.distance} m</p>
        ) : null}
      </div>
    </SummaryWrapper>
  );
};

const Summary = ({
  newPOI, //API for singapore
  poiData,
  setTime,
  streetName,
}) => {
  return (
    <Wrapper>
      <p className="t18-semibold">Selected Area </p>
      <SummaryList
        pinName={poiData?.metadata?.placename?.text || streetName}
        setTime={setTime}
        type="title"
        streetName={streetName}
      />
      <hr />
      <p className="t14-bold">POIs within 400 m radius</p>
      {newPOI &&
        newPOI?.map((item, index) => (
          <React.Fragment key={index}>
            <SummaryList data={item} type="info" />
          </React.Fragment>
        ))}
    </Wrapper>
  );
};

export default Summary;
