import styled from "styled-components";

export const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 7.1% 1fr auto;
  column-gap: 0.7rem;
  margin: 3% 0 0 1%;
  .header {
    text-align: center;
    align-items: center;
    display: flex;
    justify-content: center;
    height: 2rem;
    position: relative;
  }
  .color-div {
    position: absolute;
    width: 15.5px !important;
    background-color: #027948;

    bottom: -9px;
    height: 10px;
    @media (min-width: 1440px) and (min-height: 1000px) {
      width: 1rem;
    }
  }
  .responsive-image {
    width: 35px;
    height: 35px;
    @media (min-width: 1440px) and (min-height: 1000px) {
      width: 39px;
      height: 39px;
    }
  }
`;

export const DetailSteps = styled.div`
  display: grid;
  margin: 0 0 1% 2.12%;
  grid-template-columns: 5% 1fr auto;
  column-gap: .7rem;
  align-items: center;

  .background-custom {
    display: flex;
    padding: 15% 10%;

    background-color: #027948;
    height: 100%;
    align-items: flex-end;
    border-radius: 0 0 15px 15px;
    @media (min-width: 1440px) and (min-height: 1000px) {
      padding: 15% 12%;

    }
  }
  .detail-steps {
    display: grid;
    grid-template-columns: 2% 10% 1fr auto;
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
