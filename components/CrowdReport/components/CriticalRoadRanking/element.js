import styled from "styled-components";

export const RankingCard = styled.div`
  background: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  padding: 0.875rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
  min-width: 0;
`;

export const RankingTitle = styled.h3`
  color: #1e293b;
  font-size: 0.9375rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  margin: 0;
`;

export const RoadSearchWrapper = styled.div`
  width: 100%;
`;

export const RoadList = styled.div`
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  max-height: 340px;
  /* Fade the clipped edge so a half-visible row reads as "scroll for more"
     rather than looking broken. */
  mask-image: linear-gradient(
    to bottom,
    #000 calc(100% - 1.25rem),
    transparent 100%
  );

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

export const RoadListItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.4375rem 0.5rem;
  border-radius: 0.375rem;
  cursor: pointer;
  transition: background-color 0.25s;
  background: ${({ $active, $flash }) =>
    $flash ? "#fde68a" : $active ? "#ede9fe" : "transparent"};

  &:hover {
    background: ${({ $active, $flash }) =>
      $flash ? "#fde68a" : $active ? "#ede9fe" : "#f5f5f6"};
  }
`;

export const RoadRank = styled.span`
  color: #6c5ce7;
  font-size: 0.6875rem;
  font-weight: 700;
  min-width: 26px;
  text-align: center;
  background: #ede9fe;
  padding: 2px 5px;
  border-radius: 4px;
  flex-shrink: 0;
`;

/* Road name takes the remaining space; the metrics sit on the right so the
   row stays on one line at any panel width. */
export const RoadListMain = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
`;

export const RoadName = styled.span`
  color: #374151;
  font-size: 0.8125rem;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const RoadMetrics = styled.div`
  display: flex;
  align-items: baseline;
  gap: 0.6875rem;
  flex-shrink: 0;
`;

export const RoadMetricValue = styled.span`
  color: #4b5563;
  font-size: 0.75rem;
  font-weight: 600;
`;

export const RoadMetricLabel = styled.span`
  color: #9ca3af;
  font-size: 0.6875rem;
  font-weight: 400;
  margin-right: 0.25rem;
`;

export const RoadCountFooter = styled.div`
  color: #9ca3af;
  font-size: 0.75rem;
  font-weight: 400;
  text-align: right;
  padding-top: 0.5rem;
  border-top: 1px solid #f3f4f6;
`;

export const RoadEmpty = styled.div`
  color: #9ca3af;
  font-size: 0.8125rem;
  text-align: center;
  padding: 2rem 0;
`;
