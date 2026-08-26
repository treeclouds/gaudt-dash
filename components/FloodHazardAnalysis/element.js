import styled from "styled-components";

export const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 20% 20% 20%;
  column-gap: 1rem;
  border-bottom: 1px solid #d0d5dd;
  align-items: center;
  height: 80px;
  padding-left: 2%;
`;

// Di file styled component kamu
export const MapDisclaimer = styled.div`
  position: absolute;
  bottom: ${({ bottom }) => bottom || "10px"};
  left: ${({ left }) => left || "25px"};
  z-index: 10;
  background: rgba(255, 255, 255, 1);
  backdrop-filter: blur(2px);
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 10px;
  color: #555;
  line-height: 1.4;
  pointer-events: none;
`;
