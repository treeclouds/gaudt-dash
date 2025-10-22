import React from "react";
import { ContentWrapper, Wrapper } from "./element";

const Legend = () => {
  return (
    <Wrapper>
      <div>
        <label className="t14-bold">Average Score</label>
      </div>
      <ContentWrapper>
        <div className="label-0-9"></div>
        <div className="label-10-19"></div>
        <div className="label-20-29"></div>
        <div className="label-30-39"></div>
        <div className="label-40-49"></div>
        <div className="label-50-59"></div>
        <div className="label-60-69"></div>
        <div className="label-70-79"></div>
        <div className="label-80-plus"></div>

        <div className="t12-regular">0–9</div>
        <div className="t12-regular">10–19</div>
        <div className="t12-regular">20–29</div>
        <div className="t12-regular">30–39</div>
        <div className="t12-regular">40–49</div>
        <div className="t12-regular">50–59</div>
        <div className="t12-regular">60–69</div>
        <div className="t12-regular">70–79</div>
        <div className="t12-regular">80+</div>
      </ContentWrapper>
    </Wrapper>
  );
};

export default Legend;
