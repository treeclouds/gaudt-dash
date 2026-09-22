import styled from "styled-components";

// === Top filter bar ===
export const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 30% 30% 1fr auto;
  column-gap: 1rem;
  border-bottom: 1px solid #d0d5dd;
  align-items: center;
  height: 80px;
  padding-left: 2%;
  padding-right: 2%;

  & > *:last-child {
    grid-column: -2 / -1;
  }
`;

// Di file styled component kamu
export const MapDisclaimer = styled.div`
  position: absolute;
  bottom: ${({ bottom }) => bottom || "10px"};
  left: ${({ left }) => left || "25px"};
  z-index: 10;
  background: rgba(255, 255, 255, 1);
  backdrop-filter: blur(2px);
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 10px;
  color: #555;
  line-height: 1.4;
  pointer-events: none;
`;

// === Page layout ===
export const Page = styled.div`
  padding: 1rem 2%;
  background: #f9fafb;
  min-height: calc(100vh - 80px);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const SectionTitle = styled.h2`
  color: #1e293b;
  font-size: 1.125rem;
  font-weight: 600;
  margin: 0.25rem 0 0;
`;

// === Stat cards ===
export const StatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const StatCard = styled.div`
  background: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  padding: 0.75rem 1.25rem;
  border-left: 4px solid ${(props) => props.$accent || "#3b82f6"};
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

export const StatLabel = styled.span`
  color: #6b7280;
  font-size: 0.8125rem;
  font-weight: 500;
`;

export const StatValueRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: 0.375rem;
`;

export const StatValue = styled.span`
  color: #1e293b;
  font-size: 1.625rem;
  font-weight: 700;
  line-height: 1.1;
`;

export const StatUnit = styled.span`
  color: #6b7280;
  font-size: 0.875rem;
  font-weight: 500;
`;

export const StatSubtitle = styled.span`
  color: #9ca3af;
  font-size: 0.75rem;
  font-weight: 400;
`;

// === Two-column row for side-by-side charts ===
export const ChartRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

// === Generic chart card ===
export const ChartCard = styled.div`
  background: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  padding: 1rem 1.25rem;
`;

export const ChartCardHeader = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.75rem;
`;

export const ChartCardTitle = styled.h3`
  color: #1e293b;
  font-size: 1rem;
  font-weight: 600;
  margin: 0;
`;

export const ChartCardSubtitle = styled.span`
  color: #9ca3af;
  font-size: 0.8125rem;
  font-weight: 400;
`;

export const ChartCardBody = styled.div`
  width: 100%;
`;
