import styled from "styled-components";

export const Wrapper = styled.div`
  position: absolute;
  width: 320px;
  top: 256px;
  left: 9px;
  z-index: 101;
  .text-search {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;
    height: 100%;
    border: none;
    outline: none;
    font-size: 14px;
  }
`;
