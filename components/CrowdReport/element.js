import styled from "styled-components";

// === Top filter bar ===
export const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 20% 20% 20% 10%;
  column-gap: 1rem;
  border-bottom: 1px solid #d0d5dd;
  align-items: center;
  height: 64px;
  padding-left: 2%;
  padding-right: 2%;
  background: #ffffff;

  & > *:last-child {
    grid-column: -2 / -1;
  }
`;

// === Page layout (below map) ===
export const Page = styled.div`
  padding: 1rem 2%;
  padding-right: 30vw;
  background: #f9fafb;
  min-height: calc(100vh - 64px);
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
export const StatCard = styled.div`
  background: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  padding: 0.625rem 0.875rem;
  border-top: 3px solid ${(props) => props.$accent || "#3b82f6"};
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
  flex-wrap: wrap;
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
  flex-shrink: 0;
`;

export const ChartCardBody = styled.div`
  width: 100%;
`;

// === Page title ===
export const PageTitle = styled.h1`
  color: #1e293b;
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0;
`;

// === Fixed right sidebar (like CrowdFlowRate Summary) ===
export const ReportSidebar = styled.div`
  position: fixed;
  top: 115px;
  right: 0;
  bottom: 0;
  width: 25vw;
  min-width: 300px;
  background: white;
  border-left: 1px solid #d0d5dd;
  z-index: 50;
  overflow-y: auto;
  padding: 0.75rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-track {
    background: #f3f4f6;
    border-radius: 3px;
  }
  &::-webkit-scrollbar-thumb {
    background: #d1d5db;
    border-radius: 3px;
  }
`;

// === Stat stack (vertical, inside sidebar) ===
export const StatStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

// === Map container (full viewport width below filter bar) ===
export const MapContainer = styled.div`
  width: 100vw;
  height: calc(100vh - 182px);
  position: relative;
  overflow: hidden;
`;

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
