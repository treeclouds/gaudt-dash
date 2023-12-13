import React from "react";
import { Color, ContentWrapper, Wrapper } from "./element";
import { formatNumber } from "../../../../utils/formatter";

const Legend = ({ label, pos, listColor,  listGrade}) => {

  return (
    <Wrapper porps={listColor}>
      <p className="t14-bold">{label} (IDR)</p>
      <ContentWrapper>
          <Color color={listColor[0]}/>
          <Color color={listColor[1]}/>
          <Color color={listColor[2]}/>
          <Color color={listColor[3]}/>
          <Color color={listColor[4]}/>
          <Color color={listColor[5]}/>
          <Color color={listColor[6]}/>
          <Color color={listColor[7]}/>
          {/* Housing Cost */}
          <div className="t12-regular">{formatNumber(listGrade[0], 0)} {label === "Affordability Cost" ? "%" : null}</div>
          <div className="t12-regular">{formatNumber(listGrade[1], 0)} {label === "Affordability Cost" ? "%" : null}</div>
          <div className="t12-regular">{formatNumber(listGrade[2], 0)} {label === "Affordability Cost" ? "%" : null}</div>
          <div className="t12-regular">{formatNumber(listGrade[3], 0)} {label === "Affordability Cost" ? "%" : null}</div>
          <div className="t12-regular">{formatNumber(listGrade[4], 0)} {label === "Affordability Cost" ? "%" : null}</div>
          <div className="t12-regular">{formatNumber(listGrade[5], 0)} {label === "Affordability Cost" ? "%" : null}</div>
          <div className="t12-regular">{formatNumber(listGrade[6], 0)} {label === "Affordability Cost" ? "%" : null}</div>
          <div className="t12-regular">{">"}{formatNumber(listGrade[7], 0)} {label === "Affordability Cost" ? "%" : null}</div>
        </ContentWrapper>
    </Wrapper>
  );
};

export default Legend;
