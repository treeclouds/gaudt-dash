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

export const SearchpointAWrapper = styled(WrapperPoint)`
  width: 55px;
  height: 55px;
  border: 5px solid #fff; /* White border */
  background: linear-gradient(
    135deg,
    #f04438,
    #e0302a
  ); /* Gradient background */
  border-radius: 50%; /* Make it a circle */
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3); /* Add shadow for depth */
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold; /* Bold text if any */
  color: #fff; /* Text color */
`;

export const SearchpointBWrapper = styled(WrapperPoint)`
  width: 55px;
  height: 55px;
  background: linear-gradient(135deg, #007bff, #007bff);
  border: 5px solid #fff; /* White border */

  border-radius: 50%; /* Make it a circle */
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3); /* Add shadow for depth */
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold; /* Bold text if any */
  color: #007bff; /* Text color to match border */
`;



// Create a styled div for the transparent black overlay
export const LoadingOverlay = styled.div`
  position: fixed; /* Covers the entire viewport */
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5); /* Transparent black */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000; /* Ensure it's on top of other content */
`;
