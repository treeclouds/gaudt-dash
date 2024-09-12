import React from "react";
import { ContentWrapper, Wrapper } from "./element";

const Legend = () => {
  return (
    <Wrapper>
      <div>
        <label className="t14-bold">Isochrone Layer</label>
      </div>
      <ContentWrapper>
        <div className="minute-15"> </div>
        <div className="minute-30"></div>
        <div className="minute-60"></div>
        <div className="minute-custom"></div>

        <div className="t12-regular">15 minutes</div>
        <div className="t12-regular">30 minutes</div>
        <div className="t12-regular">60 minutes</div>
        <div className="t12-regular">Custom</div>
      </ContentWrapper>
    </Wrapper>
  );
};

export default Legend;
