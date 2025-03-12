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
  display: flex;
  align-items: stretch; /* Ensures children take full height */
  background-color: white;
  padding: 5% 12% 10% 5%;
  border-radius: 15px;
  margin-top: auto;
  gap: 2rem;
  min-height: 250px;
`;

export const Container = styled.div`
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  width: 50%;
`;

export const LegendContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  width: 50%;
`;

export const Circle = styled.div`
  position: absolute;
  bottom: -10px;
  border-radius: 50%;
  opacity: 0.9;
  display: flex;
  align-items: center;
  justify-content: center;
`;