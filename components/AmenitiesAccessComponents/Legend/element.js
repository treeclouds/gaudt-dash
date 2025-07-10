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
  grid-template-columns: repeat(9, 1fr);
  column-gap: 2px;

  .label-0-9 {
    background-color: #d0d0d0;
    height: 10px;
  }
  .label-10-19 {
    background-color: #f97066;
    height: 10px;
  }
  .label-20-29 {
    background-color: #f2a46a;
    height: 10px;
  }
  .label-30-39 {
    background-color: #f79009;
    height: 10px;
  }
  .label-40-49 {
    background-color: #fae451;
    height: 10px;
  }
  .label-50-59 {
    background-color: #f6d809;
    height: 10px;
  }
  .label-60-69 {
    background-color: #6ce9a6;
    height: 10px;
  }
  .label-70-79 {
    background-color: #12b76a;
    height: 10px;
  }
  .label-80-plus {
    background-color: #0f8a56;
    height: 10px;
  }
`;
