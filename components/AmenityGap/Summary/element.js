import styled from "styled-components";

export const Wrapper = styled.div`
  position: fixed;
  top: 115px; /* Adjust this value based on your requirement */
  bottom: 0;
  right: 0;
  z-index: 101;
  overflow-y: auto; /* Allows scrolling if content exceeds viewport height */
  padding: 2% 2%;
  width: 30vw;
  display: flex;
  flex-direction: column;
  justify-content: flex-end; /* Ensures the content aligns to the bottom */
  .dropdown-section {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 2%;
  }
`;

export const ContainerInfo = styled.div`
  display: grid;
  grid-template-columns: auto 1fr;
  column-gap: 1rem;
  background-color: white;
  padding: 5%;
  border-radius: 15px;
  align-items: center;
  margin-top: auto; /* Pushes ContainerInfo to the bottom of the wrapper */
`;