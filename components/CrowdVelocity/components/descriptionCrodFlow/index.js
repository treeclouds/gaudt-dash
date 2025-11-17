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
          "It's the average speed of movement (walking, driving, or cycling) across each road segment, updated hourly.",
      },
      {
        question: "How is it measured?",
        answer:
          "Hourly trip speed data is averaged for each road segment, categorized by travel mode.",
      },
      {
        question: "What does the video show?",
        answer: "Road segments are shown in two colors:",
        bullets: [
          "Green indicates free-flowing movement (≥5 km/h for walking).",
          "Red marks congested areas (<5 km/h).",
        ],
      },
      {
        question: "How can municipalities use this metric?",
        answer:
          "The data provides insights into hourly traffic patterns, helping identify roads with persistent congestion. For instance:",
        bullets: [
          "If Road A shows congestion for 12 out of 24 hours, it's high-risk.",
          "If Road B is congested only 3 hours, it's low-risk.",
          "This allows for policy adjustments or infrastructure improvements.",
        ],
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
            </SectionItem>
          ))}
        </AccordionContent>
      )}
    </AccordionWrapper>
  );
};

export default DescriptionComponentAccordion;
