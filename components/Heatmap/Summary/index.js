import React from "react";
import { Wrapper } from "./element";
import CloseIcon from "@mui/icons-material/Close";

const Summary = ({ setDisplaySummary }) => {
  return (
    <Wrapper>
      <div className="header-section">
        <p>Summary</p>
        <CloseIcon
          onClick={() => setDisplaySummary(false)}
          className="close-icon"
          fontSize="small"
        />
      </div>
    </Wrapper>
  );
};

export default Summary;
