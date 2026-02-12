import { useState } from "react";
import { ExpandMore } from "@mui/icons-material";
import {
  AccordionWrapper,
  AccordionHeader,
  AccordionTitle,
  AccordionIcon,
  AccordionContent,
  ContentTitle,
  SectionItem,
  SectionQuestion,
  SectionAnswer,
} from "./element";

const DescriptionComponentAccordion = () => {
  const [isOpen, setIsOpen] = useState(false);
  const description_amenities_gap = {
    title: "Amenities Gap Simulator",
    sections: [
      {
        question: "Amenities Gap Simulator",
        answer:
          "This dashboard allows users to visualize the number of facilities within a 400-meter radius from a selected location. By applying a threshold based on population, users can evaluate whether the current facility provision is sufficient or if there is a shortfall, identified as a “gap.” This helps planners determine where additional temporary or permanent facilities may be needed, particularly in crowded areas or during special events.",
      },
      {
        question: "What is a Threshold?",
        answer: (
          <>
            Users input the population threshold{" "}
            <b>(e.g., enter “200” for a standard of 1 toilet per 200 people)</b>
            , and the dashboard evaluates facility coverage within a 400-meter
            radius to identify any gaps in service.
          </>
        ),
      },
    ],
  };

  return (
    <AccordionWrapper>
      <AccordionHeader onClick={() => setIsOpen(!isOpen)}>
        <AccordionTitle>{description_amenities_gap.title}</AccordionTitle>
        <AccordionIcon $isOpen={isOpen}>
          <ExpandMore />
        </AccordionIcon>
      </AccordionHeader>

      {isOpen && (
        <AccordionContent>
          <ContentTitle>{description_amenities_gap.title}</ContentTitle>

          {description_amenities_gap.sections.map((section, index) => (
            <SectionItem key={index}>
              <SectionQuestion>{section.question}</SectionQuestion>
              <SectionAnswer>{section.answer}</SectionAnswer>
            </SectionItem>
          ))}
        </AccordionContent>
      )}
    </AccordionWrapper>
  );
};

export default DescriptionComponentAccordion;
