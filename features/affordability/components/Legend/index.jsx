import React from "react";
import { ContentWrapper, Wrapper } from "./element";

const Legend = ({label}) => {
  return (
    <Wrapper>
      <p className="t14-bold">{label}</p>
      <ContentWrapper>
        <div className="l1"> </div>
        <div className="l2"></div>
        <div className="l3"></div>
        <div className="l4"></div>
        <div className="l5"></div>
        <div className="l6"></div>
        <div className="l7"></div>
        <div className="l8"></div>

        <div className="t12-regular">0</div>
        <div className="t12-regular">710000</div>
        <div className="t12-regular">720000</div>
        <div className="t12-regular">730000</div>
        <div className="t12-regular">740000</div>
        <div className="t12-regular">750000</div>
        <div className="t12-regular">790000</div>
        <div className="t12-regular">{">"}800000</div>
      </ContentWrapper>
    </Wrapper>
  );
};

export default Legend;
