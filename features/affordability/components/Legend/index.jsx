import React from "react";
import { ContentWrapper, Wrapper } from "./element";

const Legend = ({ label, pos }) => {

  return (
    <Wrapper>
      <p className="t14-bold">{label}</p>
      {pos === 0 ? (
        <ContentWrapper pos={pos}>
          <div className="l1"></div>
          <div className="l2"></div>
          <div className="l3"></div>
          <div className="l4"></div>
          <div className="l5"></div>
          <div className="l6"></div>
          <div className="l7"></div>
          <div className="l8"></div>
          {/* Housing Cost */}
          <div className="t12-regular">0</div>
          <div className="t12-regular">200M</div>
          <div className="t12-regular">400M</div>
          <div className="t12-regular">600M</div>
          <div className="t12-regular">800M</div>
          <div className="t12-regular">1.1B</div>
          <div className="t12-regular">1.2B</div>
          <div className="t12-regular">{">"}1.4B</div>
        </ContentWrapper>
      ) : pos === 1 ? (
        <ContentWrapper>
          <div className="l1"> </div>
          <div className="l2"></div>
          <div className="l3"></div>
          <div className="l4"></div>
          <div className="l5"></div>
          <div className="l6"></div>
          <div className="l7"></div>
          <div className="l8"></div>
          {/* Housing Cost */}
          <div className="t12-regular">0</div>
          <div className="t12-regular">2K</div>
          <div className="t12-regular">8K</div>
          <div className="t12-regular">10K</div>
          <div className="t12-regular">50K</div>
          <div className="t12-regular">100K</div>
          <div className="t12-regular">200K</div>
          <div className="t12-regular">{">"}500k</div>
        </ContentWrapper>
      ) : (
        <ContentWrapper>
          <div className="l1"> </div>
          <div className="l2"></div>
          <div className="l3"></div>
          <div className="l4"></div>
          <div className="l5"></div>
          <div className="l6"></div>
          <div className="l7"></div>
          <div className="l8"></div>
          {/* Housing Cost */}
          <div className="t12-regular">12.5%</div>
          <div className="t12-regular">25%</div>
          <div className="t12-regular">37.5%</div>
          <div className="t12-regular">50%</div>
          <div className="t12-regular">62.5%</div>
          <div className="t12-regular">75%</div>
          <div className="t12-regular">87.5%</div>
          <div className="t12-regular">100%</div>
        </ContentWrapper>
      )}
    </Wrapper>
  );
};

export default Legend;
