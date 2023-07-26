import styled from "styled-components";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import ListItemText from "@mui/material/ListItemText";

export const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 3% 25% 20% 25%;
  column-gap: 1rem;
  border-bottom: 1px solid #d0d5dd;
  align-items: center;
  height: 80px;
  padding-left: 2%;
`;

export const CustomTimeWrapper = styled.div`
  padding: 0 10%;
`;
export const StyledSelect = styled(Select)`
  border-radius: 8px;
  font-weight: bold;
  font-size: 14px !important;

`;
export const StyledMenuItem = styled(MenuItem)`
  font-family: "Inter" !important;
  font-size: 14px !important;
  font-weight: bold !important;
`;

export const StyledListItemText = styled(ListItemText)`
  font-family: "Inter" !important;
  font-size: 14px !important;
  font-weight: bold !important;
`;
