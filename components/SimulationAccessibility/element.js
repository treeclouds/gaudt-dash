import Select from "@mui/material/Select";
import styled from "styled-components";

export const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 3% 20% 20% 20%;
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
  border: 1px solid #d0d5dd;
  border-radius: 8px;
  font-size: 14px;

  &:hover {
    border: 1px solid #d0d5dd;
    background-color: #f9fafb;
  }

  .active {
    border: 1px solid #d0d5dd;
    background-color: #f9fafb;
  }

  .label-dropdown {
    font-size: 14px;
    font-weight: 500;
    line-height: 20px; /* 142.857% */
  }
`;

export const CustomMarker = styled.div`
  .marker-container {
    position: relative;
    display: inline-block;
  }

  .dashed-circle {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 60px; /* Adjust size as needed */
    height: 60px; /* Adjust size as needed */
    margin-top: -30px; /* Half of the height */
    margin-left: -30px; /* Half of the width */
    border: 2px dashed blue; /* Adjust color and dash style as needed */
    border-radius: 50%;
    pointer-events: none; /* Prevent the circle from capturing mouse events */
  }
`;
