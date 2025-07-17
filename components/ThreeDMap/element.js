import styled from "styled-components";

export const MapWrapper = styled.div`
  width: 100%;
  height: 100%;
  min-height: 300px;
  position: relative;
`;

export const SearchBox = styled.input`
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 999;
  width: 80%;
  max-width: 300px;
  padding: 7.4px;
  font-size: 16px;
  border: 1px solid #ccc;
  background: white;

  @media (max-width: 768px) {
    width: 90%;
  }
`;
