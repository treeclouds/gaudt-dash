import React, { useState } from "react";
import {
  ButtonCustomFill,
  ButtonCustomOutlined,
  Overlay,
  OverlayLoading,
  Wrapper,
} from "./element";
import CloseIcon from "@mui/icons-material/Close";
import { AiSummary, TwoPointSummary, UploadSectionSummary } from "./components";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Button,
  Typography,
} from "@mui/material";
import Loading from "react-loading";

const DataModal = ({ open, onClose, onConfirm }) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Are you sure you want to close?</DialogTitle>
      <DialogContent>
        <p>
          By closing this, all the locations you marked will be cleared, and the
          map will return to its default state.
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginTop: "20px",
          }}
        >
          <ButtonCustomOutlined
            className="btn-outline"
            onClick={onClose}
            style={{ marginRight: "10px" }}
          >
            Cancel
          </ButtonCustomOutlined>
          <ButtonCustomFill className="btn" onClick={onConfirm}>
            Confirm
          </ButtonCustomFill>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const Summary = ({
  setDisplaySummary,
  dataType,
  setIsClickDisabled,
  setClickCount,
  removeAll,
  resetAll,
  clickedCoordinates,
  setDataType,
  updateMarkerAndCircle,
  locationCountRef,
  loadingData,
  loadingInsight,
  setClickLabel,
}) => {
  const [open, setOpen] = useState(false);
  const [generateInsight, setGenerateInsight] = useState(false);
  const insightState = { generateInsight, setGenerateInsight };
  const handleConfirm = () => {
    handleCloseSummary();
    setOpen(false);
    setClickLabel(0);
  };
  const renderContent = () => {
    switch (dataType) {
      case "ai_insight":
        return <AiSummary loadingInsight={loadingInsight} />;
      case "upload_summary":
        return (
          <UploadSectionSummary
            insightState={insightState}
            updateMarkerAndCircle={updateMarkerAndCircle}
            removeAll={removeAll}
            locationCountRef={locationCountRef}
          />
        );
      default:
        return (
          <TwoPointSummary
            loadingData={loadingData}
            clickedCoordinates={clickedCoordinates}
          />
        );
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
              onClick={() => setOpen(true)}
              className="close-icon"
              fontSize="small"
            />
          </div>
        );

      case "upload_summary":
        return (
          <div className="header-section">
            <div className="title-section-insight">
              <p className="t18-semibold">Upload dataset</p>
              <label className="t14-regular"></label>
            </div>

            <CloseIcon
              onClick={() => setOpen(true)}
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
              <p>POIs within 200m radius</p>
            </div>

            <CloseIcon
              onClick={() => setOpen(true)}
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
    resetAll();
    setDataType("default");
    // window.location.reload();
  };
  return (
    <>
      {dataType === "upload_summary" && !generateInsight && <Overlay />}
      {loadingData && <OverlayLoading />}

      <Wrapper dataType={dataType}>
        {renderTitle()}
        {renderContent()}
        <DataModal
          open={open}
          onClose={() => setOpen(false)}
          onConfirm={handleConfirm}
        />
      </Wrapper>
    </>
  );
};

export default Summary;
