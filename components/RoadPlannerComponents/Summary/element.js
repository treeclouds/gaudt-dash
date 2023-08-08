import styled from "styled-components";

export const Wrapper = styled.div`
  position: absolute;
  top: 195px;
  right: 0;
  height: 47.8vmax;
  width: 30vw;
  background-color: white;
  z-index: 101;
  overflow-y: auto ;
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
    align-items: flex-start;
    grid-template-columns: 1fr 5% 1fr;
  }
`;

export const CO2Wrapper = styled.div`
  display: grid;
  border: 1px solid #d0d5dd;
  padding: 16px 14px;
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
`;

export const TravelDetailWrapper = styled.div`
  display:grid;

`