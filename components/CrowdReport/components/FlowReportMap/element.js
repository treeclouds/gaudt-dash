import styled from "styled-components";

export const MapCard = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
`;

export const MapCardTitle = styled.h3`
  color: #1e293b;
  font-size: 1rem;
  font-weight: 600;
  margin: 0;
  padding: 1rem 1.25rem 0;
`;

export const MapArea = styled.div`
  flex: 1;
  min-height: 0;
  position: relative;
`;

/* The map is 100vw wide and the report sidebar is fixed on top of its right
   edge, so "bottom-right of the map" means right of the *visible* area — the
   offset has to clear the sidebar (25vw, but never less than 300px). */
export const MapLegend = styled.div`
  position: absolute;
  bottom: 0.75rem;
  right: calc(max(25vw, 300px) + 0.75rem);
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 0.3125rem;
  min-width: 8.5rem;
  padding: 0.5rem 0.625rem;
  background: rgba(255, 255, 255, 0.96);
  border-radius: 0.375rem;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.15);
  pointer-events: none;
`;

export const LegendTitle = styled.div`
  font-size: 0.6875rem;
  font-weight: 600;
  color: #1e293b;
  letter-spacing: -0.01em;
  margin-bottom: 0.0625rem;
`;

export const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4375rem;
  font-size: 0.6875rem;
  font-weight: 400;
  color: #475569;
  white-space: nowrap;
`;

export const LegendSwatch = styled.span`
  width: 1rem;
  height: 0.1875rem;
  border-radius: 1px;
  flex-shrink: 0;
`;

export const MapLoadingBadge = styled.div`
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  z-index: 2;
  padding: 0.375rem 0.625rem;
  background: rgba(255, 255, 255, 0.94);
  border-radius: 0.375rem;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.15);
  font-size: 0.6875rem;
  font-weight: 500;
  color: #334155;
`;

export const MapPlaceholder = styled.div`
  width: 100%;
  height: 100%;
  min-height: 420px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f0f4f8;
  color: #94a3b8;
  font-size: 1.5rem;
  font-weight: 600;
`;
