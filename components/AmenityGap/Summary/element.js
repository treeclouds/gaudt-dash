import styled from "styled-components";

export const Wrapper = styled.div`
  position: fixed;
  top: 115px; /* Adjust this value based on your requirement */
  bottom: 0;
  right: 0;
  z-index: 101;
  overflow-y: auto; /* Allows scrolling if content exceeds viewport height */
  padding: 2% 2%;
  width: 33vw;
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
  align-items: stretch; /* Ensures children take full height */
  background-color: rgba(255, 255, 255, 0.4);

  padding: 5%;
  border-radius: 15px;
  margin-top: auto;
  gap: 2rem;
`;

export const Container = styled.div`
  margin-top: -1rem;
  .item-color {
    display: flex;
    flex-direction: row;
    gap: 10px;
    align-items: center;
  }
`;

