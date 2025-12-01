import styled from "styled-components";

// Accordion Styles
export const AccordionWrapper = styled.div`
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  margin-bottom: 1rem;
  overflow: hidden;
`;

export const AccordionHeader = styled.button`
  width: 100%;
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: none;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s;
  background-color: #f9fafb;

  &:hover {
    background-color: #f3f4f6;
  }
`;

export const AccordionTitle = styled.span`
  color: #374151;
  font-weight: 600;
  font-size: 1rem;
`;

export const AccordionIcon = styled.div`
  color: #6b7280;
  transition: transform 0.2s;
  transform: ${(props) => (props.$isOpen ? "rotate(180deg)" : "rotate(0deg)")};
  display: flex;
  align-items: center;
`;

export const AccordionContent = styled.div`
  padding: 1.5rem;
  border-top: 1px solid #e5e7eb;
`;

export const ContentTitle = styled.h2`
  color: #1e293b;
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
`;

export const SectionItem = styled.div`
  margin-bottom: 1.5rem;

  &:last-child {
    margin-bottom: 0;
  }
`;

export const SectionQuestion = styled.h3`
  color: #1e293b;
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
`;

export const SectionImage = styled.img`
  width: 100%;
  max-width: 600px;
  height: auto;
  margin: 1rem 0;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

export const SectionAnswer = styled.p`
  color: #64748b;
  font-size: 0.95rem;
  line-height: 1.6;
  margin: 0;
`;

export const SectionContent = styled.p`
  color: #64748b;
  font-size: 0.95rem;
  line-height: 1.6;
  margin: 0.5rem 0 0 0;
`;

export const BulletList = styled.ul`
  margin: 8px 0 0 0;
  padding-left: 20px;
  list-style-type: disc;
`;

export const BulletItem = styled.li`
  margin: 4px 0;
  color: #64748b;
  font-size: 0.95rem;
  line-height: 1.6;
`;

export const SectionClosingText = styled.p`
  color: #64748b;
  font-size: 0.95rem;
  line-height: 1.6;
  margin: 0.5rem 0 0 0;
  font-style: italic;
`;
