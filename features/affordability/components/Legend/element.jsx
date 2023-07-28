import styled from "styled-components";

export const Wrapper = styled.div`
  position: fixed;
  bottom: 20px;
  left: 20px;
  height: 100px;
  width: 45vw;
  border-radius: 6px;
  background-color: white;
  z-index: 101;
  padding: 2% 2%;
`;

export const ContentWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(8, 70px);
  column-gap: 5px;
  margin-top: 1rem;
  .l1 {
    background-color: #FFD068;
    height: 10px;
  }
  .l2 {
    background-color: #FFDF9A;
    height: 10px;
  }
  .l3 {
    background-color: #FFEFCD;
    height: 10px;
  }
  .l4 {
    background-color: #FFF7E4;
    height: 10px;
  }
  .l5 {
    background-color: #F6EDEB;
    height: 10px;
  }
  .l6 {
    background-color: #F5C7BD;
    height: 10px;
  }
  .l7 {
    background-color: #F1AD9E;
    height: 10px;
  }
  .l8 {
    background-color: #EC6763;
    height: 10px;
  }
  
`;
