import styled from "styled-components";

// === Card shell (mirrors ClassificationFramework) ===

export const MatrixCard = styled.div`
  background: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  padding: 0.875rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-width: 0;

  /* When the sidebar itself is expanded, span every grid track so the 9 state
     columns can spread across the full width instead of scrolling. */
  ${({ $fullWidth }) => $fullWidth && "grid-column: 1 / -1;"}
`;

export const MatrixHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
`;

export const MatrixTitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
`;

export const MatrixTitleMark = styled.span`
  width: 0.625rem;
  height: 0.625rem;
  border-radius: 0.1875rem;
  background: #6c5ce7;
  flex-shrink: 0;
`;

export const MatrixTitle = styled.h3`
  color: #1e293b;
  font-size: 0.9375rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  margin: 0;
`;

export const MatrixSubtitle = styled.p`
  color: #9ca3af;
  font-size: 0.75rem;
  line-height: 1.4;
  margin: -0.375rem 0 0;
`;

// === Table ===
// `table-layout: fixed` is what makes the state columns share the available
// width evenly — with `auto` every column would size to its own content.

export const MatrixTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  font-size: 0.75rem;
`;

export const MatrixThead = styled.thead`
  & > tr > th {
    text-align: center;
    color: #94a3b8;
    font-size: 0.6875rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    line-height: 1.25;
    padding: 0 0.375rem 0.4375rem;
    border-bottom: 1px solid #e5e7eb;
    vertical-align: bottom;
    white-space: nowrap;
    overflow-wrap: break-word;
    position: sticky;
    top: 0;
    background: #ffffff;
    z-index: 1;
  }
`;

// Full-width mode: the 9 state headers get a narrow share of the row, so let
// long class names wrap onto a second line instead of overflowing the cell.
export const StateHeadCell = styled.th`
  white-space: normal !important;
`;

export const MatrixRow = styled.tr`
  & > td {
    padding: 0.1875rem;
    border-bottom: 1px solid #f3f4f6;
    vertical-align: middle;
    text-align: center;
  }

  &:last-child > td {
    border-bottom: none;
  }

  &:hover > td {
    background: #fafafa;
  }
`;

export const HourCell = styled.td`
  text-align: left !important;
  color: #4b5563;
  font-weight: 600;
  white-space: nowrap;
  padding-left: 0.5rem !important;
`;

export const HeatCell = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 1.5rem;
  border-radius: 0.1875rem;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  color: ${({ $fg }) => $fg};
  background: ${({ $bg }) => $bg};
`;

export const RowTotal = styled.span`
  display: block;
  font-weight: 700;
  color: #334155;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  padding: 0 0.25rem;
`;

// === Compact (collapsed) chips ===

export const CompactCell = styled.span`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem;
  justify-content: flex-start;
  padding-left: 0.25rem;
`;

export const StateChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.1875rem;
  padding: 0.0625rem 0.375rem;
  border-radius: 999px;
  font-size: 0.6875rem;
  font-weight: 600;
  color: #1f2937;
  white-space: nowrap;
  background: ${({ $bg }) => $bg};
`;

export const StateDot = styled.span`
  width: 0.4375rem;
  height: 0.4375rem;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  flex-shrink: 0;
`;

// === Legend (expanded mode only) ===

export const LegendRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem 0.875rem;
  padding-top: 0.625rem;
  border-top: 1px solid #f3f4f6;
`;

export const LegendItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.3125rem;
  font-size: 0.6875rem;
  color: #9ca3af;
`;

export const LegendSwatch = styled.span`
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 0.125rem;
  background: ${({ $color }) => $color};
  flex-shrink: 0;
`;

export const MatrixEmpty = styled.div`
  color: #9ca3af;
  font-size: 0.8125rem;
  text-align: center;
  padding: 1.75rem 0;
`;
