import styled from "styled-components";

// === Top filter bar ===
// Three dropdowns: first date, second date, travel mode. There is no submit
// button here — the "Generate" button inside the Thresholds panel runs the
// same handler. The road-name dropdown is absolutely positioned over the map,
// so it takes no grid cell.
export const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 20% 20% 20%;
  column-gap: 1rem;
  border-bottom: 1px solid #d0d5dd;
  align-items: center;
  height: 64px;
  padding-left: 2%;
  padding-right: 2%;
  background: #ffffff;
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

// === Section title (same scale as every card title for alignment) ===
export const SectionTitle = styled.h2`
  color: #1e293b;
  font-size: 0.9375rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  margin: 0;
`;

// === Combined stats panel (one card, hairline-separated rows) ===
export const StatPanel = styled.div`
  background: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  overflow: hidden;
`;

export const StatRow = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.6875rem 1.25rem;

  & + & {
    border-top: 1px solid #f3f4f6;
  }
`;

export const StatRowLabel = styled.span`
  color: #6b7280;
  font-size: 0.8125rem;
  font-weight: 500;
`;

export const StatRowValue = styled.span`
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
`;

export const StatRowNumber = styled.span`
  color: #111827;
  font-size: 1.0625rem;
  font-weight: 700;
  letter-spacing: -0.01em;
`;

export const StatRowUnit = styled.span`
  color: #9ca3af;
  font-size: 0.75rem;
  font-weight: 500;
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
  font-size: 0.9375rem;
  font-weight: 600;
  letter-spacing: -0.01em;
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
  color: #111827;
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin: 0;
  padding-bottom: 0.625rem;
  border-bottom: 1px solid #e5e7eb;
`;

// === Fixed right sidebar (like CrowdFlowRate Summary) ===
// $expanded (transient prop) widens the panel to cover the entire map so the
// user can read the charts without scrolling through a narrow column.
//
// Collapsed: a single vertical column of cards.
// Expanded: a responsive multi-column grid, so the cards sit side by side
// instead of one card stretching across 1000px with its content hugging the
// left edge.
export const ReportSidebar = styled.div`
  position: fixed;
  top: 115px;
  right: 0;
  bottom: 0;
  width: ${({ $expanded }) => ($expanded ? "100vw" : "25vw")};
  min-width: ${({ $expanded }) => ($expanded ? "unset" : "300px")};
  background: white;
  border-left: 1px solid #d0d5dd;
  z-index: 50;
  overflow-y: auto;
  padding: ${({ $expanded }) => ($expanded ? "1.25rem 1.5rem 2.5rem" : "0.75rem 1rem")};
  display: grid;
  grid-template-columns: ${({ $expanded }) =>
    $expanded ? "repeat(auto-fill, minmax(340px, 1fr))" : "1fr"};
  align-content: start;
  gap: ${({ $expanded }) => ($expanded ? "0.875rem" : "0.5rem")};
  transition: width 0.25s ease;

  /* Grid items must keep their natural height and be allowed to shrink below
     their content width, otherwise long road names force the track wider than
     the column and break the layout. */
  & > * {
    min-width: 0;
  }

  /* The page title spans the full width of the grid. */
  & > h1 {
    grid-column: 1 / -1;
  }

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

// Expand / collapse toggle — floats above the sidebar content, top-right.
export const SidebarExpandButton = styled.button`
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.375rem;
  background: #ffffff;
  color: #64748b;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;

  &:hover {
    background: #f3f4f6;
    color: #1e293b;
  }

  svg {
    width: 1.125rem;
    height: 1.125rem;
  }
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
