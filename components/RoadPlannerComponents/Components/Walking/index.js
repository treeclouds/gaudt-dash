import React from "react";
import Image from "next/image";
import { sanitize } from "dompurify";
import { Wrapper, DetailSteps,DotWrapper } from "./element";
import Accordion from "@mui/material/Accordion";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AccordionSummary from "@mui/material/AccordionSummary";

const Walkings = ({ steps }) => {
  return (
    <>
      <DotWrapper>
        <Image
          src={`/icons/grey-dot.svg`}
          width={12}
          height={12}
          alt="start-icon"
        />
        <hr />
      </DotWrapper>


      <Wrapper>
        <div className="header">
          <Image
            src={`/icons/walking.svg`}
            width={35}
            height={35}
            alt="vehicle-icon"
            className="responsive-image"
          />
          <div className="color-div"></div>
        </div>
        <div className="t14-semibold">
          Walking
        </div>
        <div className="t14-semibold">
         
        </div>
      </Wrapper>
      <DetailSteps>
        <div className="background-custom">
          <Image
            src={`/icons/white-dot.svg`}
            width={12}
            height={12}
            alt="start-icon"
          />
        </div>
        <div className="t12-medium space-between">
        <Accordion>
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
          <>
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
          </>
        </Accordion>
         
          
        </div>
        <div className="t12-medium space-between">
         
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
    </>
  );
};

export default Walkings;
