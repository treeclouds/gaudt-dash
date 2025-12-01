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
  BulletList,
  BulletItem,
  SectionClosingText,
  SectionContent,
  SectionImage,
} from "./element";

const DescriptionComponentAccordion = () => {
  const [isOpen, setIsOpen] = useState(false);

  const description = {
    title: "Throughput Efficiency",
    sections: [
      {
        question: "What is Throughput Efficiency?",
        answer:
          "Throughput efficiency refers to how effectively a road supports the flow of people, measured by comparing the number of people using the road to its available area.",
      },
      {
        question: "How is it measured or analyzed?",
        answer:
          "To analyze throughput efficiency, data from OpenStreetMap (OSM) is used to determine the area of each road segment. The flow rate (number of people) is then divided by this area to calculate the density in people per square meter (people/m²).",
      },
      {
        question: "What does the chart show?",
        answer:
          "The chart indicates that over 250 roads experience poor throughput efficiency during various times of the day, with densities exceeding 1.5 people/m² — a threshold associated with an 80% efficiency benchmark.",
      },
      {
        question: "How can municipalities use this metric?",
        answer:
          "Municipalities can use throughput efficiency to assess how well roads handle pedestrian flow relative to their area, helping identify overcrowded or underperforming spaces. By analyzing density data (e.g., people per square meter), they can prioritize infrastructure improvements, optimize street design, enhance safety planning, and support data-driven policy decisions. This metric also allows them to evaluate the effectiveness of urban interventions and ensure public spaces meet actual usage demands.",
      },
    ],
  };
  return (
    <AccordionWrapper>
      <AccordionHeader onClick={() => setIsOpen(!isOpen)}>
        <AccordionTitle>{description.title}</AccordionTitle>
        <AccordionIcon $isOpen={isOpen}>
          <ExpandMore />
        </AccordionIcon>
      </AccordionHeader>

      {isOpen && (
        <AccordionContent>
          <ContentTitle>{description.title}</ContentTitle>
          {description.sections.map((section, index) => (
            <SectionItem key={index}>
              <SectionQuestion>{section.question}</SectionQuestion>
              {section.image && (
                <SectionImage src={section.image} alt={section.image} />
              )}
              <SectionAnswer>{section.answer}</SectionAnswer>
              {section.content && (
                <SectionContent>{section.content}</SectionContent>
              )}
              {section.bullets && (
                <BulletList>
                  {section.bullets.map((bullet, bulletIndex) => (
                    <BulletItem key={bulletIndex}>{bullet}</BulletItem>
                  ))}
                </BulletList>
              )}
              {section.closingText && (
                <SectionClosingText>{section.closingText}</SectionClosingText>
              )}
            </SectionItem>
          ))}
        </AccordionContent>
      )}
    </AccordionWrapper>
  );
};

export default DescriptionComponentAccordion;
