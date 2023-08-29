import React from "react";
import Image from "next/image";
import { sanitize } from "dompurify";
import { Wrapper, DetailSteps } from "./element";

const index = ({ steps }) => {
  return (
    <>
      <Wrapper  type={steps?.transit_details?.line?.vehicle?.name}>
        <div className="header">
          <Image
            src={
              steps?.transit_details?.line?.vehicle?.name === "Train"
                ? `/icons/train.svg`
                : `/icons/bus.svg`
            }
            width={ steps?.transit_details?.line?.vehicle?.name === "Train"? 35 :  35}
            height={ steps?.transit_details?.line?.vehicle?.name === "Train"? 35 :  35}
            alt="vehicle-icon"
          />
          <div className="color-div"></div>
        </div>
        <div
          className="t14-regular"
          dangerouslySetInnerHTML={{
            __html: sanitize(steps?.html_instructions),
          }}
        />
        <div className="t12-medium">{steps?.distance?.text}</div>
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
          <div>{steps?.transit_details?.departure_stop?.name}</div>
          <div>{steps?.transit_details?.arrival_stop?.name}</div>
        </div>
        <div className="t12-medium space-between">
          <div>{steps?.transit_details?.departure_time?.text}</div>
          <div>{steps?.transit_details?.arrival_time?.text}</div>
        </div>
      </DetailSteps>
    </>
  );
};

export default index;
