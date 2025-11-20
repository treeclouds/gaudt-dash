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

  const description_crowdDensity = {
    title: "Crowd Pressure Analysis",
    sections: [
      {
        question: "What is Crowd Pressure?",
        answer:
          "It refers to sudden changes in the number of people within a road segment over time, measured hourly.",
      },
      {
        question: "How is it measured?",
        answer:
          "Based on hourly Citydata: Pressure Rise is identified when there's a sharp increase in crowd density and a simultaneous drop in average speed. Pressure Down is the opposite—when density falls and speed rises.",
        bullets: [
          "Pressure Rise: 12AM: Density = 5, Speed = 6 → 1PM: Density = 10, Speed = 2",
          "No Pressure: 12AM: Density = 10, Speed = 2 → 1PM: Density = 5, Speed = 6",
        ],
      },
      {
        question: "What does the video show?",
        answer:
          "Red indicates segments under crowd pressure (build-up), while green signals relief or crowd dispersion, displayed per road segment per hour.",
      },
      {
        question: "How can municipalities use this metric?",
        answer:
          "Officials can identify specific hours and locations where crowd buildup occurs, allowing for better crowd management, early warnings, or intervention strategies.",
      },
    ],
  };

  return (
    <AccordionWrapper>
      <AccordionHeader onClick={() => setIsOpen(!isOpen)}>
        <AccordionTitle>{description_crowdDensity.title}</AccordionTitle>
        <AccordionIcon $isOpen={isOpen}>
          <ExpandMore />
        </AccordionIcon>
      </AccordionHeader>

      {isOpen && (
        <AccordionContent>
          <ContentTitle>{description_crowdDensity.title}</ContentTitle>

          {description_crowdDensity.sections.map((section, index) => (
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
