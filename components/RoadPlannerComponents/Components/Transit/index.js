import React from "react";
import Image from "next/image";
import { sanitize } from "dompurify";
import { Wrapper, DetailSteps } from "./element";

const index = ({ steps }) => {
  console.log("trans", steps);
  return (
    <>
      <Wrapper>
        <Image src={`/icons/bus.svg`} width={22} height={22} alt="start-icon" />
        <div
          className="t14-regular"
          dangerouslySetInnerHTML={{
            __html: sanitize(steps?.html_instructions),
          }}
        />
        <div className="t12-medium">{steps?.distance?.text}</div>
      </Wrapper>
      <DetailSteps>
        <Image
          src={`/icons/grey-dot.svg`}
          width={12}
          height={12}
          alt="start-icon"
        />
        <div className="t12-medium">
          Headsign - {steps?.transit_details?.headsign}
        </div>
        <div className="t12-medium">
          {steps?.transit_details?.departure_time?.text}
        </div>
      </DetailSteps>
    </>
  );
};

export default index;
