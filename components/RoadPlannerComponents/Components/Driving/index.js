import React from "react";
import Image from "next/image";
import { sanitize } from "dompurify";
import { Wrapper,ContainerDriving } from "./element";

const index = ({ steps }) => {
  return (
    <ContainerDriving>
      <div className="sidebar"/>
      <Wrapper>
        <div
          className="t14-regular description"
          dangerouslySetInnerHTML={{
            __html: sanitize(steps?.html_instructions),
          }}
        />
        <div className="t12-medium description">{steps?.distance?.text}</div>
      </Wrapper>
    </ContainerDriving>
  );
};

export default index;
