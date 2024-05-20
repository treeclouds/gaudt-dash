import Select from "@mui/material/Select";
import styled from "styled-components";

export const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 6% 20% 6% 20%;
  column-gap: 1rem;
  border-bottom: 1px solid #d0d5dd;
  align-items: center;
  height: 80px;
  padding-left: 2%;
  .red-dot {
    margin-right: 1rem;
    width: 10px;
    height: 10px;
    background-color: red;
    border-radius: 50%;
    display: inline-block;
  }
  .blue-dot {
    margin-right: 1rem;
    width: 10px;
    height: 10px;
    background-color: blue;
    border-radius: 50%;
    display: inline-block;
  }
`;

export const CustomTimeWrapper = styled.div`
  padding: 0 10%;
`;
export const StyledSelect = styled(Select)`
  border: 1px solid #d0d5dd;
  border-radius: 8px;
  font-size: 14px;

  &:hover {
    border: 1px solid #d0d5dd;
    background-color: #f9fafb;
  }
`;

export const WrapperPoint = styled.div`
  display: grid;
  color: white;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  text-align: center;
  align-items: center;

  font-weight: 500;
`;
