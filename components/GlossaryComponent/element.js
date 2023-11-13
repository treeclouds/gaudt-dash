import styled from "styled-components";

export const Wrapper = styled.div`
  position: absolute;
  top: 115px;
  right: 0;
  width: 50%; /* Set the width to half of the viewport */
  height: calc(100vh - 117px); /* Cover the entire viewport height */
  z-index: 999;

  border-left: 1px solid #d0d5dd;
`;
