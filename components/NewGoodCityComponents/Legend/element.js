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
  grid-template-columns: repeat(8, 1fr);
  column-gap: 2px;

  .label-1 {
    background-color: #f04438;
    height: 10px;
  }
  .label-2 {
    background-color: #f97066;
    height: 10px;
  }
  .label-3 {
    background-color: #f2a46a;
    height: 10px;
  }
  .label-4 {
    background-color: #f79009;
    height: 10px;
  }
  .label-5 {
    background-color: #fae451;
    height: 10px;
  }
  .label-6 {
    background-color: #f6d809;
    height: 10px;
  }
  .label-7 {
    background-color: #6ce9a6;
    height: 10px;
  }
  .label-8 {
    background-color: #12b76a;
    height: 10px;
  }
  .label-gte-8 {
    background-color: #12b76a;
    height: 10px;
  }
`;
