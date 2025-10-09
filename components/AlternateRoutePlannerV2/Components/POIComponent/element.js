import styled from "styled-components";

export const TableContainer = styled.div`
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  overflow: hidden;
`;

export const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed; /* Ini penting untuk column width konsisten */
`;

export const TableHeader = styled.thead`
  background: #f5f5f5;
`;

export const TableRow = styled.tr`
  &:nth-child(even) {
    background: #fafafa;
  }
`;

export const TableHeaderCell = styled.th`
  padding: 12px 8px;
  text-align: ${(props) => props.$align || "center"};
  font-weight: 500;
  color: #333;
  border-bottom: 1px solid #ddd;
  font-size: 14px;

  &:first-child {
    padding-left: 16px;
    text-align: left;
    width: ${(props) => {
      const routeCount = props.$routeCount || 2;
      // Kalau 1 route: 60%, 2 routes: 50%, 3+ routes: 40%
      if (routeCount === 1) return "60%";
      if (routeCount === 2) return "50%";
      return "40%";
    }};
  }
`;

export const TableCell = styled.td`
  padding: 10px 8px;
  text-align: center;
  font-size: 14px;
  color: #333;

  &:first-child {
    text-align: left;
    padding-left: 16px;
  }
`;

export const TableCellCenter = styled.td`
  padding: 10px 8px;
  text-align: center;
  font-size: 14px;
  color: #333;
`;

export const CategoryCell = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const CategoryIcon = styled.img`
  width: 18px;
  height: 18px;
`;

export const CategoryName = styled.span`
  color: #333;
  text-transform: capitalize;
`;

export const ColorDot = styled.span`
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${(props) => props.$color || "#6B7280"};
  margin-left: 6px;
  vertical-align: middle;
`;
