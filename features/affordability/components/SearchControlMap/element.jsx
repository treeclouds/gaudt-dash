import styled from "styled-components";

export const Wrapper = styled.div`
  position: fixed;
  width: 320px;
  top: ${props => props.positionTop ? props.positionTop : 150};
  left: 20px;
  z-index: 101;
`;

