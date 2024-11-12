import styled from "styled-components";

export const Wrapper = styled.div`
  position: fixed;
  bottom: 20px;
  left: 20px;
  height: 100px;
  width: 30vw;
  border-radius: 6px;
  background-color: white;
  z-index: 101;

  display: grid;
  align-items: center;
  padding: 1% 1%;
`;

export const ContentWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  column-gap: 2px;

  .label-1 {
    background-color: #0000ff;
    height: 10px;
  }
  .label-2 {
    background-color: #f37ac5;
    height: 10px;
  }
  .label-3 {
    background-color: #52ff00;
    height: 10px;
  }
  .label-4 {
    background-color: #ffb7a1;
    height: 10px;
  }
`;
