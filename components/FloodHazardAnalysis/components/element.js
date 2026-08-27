// components/elements.js

import styled from "styled-components";

export const PanelWrapper = styled.div`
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

// components/elements.js

export const CriteriaTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 16px;
  border: 1px solid #ddd; // tambah border luar tabel
`;

export const TableHeaderCell = styled.th`
  text-align: left;
  border: 1px solid #ddd; // ganti dari border-bottom jadi full border
  padding: 12px;
`;

export const TableBodyCell = styled.td`
  border: 1px solid #ddd; // ganti dari border-bottom jadi full border
  padding: 12px;
  vertical-align: top;
`;
