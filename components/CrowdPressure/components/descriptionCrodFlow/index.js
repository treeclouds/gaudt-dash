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
          "Based on hourly Citydata: Pressure Rise is identified when there's a sharp increase in crowd density and a simultaneous drop in average speed between current time and time + 1 hour. Pressure Down is the opposite when density falls and speed rises.",
      },
      {
        question: "Example:",
        image: "/crowd_pressure_example.png", // Ganti dengan path gambar yang sesuai
        answer: "To calculate Crowd Risk Pressure:",
        content:
          "Formula is the difference between current hour and next hour density and velocity.",
        bullets: [
          "Current hour density - Next hour Density = Density at 8 AM - Density at 9 AM = Low Density (= 0) - High Density (=2) = 2 (Only take absolute number)",
          "Current hour velocity - Next hour velocity = velocity at 8 AM - velocity at 9 AM = Fast Movement (= 0) - Slow Movement (=2) = 2 (Only take absolute number)",
          "Crowd Risk Pressure = (Diff. Crowd Density + Diff. Crowd Velocity) / 2 = (2 + 2) / 2 = 2 (High Risk Pressure)",
        ],
      },
      {
        question: "What does crowd pressure show?",
        answer: "The visualization illustrates:",
        bullets: [
          "High Risk Pressure (Red Color) shows of how steep the pressure of crowd within an hour both for high increment of density and huge loss of velocity.",
        ],
      },
      {
        question: "How can municipalities use this metric?",
        answer:
          "Officials can identify specific hours and locations where crowd pressure usually happened. Example road A at 9AM always have High Risk Pressure then municipalities could use this insight to strategize policy to protect the citizen or to handle overcrowd nicely.",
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
              {/* {section.image && (
                <SectionImage src={section.image} alt={section.image} />
              )} */}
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
