import React from "react";
import { Wrapper } from "./element";
import DescriptionComponentAccordion from "../components/descriptionCrodFlow";
import GraphAccordion from "../components/GraphAccordion";

const Summary = ({
  echartData,
  setThresholds,
  thresholds,
  isLoading,
  userId,
  onGenerate,
}) => {
  return (
    <Wrapper>
      <DescriptionComponentAccordion />

      <GraphAccordion
        isLoading={isLoading}
        onGenerate={onGenerate}
        setThresholds={setThresholds}
        thresholds={thresholds}
        echartData={echartData}
        userId={userId}
      />
    </Wrapper>
  );
};

export default Summary;
