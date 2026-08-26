// components/elements.js

import styled from "styled-components";

export const PanelWrapper = styled.div`
  background: #f7f7f8;
  border-radius: 6px;
  padding: 16px 20px;
  height: 100%;
`;

export const PanelTitle = styled.h2`
  margin-top: 0;
  margin-bottom: 8px;
`;

export const PanelIntro = styled.p`
  margin: 0;
`;

export const CriteriaTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 16px;
`;

export const TableHeaderCell = styled.th`
  text-align: left;
  border-bottom: 2px solid #ddd;
  padding: 8px 6px;
`;

export const TableBodyCell = styled.td`
  border-bottom: 1px solid #eee;
  padding: 8px 6px;
  vertical-align: top;
`;
