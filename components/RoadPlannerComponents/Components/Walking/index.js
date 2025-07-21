import React from "react";
import Image from "next/image";
import { sanitize } from "dompurify";
import { Wrapper, DetailSteps, DotWrapper, ContainerWalking } from "./element";
import Accordion from "@mui/material/Accordion";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AccordionSummary from "@mui/material/AccordionSummary";

const Walkings = ({ steps }) => {
  return (
    <ContainerWalking>
      <Wrapper>
        <div className="header">
          <img src={`/icons/walking-circle.svg`} />
        </div>
        <div className="t14-semibold" style={{ margin: "0 2%" }}>
          Walking
        </div>
      </Wrapper>
      <DetailSteps>
        <div className="background-custom">
          <img src={`/icons/white-dot.svg`} />
        </div>
        <div className="t12-medium space-between">
          <Accordion defaultExpanded={true}>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              elevation={0}
              style={{
                flexDirection: "row-reverse",
              }}
            >
              <label className="t12-medium">
                {` About ${steps?.duration?.text}, ${steps?.distance?.text}`}
              </label>
            </AccordionSummary>
            <div className="item-wrapper">
              {steps?.steps?.length > 0 &&
                steps?.steps?.map((val, index) => {
                  if (val?.html_instructions) {
                    return (
                      <div className="detail-steps" key={index}>
                        <div></div>
                        <Image
                          src={`/icons/grey-dot.svg`}
                          width={12}
                          height={12}
                          alt="start-icon"
                          className="bullet"
                        />
                        <div
                          className="t12-medium"
                          dangerouslySetInnerHTML={{
                            __html: sanitize(val?.html_instructions),
                          }}
                        />
                        <div className="t12-medium">{val?.distance?.text}</div>
                      </div>
                    );
                  } else {
                    return null;
                  }
                })}
            </div>
          </Accordion>
          <br />
        </div>
      </DetailSteps>
      <DotWrapper>
        <Image
          src={`/icons/grey-dot.svg`}
          width={12}
          height={12}
          alt="start-icon"
        />
        <hr />
      </DotWrapper>
    </ContainerWalking>
  );
};

export default Walkings;
