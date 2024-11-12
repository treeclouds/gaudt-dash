import React from "react";
import { ContentWrapper, Wrapper } from "./element";

const Legend = () => {
  return (
    <Wrapper>
      <div>
        <label className="t14-bold">POI Information Detail</label>
      </div>
      <ContentWrapper>
        <div className="label-1"></div>
        <div className="label-2"></div>
        <div className="label-3"></div>
        <div className="label-4"></div>
        <div className="t12-regular">Default</div>
        <div className="t12-regular">Bakery</div>
        <div className="t12-regular">Restaurant</div>
        <div className="t12-regular">Cafe</div>
      </ContentWrapper>
    </Wrapper>
  );
};

export default Legend;
