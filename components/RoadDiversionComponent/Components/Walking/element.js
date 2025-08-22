import styled from "styled-components";

export const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 7.1% 1fr auto;
  column-gap: 0.7rem;
  margin: 3% 0 -15px 1%;

  .header {
    text-align: center;
    align-items: center;
    display: flex;
    justify-content: center;
    position: relative;
  }
`;

export const DetailSteps = styled.div`
  display: grid;
  grid-template-columns: 5% 1fr;
  align-items: center;
  margin-left: 2%;

  @media (min-width: 1440px) {
    grid-template-columns: 5% 1fr;
  }

  .background-custom {
    display: flex;
    background-color: #027948;
    height: 100%;
    align-items: flex-end;
    justify-content: center;
    border-radius: 0 0 15px 15px;
    img {
      margin-bottom: 0.2rem;
    }
  }
  .item-wrapper {
    position: relative;
  }
  .bullet {
    position: absolute;
    left: -1.1rem; /* aligned on MacBook 16" */
    width: 0.8rem;
    height: 0.8rem;
    background-color: #fff;
    border-radius: 50%;
  }
  @media (max-width: 1280px) {
    .bullet {
      position: absolute;
      left: -0.9rem; /* tweak this value to center inside the green line */
      border: 1px solid;
    }
  }

  @media (min-width: 1281px) {
    .bullet {
      position: absolute;
      left: -1.1rem; /* tweak this value to center inside the green line */
      border: 1px solid;
    }
  }

  .detail-steps {
    display: grid;
    grid-template-columns: 1.6rem 1fr auto;
    padding: 1% 0;
    align-items: flex-start;
  }
  .space-between {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 1rem;
  }

  .MuiPaper-elevation {
    border: none !important;
    box-shadow: none !important;
  }
  .MuiButtonBase-root {
    padding-left: 0 !important;
    margin-top: -1rem !important;
  }
`;

export const DotWrapper = styled.div`
  display: grid;
  grid-template-columns: 9% auto;
  align-items: center;
  padding: 0 2.5%;
`;

export const ContainerWalking = styled.div`
  position: relative;

  display: grid;
`;
