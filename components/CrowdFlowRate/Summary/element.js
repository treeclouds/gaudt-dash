import styled from "styled-components";

export const Wrapper = styled.div`
  position: fixed; /* Changed to fixed to ensure it stays fixed relative to the viewport */
  top: 115px; /* Adjust this value based on your requirement */
  bottom: 0; /* Set bottom to 0 to ensure it stretches to the bottom of the viewport */
  right: 0;
  width: 35vw;
  background-color: white;
  z-index: 101;
  overflow-y: auto; /* Add overflow-y auto to allow scrolling if content exceeds viewport height */

  border-left: 1px solid #d0d5dd;
  padding: 2% 2%;

  .destination-section {
    display: grid;
    align-items: start;

    grid-template-columns: 1fr 1fr;
    column-gap: 1rem;
  }
  .grey-line {
    height: 100%;
    border: 1px solid #d0d5dd;
    margin-right: 1rem;
  }

  .header-title {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: normal;
  }
`;
