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

export const SectionAnswer = styled.p`
  color: #64748b;
  font-size: 0.95rem;
  line-height: 1.6;
  margin: 0;
`;

// Graph Accordion Styles
export const GraphContent = styled.div`
  padding: 1.5rem;
  border-top: 1px solid #e5e7eb;
`;

export const ThresholdContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 30%);
  gap: 1rem;
  margin-bottom: 1.5rem;
  box-sizing: border-box; // Dan ini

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
  margin-bottom: 1rem;
`;

export const ChartTitle = styled.h3`
  color: #6b7280;
  font-size: 1rem;
  font-weight: 500;
  margin-bottom: 1rem;
`;

// Legend Styles
// Styled Component - Versi Clean & Minimalist
export const LegendContainer = styled.div`
  margin-top: 1.5rem;

  .legend-title {
    font-size: 1.125rem;
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 0.75rem;
  }

  .legend-description {
    font-size: 0.875rem;
    line-height: 1.6;
    color: #6b7280;
    margin-bottom: 1.5rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid #f3f4f6;
  }

  /* Pressure Levels */
  .pressure-levels {
    margin-bottom: 1.5rem;
  }

  .levels-header {
    font-size: 0.875rem;
    font-weight: 600;
    color: #374151;
    margin-bottom: 1rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .pressure-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.625rem 0;

    &:not(:last-child) {
      border-bottom: 1px solid #f9fafb;
    }
  }

  .pressure-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .pressure-info {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex: 1;
  }

  .pressure-value {
    font-weight: 600;
    color: #1f2937;
    font-size: 0.875rem;
    min-width: 32px;
  }

  .pressure-name {
    font-size: 0.875rem;
    color: #6b7280;
  }

  /* Calculation Section */
  .calculation-section {
    margin-bottom: 1.5rem;
    padding: 1rem;
    background: #f9fafb;
    border-radius: 0.375rem;
    border-left: 3px solid #6366f1;
  }

  .calc-header {
    font-size: 0.875rem;
    font-weight: 600;
    color: #374151;
    margin-bottom: 0.5rem;
  }

  .calc-formula {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.375rem;
    font-size: 0.8rem;
  }

  .calc-text {
    color: #6b7280;
  }

  .calc-highlight {
    color: #6366f1;
    font-weight: 600;
    padding: 0.125rem 0.375rem;
    background: #eef2ff;
    border-radius: 0.25rem;
  }

  /* Factors Grid */
  .factors-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }

  .factor-card {
    padding: 1rem;
    background: #fafafa;
    border-radius: 0.375rem;
    border: 1px solid #e5e7eb;
  }

  .factor-title {
    font-size: 0.8rem;
    font-weight: 600;
    color: #374151;
    margin-bottom: 0.625rem;
  }

  .factor-items {
    display: flex;
    flex-direction: column;
    gap: 0.375rem;
  }

  .factor-tag {
    font-size: 0.75rem;
    color: #6b7280;
    padding: 0.25rem 0.5rem;
    background: white;
    border-radius: 0.25rem;
    border: 1px solid #e5e7eb;
  }

  /* Responsive */
  @media (max-width: 768px) {
    .factors-grid {
      grid-template-columns: 1fr;
    }
  }
`;
export const ButtonContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  margin-top: 1rem;
  margin-bottom: 1.5rem;
`;

export const GenerateButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.625rem 1.5rem;
  background-color: #3b82f6;
  color: white;
  border: none;
  border-radius: 0.375rem;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  width: 32%; // Sama dengan grid textfield
  max-width: 100%;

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

export const LegendWrapper = styled.div`
  padding: 1rem 0;

  .legend-title {
    font-size: 1rem;
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 16px;
  }

  .legend-description {
    font-size: 0.875rem;
    color: #64748b;
    line-height: 1.6;
    margin-bottom: 20px;
  }

  .legend-items {
    display: grid;
    grid-template-columns: repeat(3, minmax(100px, 1fr));
    gap: 12px;
  }

  .legend-item {
    display: flex;
    flex-direction: column;
    padding: 12px;
    border-radius: 6px;
    border: 1px solid #e2e8f0;
    background: #f8fafc;
  }

  .legend-label {
    font-size: 0.75rem;
    font-weight: 500;
    color: #64748b;
    margin-bottom: 4px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .legend-value {
    font-size: 1.25rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .legend-color-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    flex-shrink: 0;
  }
`;
