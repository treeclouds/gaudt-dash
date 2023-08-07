import styled from "styled-components";

export const Wrapper = styled.div`
  position: absolute;
  top: 195px;
  right: 0;
  height: 48vmax;
  width: 30vw;
  background-color: white;
  z-index: 101;

  border-left: 1px solid #d0d5dd;
  border-top: 1px solid #d0d5dd;

  padding: 2% 2%;

  .current-destination{
    display: grid;
    align-items:flex-start;
    grid-template-columns: 1fr 5%  1fr ;
  }
`;


