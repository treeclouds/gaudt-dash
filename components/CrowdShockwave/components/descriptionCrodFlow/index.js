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

  const description_crowdShockwave = {
    title: "Crowd Shockwave",
    sections: [
      {
        question: "What is a Crowd Shockwave?",
        answer:
          "It represents sudden reductions in movement speed—typically a sign of congestion or crowd buildup.",
      },
      {
        question: "How is it measured or analyzed?",
        answer:
          "It uses the 1st quartile (bottom 25%) of trip speeds from city data. Walking speeds falling below this threshold (often 3-5 km/h) are considered abnormal in normal road conditions. Road segments with average speeds below this threshold are identified and marked with red circles, updated hourly.",
      },
      {
        question: "What does the video show?",
        answer:
          "It highlights areas where traffic or pedestrian speeds drop significantly, signaling potential congestion or bottlenecks.",
      },
      {
        question: "How can municipalities use this metric?",
        answer:
          "Enforcers can monitor these shockwave zones by time and location to implement targeted interventions. For example, during evening peak hours, they might deploy additional personnel or adjust lane policies to prevent crowding based on historical speed data.",
      },
    ],
  };
  return (
    <AccordionWrapper>
      <AccordionHeader onClick={() => setIsOpen(!isOpen)}>
        <AccordionTitle>{description_crowdShockwave.title}</AccordionTitle>
        <AccordionIcon $isOpen={isOpen}>
          <ExpandMore />
        </AccordionIcon>
      </AccordionHeader>

      {isOpen && (
        <AccordionContent>
          <ContentTitle>{description_crowdShockwave.title}</ContentTitle>
          {description_crowdShockwave.sections.map((section, index) => (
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
