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

  const description_crowdflow = {
    title: "Crowd Flow Rate (Q)",
    sections: [
      {
        question: "What is a Crowd Shockwave?",
        answer:
          "It refers to the number of individuals moving through a specific road segment each hour.",
      },
      {
        question: "How is it measured or analyzed?",
        answer:
          "The metric is calculated by compiling citywide data into an hourly format and counting the number of unique trips, ensuring each trip represents one person. These trips are then mapped to specific road segments to determine the total flow per hour.",
      },
      {
        question: "What does crowd flow rate page show?",
        answer:
          "The crowd flow rate page illustrates traffic flow across various road segments. Segments closer to red indicate higher flow levels and a greater likelihood of congestion.",
      },
      {
        question: "How can municipalities use this metric?",
        answer:
          "This data helps city officials identify high-risk road segments and take early preventive action. For instance, major roads may need more attention compared to local streets, or officials can pinpoint segments prone to overcrowding.",
      },
    ],
  };

  return (
    <AccordionWrapper>
      <AccordionHeader onClick={() => setIsOpen(!isOpen)}>
        <AccordionTitle>{description_crowdflow.title}</AccordionTitle>
        <AccordionIcon $isOpen={isOpen}>
          <ExpandMore />
        </AccordionIcon>
      </AccordionHeader>

      {isOpen && (
        <AccordionContent>
          <ContentTitle>{description_crowdflow.title}</ContentTitle>

          {description_crowdflow.sections.map((section, index) => (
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
