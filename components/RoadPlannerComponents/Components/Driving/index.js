import React from "react";
import Image from "next/image";
import { sanitize } from "dompurify";
import { Wrapper, DetailSteps } from "./element";

const index = ({ steps }) => {
  return (
    <>
      <Wrapper>
        <div className="header">
      
        </div>
        <div
          className="t14-regular description"
          dangerouslySetInnerHTML={{
            __html: sanitize(steps?.html_instructions),
          }}
        />
        <div className="t12-medium">{steps?.distance?.text}</div>
      </Wrapper>
    </>
  );
};

export default index;
