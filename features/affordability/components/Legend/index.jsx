import React from "react";
import { Color, ContentWrapper, Wrapper } from "./element";

const Legend = ({ label, pos, listColor,  listGrade}) => {

  return (
    <Wrapper porps={listColor}>
      <p className="t14-bold">{label}</p>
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
          <div className="t12-regular">{listGrade[0]} {label === "Affordability Cost" ? "%" : null}</div>
          <div className="t12-regular">{listGrade[1]} {label === "Affordability Cost" ? "%" : null}</div>
          <div className="t12-regular">{listGrade[2]} {label === "Affordability Cost" ? "%" : null}</div>
          <div className="t12-regular">{listGrade[3]} {label === "Affordability Cost" ? "%" : null}</div>
          <div className="t12-regular">{listGrade[4]} {label === "Affordability Cost" ? "%" : null}</div>
          <div className="t12-regular">{listGrade[5]} {label === "Affordability Cost" ? "%" : null}</div>
          <div className="t12-regular">{listGrade[6]} {label === "Affordability Cost" ? "%" : null}</div>
          <div className="t12-regular">{">"}{listGrade[7]} {label === "Affordability Cost" ? "%" : null}</div>
        </ContentWrapper>
    </Wrapper>
  );
};

export default Legend;
