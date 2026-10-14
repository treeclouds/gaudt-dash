import styled from "styled-components";

// Accordion Styles
export const AccordionWrapper = styled.div`
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

export const AccordionHeader = styled.button`
  width: 100%;
  padding: 0.625rem 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: none;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s;
  background-color: #ffffff;

  &:hover {
    background-color: #f9fafb;
  }
`;

export const AccordionTitle = styled.span`
  color: #1e293b;
  font-weight: 600;
  font-size: 0.9375rem;
  letter-spacing: -0.01em;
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

export const SectionAnswer = styled.p`
  color: #64748b;
  font-size: 0.95rem;
  line-height: 1.6;
  margin: 0;
`;

// Graph Accordion Styles
export const GraphContent = styled.div`
  padding: 1rem 1.25rem;
  border-top: 1px solid #e5e7eb;
`;

export const ThresholdContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 32%);
  gap: 0.75rem;
  margin-bottom: 0.75rem;
  box-sizing: border-box;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ThresholdItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const ThresholdLabel = styled.label`
  color: #374151;
  font-size: 0.875rem;
  font-weight: 500;
`;

export const ThresholdInput = styled.input`
  padding: 0.5rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  font-size: 0.95rem;
  outline: none;
  transition: all 0.2s;

  &:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

export const ChartContainer = styled.div`
  margin-bottom: 0.75rem;
`;

export const ChartTitle = styled.h3`
  color: #6b7280;
  font-size: 1rem;
  font-weight: 500;
  margin-bottom: 1rem;
`;

// Legend Styles
export const LegendContainer = styled.div`
  margin-top: 0.75rem;
  padding: 0.75rem 1rem;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
`;

export const LegendTitle = styled.h4`
  color: #374151;
  font-size: 0.8125rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
`;

export const LegendItems = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem 1rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const LegendItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.375rem;
`;

export const LegendLabel = styled.span`
  color: ${(props) => props.$color};
  font-weight: 600;
  font-size: 0.8125rem;
  white-space: nowrap;
  min-width: 100px;
`;

export const LegendText = styled.span`
  color: #6b7280;
  font-size: 0.75rem;
  line-height: 1.4;
`;

export const ButtonContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  margin-top: 0.5rem;
  margin-bottom: 0.75rem;
`;

export const GenerateButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.5rem 1.25rem;
  background-color: #3b82f6;
  color: white;
  border: none;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  width: auto;

  &:hover {
    background-color: #2563eb;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    background-color: #9ca3af;
    cursor: not-allowed;
    opacity: 0.7;
  }
`;

export const LoadingSpinner = styled.div`
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;
