// components/elements.js

import styled from "styled-components";

export const PanelWrapper = styled.div`
  border-radius: 6px;
  padding: 16px 20px;
  height: 100%;
`;

export const PanelTitle = styled.h2`
  color: #101828;
  margin-top: 0;
  margin-bottom: 8px;
  padding-bottom: 12px;
  border-bottom: 1px solid #eaecf0;
`;

export const IntroText = styled.p`
  margin: 0 0 8px 0;
`;

export const IntroList = styled.ol`
  margin: 0 0 16px 0;
  padding-left: 20px;
`;

export const IntroSubList = styled.ol`
  margin: 4px 0 8px 0;
  padding-left: 20px;
  list-style-type: lower-alpha;
`;

export const WeightsText = styled.p`
  margin: 0 0 16px 0;
`;

export const CriteriaTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  border: 1px solid #ddd;
`;

export const TableHeaderCell = styled.th`
  text-align: left;
  border: 1px solid #ddd;
  padding: 12px;
`;

export const TableBodyCell = styled.td`
  border: 1px solid #ddd;
  padding: 12px;
  vertical-align: top;
`;
