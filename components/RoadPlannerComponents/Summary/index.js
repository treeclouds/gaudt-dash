import React from "react";
import { Wrapper, SummaryWrapper, ContentWrapper } from "./element";
import { StyledSelect } from "../element";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Image from "next/image";



const Summary = ({ poiData, time, value, customTimeChecked, setTime }) => {
  return (
    <Wrapper>
        <p className="t18-semibold">Summary</p>
        <div className="current-destination">
          <div>
            <Image src={`/icons/blue-dot.svg`}  width={12} height={12} alt="start-icon"/>
            <span className="t14-semibold">Kedoya</span>
          </div>
          <div>
          <spa>&#10140;</spa>
          </div>
          <div>
            <Image src={`/icons/anchor.svg`}  width={14} height={14} alt="start-icon"/>
            <span className="t14-semibold">Tomang</span>
          </div>
        </div>
        <br/>
        <div>
          <p className="t14-bold">Public Transit vs Driving</p>
        </div>
    </Wrapper>
  );
};

export default Summary;
