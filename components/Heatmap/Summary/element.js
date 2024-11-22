import styled from "styled-components";

export const Wrapper = styled.div`
  position: absolute;
  top: 115px;
  right: 0;
  height: 88vh;
  width: 28vw;
  background-color: white;
  z-index: 2;
  overflow-y: auto;
  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #e4e7ec; /* Replace with your desired thumb color */
  }

  border-left: 1px solid #d0d5dd;
  border-top: 1px solid #d0d5dd;

  .header-section {
    padding: 2% 5%;

    display: flex;
    flex-direction: row; /* Default, but keeping it for clarity */
    justify-content: space-between;
    align-items: center; /* Ensures vertical alignment on the same line */
  }

  .title-section-insight {
    display: flex;
    flex-direction: column;
    margin-top: 5%;
  }
  .title-section {
    display: flex;
    flex-direction: row;
    gap: 5px;
    margin-top: 5%;
  }

  .t18-semibold {
    font-weight: bold; /* Makes the text bold */
    margin: 0; /* Removes any default margins from <p> */
  }

  .close-icon {
    cursor: pointer; /* Adds pointer cursor for the icon */
  }
`;
