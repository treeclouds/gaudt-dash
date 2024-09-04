import React from "react";
import { ContentWrapper, Wrapper } from "./element";

const Legend = () => {
  return (
    <Wrapper>
      <div>
        <label className="t14-bold">Score</label>
      </div>
      <ContentWrapper>
        <div className="label-1"></div>
        <div className="label-2"></div>
        <div className="label-3"></div>
        <div className="label-4"></div>
        <div className="label-5"></div>
        <div className="label-6"></div>
        <div className="label-7"></div>
        <div className="label-gte-8"></div>

        <div className="t12-regular">1</div>
        <div className="t12-regular">2</div>
        <div className="t12-regular">3</div>
        <div className="t12-regular">4</div>
        <div className="t12-regular">5</div>
        <div className="t12-regular">6</div>
        <div className="t12-regular">7</div>
        <div className="t12-regular">8+</div>
      </ContentWrapper>
    </Wrapper>
  );
};

export default Legend;
