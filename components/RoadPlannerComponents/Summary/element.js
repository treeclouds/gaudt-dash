import styled from "styled-components";

export const Wrapper = styled.div`
  position: absolute;
  top: 115px;
  right: 0;
  height: 92vh;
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

  .current-destination {
    display: grid;
    grid-template-columns: 1fr 10% 1fr;
    align-items: flex-start;
    border-radius: 6px;
  }
  .dotted-line {
    border: none;
    border-top: 2px dashed #000; /* Set the color and style of the dots */
  }
`;

export const CO2Wrapper = styled.div`
  display: grid;
  border: 1px solid #d0d5dd;
  padding: 1% 5%;
  border-radius: 6px;
  .icon-label {
    color: #625adf;
    display: grid;
    grid-template-columns: 8% 1fr;
    align-items: center;
    margin-top: 10px;
  }
  .border-dotted {
    border-bottom: 1px dotted #d0d5dd;
  }
  .bad-result{
    color: var(--error-500, #F04438);
  }
  .good-result{
    color: var(--success-500, #12B76A);
  }
`;

export const TravelDetailWrapper = styled.div`
  display: grid;
`;
export const WalkingCardWrapper = styled.div`
  display: grid;
  grid-template-columns: 13% 1fr;

  margin: 1% 1% -3% 1%;
`;
export const WalkingCardDetailWrapper = styled.div`
  display: grid;
  grid-template-columns: 10% 1fr;
`;
export const TransitCardWrapper = styled.div`
  display: grid;
  grid-template-columns: 10% 1fr;
  margin: 2% 0;
`;

export const EstimateWrapper = styled.div`
  display: grid;
  grid-template-columns: 10% 1fr;
  background-color: #efeefc;
  padding: 16px 10px;
  border-radius: 8px;
  margin-bottom: 5%;
`;

export const SummaryMenu = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin-bottom: 5%;
  border-bottom: 1px solid #475467;

  cursor: pointer;
  .header-summary {
    display: flex;
    flex-direction: row;
    align-items: center; /* Vertically center items */
    justify-content: center; /* Horizontally center items */

    padding: 5% 0;
    text-align: center;
  }
  .summary-detail {
    text-align: center;
  }
  .active {
    border-bottom: 2px solid #625adf;
    color: #625adf;
  }
`;

export const EmptyCO2 = styled.div`
  display: flex;
  align-items: center;
  padding: 5%;
  border-radius: 6px;
  border: 1px dashed var(--warning-600, #dc6803);
  background: var(--warning-25, #fffcf5);
  color: var(--warning-600, #dc6803);
`;

export const DrivingWrapperImage = styled.div`
  position: relative;
  .responsive-image {
    width: 34px;
    height: 34px;
    @media (min-width: 1440px) and (min-height: 1000px) {
      width: 38px;
      height: 38px;
    }
  }

  .blue-driving {
    position: absolute;
    background-color: #45b2ef;
    width: 16px;
    right: 16px;
    @media (min-width: 1440px) and (min-height: 1000px) {
      right: 20px;
    }
  }

  .blue-driving-end {
    top: -10px;
    height: 20px;

  }

  .blue-driving-start {
    top: 23px;
    z-index: 20;
    height: 40px;

  }
`;
