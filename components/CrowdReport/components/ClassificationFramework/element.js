import styled from "styled-components";

export const FrameworkCard = styled.div`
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

export const FrameworkHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
`;

export const FrameworkTitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
`;

export const FrameworkTitleMark = styled.span`
  width: 0.625rem;
  height: 0.625rem;
  border-radius: 0.1875rem;
  background: #6c5ce7;
  flex-shrink: 0;
`;

export const FrameworkTitle = styled.h3`
  color: #1e293b;
  font-size: 0.9375rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  margin: 0;
`;

export const FrameworkSubtitle = styled.p`
  color: #9ca3af;
  font-size: 0.75rem;
  line-height: 1.4;
  margin: 0.1875rem 0 0;
`;

export const FrameworkCount = styled.span`
  flex-shrink: 0;
  color: #6c5ce7;
  background: #ede9fe;
  font-size: 0.6875rem;
  font-weight: 600;
  padding: 0.1875rem 0.5rem;
  border-radius: 999px;
  white-space: nowrap;
`;

export const FrameworkTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  font-size: 0.75rem;
`;

export const FrameworkThead = styled.thead`
  & > tr > th {
    text-align: left;
    color: #94a3b8;
    font-size: 0.6875rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    padding: 0 0.5rem 0.4375rem;
    border-bottom: 1px solid #e5e7eb;
    white-space: nowrap;
  }
`;

export const FrameworkRow = styled.tr`
  & > td {
    padding: 0.5rem;
    border-bottom: 1px solid #f3f4f6;
    vertical-align: middle;
    color: #4b5563;
    line-height: 1.35;
  }

  &:last-child > td {
    border-bottom: none;
  }

  &:hover > td {
    background: #fafafa;
  }
`;

export const TierBadge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.375rem;
  height: 1.375rem;
  border-radius: 50%;
  font-size: 0.6875rem;
  font-weight: 700;
  color: ${({ $bg, $fg }) => $fg};
  background: ${({ $bg }) => $bg};
  flex-shrink: 0;
`;

export const FrameworkClass = styled.span`
  color: ${({ $accent }) => $accent};
  font-weight: 600;
  display: block;
  overflow-wrap: break-word;
`;

export const FrameworkRule = styled.span`
  color: #6b7280;
  display: block;
  overflow-wrap: break-word;
`;

export const WeightChip = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.375rem;
  padding: 0.125rem 0.375rem;
  border-radius: 0.25rem;
  font-size: 0.6875rem;
  font-weight: 700;
  color: ${({ $fg }) => $fg};
  background: ${({ $bg }) => $bg};
`;

export const FrameworkEmpty = styled.div`
  color: #9ca3af;
  font-size: 0.8125rem;
  text-align: center;
  padding: 1.75rem 0;
`;

export const AbbrevRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem 0.875rem;
  padding-top: 0.625rem;
  border-top: 1px solid #f3f4f6;
`;

export const AbbrevItem = styled.span`
  display: inline-flex;
  align-items: baseline;
  gap: 0.3125rem;
  font-size: 0.6875rem;
  color: #9ca3af;
`;

export const AbbrevKey = styled.strong`
  color: #6b7280;
  font-weight: 700;
`;
