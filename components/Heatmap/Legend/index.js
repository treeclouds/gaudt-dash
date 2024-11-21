import React from "react";
import { ContentWrapper, Wrapper } from "./element";

const Legend = () => {
  return (
    <Wrapper>
      <div>
        <label className="t14-bold">Density Level</label>
      </div>
      <ContentWrapper>
        <div className="circle-container">
          <div className="circle circle-1"></div>
          <div>
            <p className="t12-semibold label">High</p>
            <p className="t12-regular sub-label">
              Score greater than or equal to 30k
            </p>
          </div>
        </div>
        <div className="circle-container">
          <div className="circle circle-2"></div>
          <div>
            <p className="t12-semibold label">Medium</p>
            <p className="t12-regular sub-label">Score from 10k to 30k</p>
          </div>
        </div>
        <div className="circle-container">
          <div className="circle circle-3"></div>
          <div>
            <p className="t12-semibold label">Low</p>
            <p className="t12-regular sub-label">Score less than 10k</p>
          </div>
        </div>
      </ContentWrapper>
    </Wrapper>
  );
};

export default Legend;
