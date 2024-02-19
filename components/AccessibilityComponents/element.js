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
  border-radius: 8px;
  font-size: 14px;
`;

export const WrapperIconMap = styled.div`
 display: grid;
    justify-content: center;
    align-items: center;
    color: black;
    font-size: 12px;
    font-family: "Inter";
    text-align: center; 
    max-width: 100px; 
    p {
        max-width: 100%; 
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: normal; 
    }

    border: 1px dotted green ;
`