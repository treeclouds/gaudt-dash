import React from "react";
import { Wrapper } from "./element";
import CloseIcon from "@mui/icons-material/Close";
import { AiSummary, TwoPointSummary } from "./components";

const Summary = ({
  setDisplaySummary,
  dataType,
  setIsClickDisabled,
  setClickCount,
  removeAll,
  clickedCoordinates,
}) => {
  const renderContent = () => {
    switch (dataType) {
      case "ai_insight":
        return <AiSummary />;
      case "list":
        return <AiSummary />;
      default:
        return <TwoPointSummary clickedCoordinates={clickedCoordinates} />;
    }
  };

  const renderTitle = () => {
    switch (dataType) {
      case "ai_insight":
        return (
          <div className="header-section">
            <div className="title-section-insight">
              <p className="t18-semibold">Insight result</p>
              <label className="t14-regular">
                Insights driven by Artificial Intelligence.
              </label>
            </div>

            <CloseIcon
              onClick={handleCloseSummary}
              className="close-icon"
              fontSize="small"
            />
          </div>
        );
      default:
        return (
          <div className="header-section">
            <div className="title-section">
              <p className="t18-semibold">Selected Area</p>
              <p>|</p>
              <p>POI within 200m²</p>
            </div>

            <CloseIcon
              onClick={handleCloseSummary}
              className="close-icon"
              fontSize="small"
            />
          </div>
        );
    }
  };

  const handleCloseSummary = async () => {
    setIsClickDisabled(false);
    setClickCount(0);
    setDisplaySummary(false);
    removeAll();
    // window.location.reload();
  };
  return (
    <Wrapper>
      {renderTitle()}
      {renderContent()}
    </Wrapper>
  );
};

export default Summary;
