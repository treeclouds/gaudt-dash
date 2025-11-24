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
          "It represents the number of people present within a 100x100 m² area, calculated on an hourly basis.",
      },
      {
        question: "How is it measured?",
        answer:
          "Using CityData, the platform aggregates trip data on an hourly basis and maps it onto a 100 × 100 m² grid. The total number of trips within each grid cell is then normalized by the 10,000 m² area, allowing the system to present a people-per-square-meter density based on user-defined parameters.",
      },
      {
        question: "What does crowd density analysis page show?",
        answer:
          "The visualization displays grids throughout Varanasi and each grid will be mapped with user's defined parameters and give colors.",
        bullets: [
          "Low Density (blue color) > the grid has less than equal 1 people/m²",
          "Medium Density (green color) > the grid in between 1 until 5 people/m²",
          "High Density (red color) > the grid has more than 5 people/m²",
        ],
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
