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
    title: "Crowd Density Analysis",
    sections: [
      {
        question: "What is Crowd Density?",
        answer:
          "It represents the number of people present within a 6.5 m² area, calculated on an hourly basis.",
      },
      {
        question: "How is it measured?",
        answer:
          "Using Citydata, trip data is aggregated hourly and mapped onto small hexagonal units (H3) at resolution 14, which corresponds to 6.5 m² per hexagon. All trips within each hexagon are counted uniquely.",
      },
      {
        question: "What does the video show?",
        answer:
          "The visualization displays hexagons where the height and color intensity indicate the number of people present. Taller and more intensely colored hexagons point to areas with high crowd density.",
      },
      {
        question: "How can municipalities use this metric?",
        answer:
          "This helps urban planners monitor high-density zones, investigate possible causes (e.g., narrow streets, food hubs), and devise strategies to redistribute foot traffic and reduce overcrowding.",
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
