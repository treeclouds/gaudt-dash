import React from "react";
import Image from "next/image";
import { sanitize } from "dompurify";
import { Wrapper, DetailSteps } from "./element";

const Walking = ({ steps }) => {
  return (
    <>
      <Wrapper>
        <Image
          src={`/icons/walking-icon.svg`}
          width={22}
          height={22}
          alt="start-icon"
        />
        <div
          className="t14-regular"
          dangerouslySetInnerHTML={{
            __html: sanitize(steps?.html_instructions),
          }}
        />
        <div className="t12-medium">{steps?.distance?.text}</div>
      </Wrapper>
      {/* <DetailSteps>
        {steps?.steps?.length > 0 &&
          steps?.steps?.map((val, index) => {
            if (val?.html_instructions) {
              return (
                <div className="detail-steps" key={index}>
                  <Image
                    src={`/icons/grey-dot.svg`}
                    width={12}
                    height={12}
                    alt="start-icon"
                  />
                  <div
                    className="t12-medium"
                    dangerouslySetInnerHTML={{
                      __html: sanitize(val?.html_instructions),
                    }}
                  />
                  <div className="t12-medium">{val?.distance?.text}</div>
                </div>
              );
            } else {
              return null;
            }
          })}
      </DetailSteps> */}
    </>
  );
};

export default Walking;
