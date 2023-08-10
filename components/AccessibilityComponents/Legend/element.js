import styled from "styled-components";

export const Wrapper = styled.div`
  position: fixed;
  bottom: 20px;
  left: 20px;
  height: 100px;
  width: 25vw;
  border-radius: 6px;
  background-color: white;
  z-index: 101;
  padding: 2% 2%;
`;

export const ContentWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  column-gap: 5px;
  margin-top: 1rem;
  .minute-15 {
    background-color: #625adf;
    height: 10px;
  }
  .minute-30 {
    background-color: #64B6E1;
    height: 10px;
  }
  .minute-60 {
    background-color: #FEC84B;
    height: 10px;
  }
  .minute-custom {
    background-color: #F79009;
    height: 10px;
  }
`;
