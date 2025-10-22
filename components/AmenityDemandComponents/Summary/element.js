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
  pointer-events: none;
  .dropdown-section {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 2%;
  }
  .dropdown-section,
  .MuiFormControl-root {
    pointer-events: auto;
  }
`;

export const ContainerInfo = styled.div`
  display: flex;
  background-color: rgba(255, 255, 255, 0.4);
  border-radius: 15px;
  margin-top: auto;
  gap: 2rem;
  min-height: 280px;
  padding: clamp(1rem, 4vh, 2.5rem) clamp(1.5rem, 4vw, 6rem)
    clamp(1rem, 4vh, 2.5rem) clamp(0.5rem, 2vw, 2rem);

  position: relative;
  overflow: hidden;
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

  border-radius: 50%;
  opacity: 0.9;
  display: flex;
  align-items: center;
  justify-content: center;

  animation: scaleFadeIn 0.4s ease-in-out forwards;

  @keyframes scaleFadeIn {
    from {
      opacity: 0;
      transform: scale(0.5);
    }
    to {
      opacity: 0.9;
      transform: scale(1);
    }
  }
`;
