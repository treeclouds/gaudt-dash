import styled from "styled-components";

export const Wrapper = styled.div`
  position: absolute;
  top: 115px;
  right: 0;
  height: 100vh;
  width: 30vw;
  background-color: white;
  z-index: 101;
  overflow-y: auto;
  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #e4e7ec; /* Replace with your desired thumb color */
  }

  border-left: 1px solid #d0d5dd;
  border-top: 1px solid #d0d5dd;

  padding: 2% 2%;
  .header-section {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
  }
  .close-icon {
    cursor: pointer;
  }
`;
