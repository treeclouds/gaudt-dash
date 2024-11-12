import Select from "@mui/material/Select";
import styled from "styled-components";

export const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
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
  .upload-section {
    display: flex;
    align-items: center;
    justify-self: end; /* Aligns upload-section to the right in its grid column */
    gap: 0.5rem;
  }
  .dropdown-section {
    display: flex;
    flex-direction: row;
    gap: 2rem;
  }
  .btn-action-section {
    display: flex;
    flex-direction: row;
    gap: 1rem;
  }
`;

export const WrapperAction = styled.div`
  display: grid;
  grid-template-columns: 6% auto;
  column-gap: 1rem;
  border-bottom: 1px solid #d0d5dd;
  align-items: center;
  height: 80px;
  padding-left: 2%;
  button {
    margin-right: 1rem;
  }
`;
