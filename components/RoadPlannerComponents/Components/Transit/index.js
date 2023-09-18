import React from "react";
import Image from "next/image";
import { sanitize } from "dompurify";
import { Wrapper, DetailSteps, DotWrapper } from "./element";
import moment from "moment";

const index = ({ steps }) => {
  function formatTimeDifference(minutes) {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    let formattedDifference = "";
    if (hours > 0) {
      formattedDifference += `${hours} hour${hours > 1 ? "s" : ""}`;
      if (remainingMinutes > 0) {
        formattedDifference += ` ${remainingMinutes} minute${
          remainingMinutes > 1 ? "s" : ""
        }`;
      }
    } else {
      formattedDifference = `${remainingMinutes} minute${
        remainingMinutes > 1 ? "s" : ""
      }`;
    }

    return formattedDifference;
  }
  const differenceTime = (arrival, depart) => {
    const format = "h:mmA"; // Format for parsing time strings
    const momentTime1 = moment(arrival, format);
    const momentTime2 = moment(depart, format);

    const differenceInMinutes = Math.abs(
      momentTime2.diff(momentTime1, "minutes")
    );

    return formatTimeDifference(differenceInMinutes);
  };
  const getModeIconPath = (mode) => {
    switch (mode?.toLowerCase()) {
      case "bus":
        return "/icons/bus.svg";
      case "train":
        return "/icons/train.svg";
      case "mrt":
      case "subway":
        return "/icons/MRT_start.svg";
      case "lrt":
      case "tram":
        return "/icons/LRT_start.svg";
      case "mikrotrans":
      case "angkot":
        return "/icons/Microbus_start.svg";
      case "others":
        return "/icons/Others_start.svg";
      default:
        return "/icons/Others_start.svg";
    }
  };
  return (
    <>
      <Wrapper type={steps?.transit_details?.line?.vehicle?.name}>
        <div className="header">
          <Image
            src={getModeIconPath(steps?.transit_details?.line?.vehicle?.name)}
            width={35}
            height={35}
            alt="vehicle-icon"
            className="responsive-image"
          />
          <div className="color-div"></div>
        </div>
        <div className="t14-semibold">
          {steps?.transit_details?.departure_stop?.name}
        </div>
        <div className="t14-semibold">
          {steps?.transit_details?.departure_time?.text}
        </div>
      </Wrapper>
      <DetailSteps type={steps?.transit_details?.line?.vehicle?.name}>
        <div className="background-custom">
          <Image
            src={`/icons/white-dot.svg`}
            width={12}
            height={12}
            alt="start-icon"
          />
        </div>
        <div className="t12-medium space-between">
          <div>
            <label className="t12-medium">
              {steps?.transit_details?.headsign}
            </label>
            <br />
            <label className="t12-medium">
              {`${steps?.transit_details?.num_stops} Stops, (${differenceTime(
                steps?.transit_details?.arrival_time?.text,
                steps?.transit_details?.departure_time?.text
              )})`}

              {}
            </label>
          </div>
          <div className="t14-semibold">
            {steps?.transit_details?.arrival_stop?.name}
          </div>
        </div>
        <div className="t12-medium space-between">
          <div></div>
          <div className="t14-semibold">
            {steps?.transit_details?.arrival_time?.text}
          </div>
        </div>
      </DetailSteps>
      <DotWrapper>
        <Image
          src={`/icons/grey-dot.svg`}
          width={12}
          height={12}
          alt="start-icon"
        />
        <hr />
      </DotWrapper>
    </>
  );
};

export default index;
