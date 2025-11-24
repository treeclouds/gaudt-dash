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
} from "./element";

const DescriptionComponentAccordion = () => {
  const [isOpen, setIsOpen] = useState(false);

  const description_crowdflow = {
    title: "Crowd Velocity Analysis",
    sections: [
      {
        question: "What is Crowd Velocity?",
        answer:
          "It's the speed of movement (walking, driving, or cycling) across each road segment, updated hourly.",
      },
      {
        question: "How is it measured?",
        answer:
          "Hourly trip speed data is averaged for each road segment, categorized by travel mode.",
      },
      {
        question: "What does the solution show?",
        answer: "Road segments are shown in two colors:",
        bullets: [
          "Fast Movement denoted by blue color is showing people could still travel through the road > 5kmph by default.",
          "Normal Movement denoted by green color is showing that speed could still travels from 3.5 kmph - 5 kmph by default.",
          "Slow Movement denoted by orange color is showing that people could only travel through the road from 3kmph - 3.5kmph due to density or congestion happens.",
          "Very Slow Movement denoted by red color is showing that the road shows sign of congestion or high density due to the speed falls below 3 kmph by default",
        ],
      },
      {
        question: "How can municipalities use this metric?",
        answer:
          "The data provides insights into hourly traffic patterns, helping identify roads with persistent congestion.",
        bullets: [
          "Estimate how long trips take on that road",
          "Evaluate congestion (if probabilities falls more to Slow-Very Slow Movement means more congestion)",
          "Classify Level of Service (LOS) for the road based partly on crowd velocity",
        ],
        closingText:
          "This allows for policy adjustments or infrastructure improvements.",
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
              {section.bullets && (
                <BulletList>
                  {section.bullets.map((bullet, bulletIndex) => (
                    <BulletItem key={bulletIndex}>{bullet}</BulletItem>
                  ))}
                </BulletList>
              )}

              <SectionAnswer>{section.closingText}</SectionAnswer>
            </SectionItem>
          ))}
        </AccordionContent>
      )}
    </AccordionWrapper>
  );
};

export default DescriptionComponentAccordion;
