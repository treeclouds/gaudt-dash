import styled from "styled-components";

export const DetailCard = styled.div`
  background: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  padding: 0.875rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-width: 0;
  height: 100%;
`;

export const DetailHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
`;

export const DetailTitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
`;

export const DetailTitleMark = styled.span`
  width: 0.625rem;
  height: 0.625rem;
  border-radius: 0.1875rem;
  background: #6c5ce7;
  flex-shrink: 0;
`;

export const DetailTitle = styled.h3`
  color: #1e293b;
  font-size: 0.9375rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  margin: 0;
`;

export const DetailSubtitle = styled.p`
  color: #9ca3af;
  font-size: 0.75rem;
  line-height: 1.4;
  margin: 0.125rem 0 0;
`;

export const DetailRoadName = styled.span`
  flex-shrink: 0;
  color: #6c5ce7;
  background: #ede9fe;
  font-size: 0.6875rem;
  font-weight: 600;
  padding: 0.1875rem 0.5rem;
  border-radius: 999px;
  white-space: nowrap;
  max-width: 140px;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const DetailTotalRow = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: flex-end;
  gap: 0.375rem;
  margin-top: -0.25rem;
`;

export const DetailTotalLabel = styled.span`
  color: #9ca3af;
  font-size: 0.6875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`;

export const DetailTotalValue = styled.span`
  color: #6c5ce7;
  font-size: 0.8125rem;
  font-weight: 700;
`;

export const DetailChartBox = styled.div`
  width: 100%;
  min-height: 210px;
  background: #f8fafc;
  border: 1px solid #eef2f7;
  border-radius: 0.5rem;
  padding: 0.75rem 0.25rem 0.25rem;
`;

export const DetailSummary = styled.div`
  display: flex;
  gap: 1.25rem;
  padding-top: 0.625rem;
  border-top: 1px solid #f3f4f6;
  flex-wrap: wrap;
`;

export const SummaryItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
`;

export const SummaryValue = styled.span`
  color: #1e293b;
  font-size: 0.875rem;
  font-weight: 700;
`;

export const SummaryLabel = styled.span`
  color: #9ca3af;
  font-size: 0.6875rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`;

export const DetailEmpty = styled.div`
  color: #9ca3af;
  font-size: 0.8125rem;
  text-align: center;
  padding: 1.75rem 0;
`;
