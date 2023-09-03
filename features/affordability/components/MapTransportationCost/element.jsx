import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  width: 100%;
  height: 600px;
`;

export const MapContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 80%;
  height: 600px;
  height: 100%;
`;

export const FilterContainer = styled.div`
  display: flex;
  width: 100%;
  padding: 16px 20px;
  flex-direction: row;
  /* justify-content: center; */
  align-items: flex-start;
  gap: 10px;
  border-bottom: 1px solid var(--gray-300, #d0d5dd);
  background: var(--base-white, #fff);
  .label {
    padding-top: 16px;
    color: var(--base-black, #000);
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
  }
  .inputContainer {
    display: flex;
    height: 48px;
    width: 320px;
    align-items: center;
  }
  .rightContent {
    margin-left: auto;
    position: relative;
  }
  .btnCompare {
    cursor: pointer;
    display: flex;
    padding: 12px 20px;
    justify-content: center;
    align-items: flex-end;
    color: white;
    gap: 8px;
    border-radius: 40px;
    border: 1px solid var(--primary-300, #625adf);
    background: var(--primary-300, #625adf);
    /* Shadow/xs */
    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
  }
  
  .btn {
    cursor: pointer;
  }
`;

export const Summary = styled.div`
  width: 28%;
  overflow: scroll;
  height: 600px;
  border-left: 1px solid var(--gray-300, #D0D5DD);
  padding: 20px;

  .title {
    display: flex;
    width: 100%;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
  }

  .location {
    display: flex;
    align-items: center;
    gap: 2px;
    
  }

  .iconLabel {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2px;
    text-decoratoin: 
  }

  .description {
    margin-top: 8px;
    flex-direction: column;
    color: var(--gray-600, #475467);
  }

  .shortDistance {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    margin-top: 20px;
    margin-bottom: 20px;
    gap: 16px;
  }
  
  .contentCard {
    display: flex;
    width: 100%;
    padding: 16px 14px;
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
    border-radius: 6px;
    border: 1px solid var(--gray-300, #d0d5dd);
    background: var(--base-white, #fff);
  }

  .cardTitle {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .textTitleCard {
    color: var(--primary-300, #625adf);
    font-family: Inter;
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
    line-height: 20px;
  }

  .cardContent {
    display: flex;
    flex-direction: row;
    align-items: center;
    margin-left: 4px;
    gap: 4px;
  }

  .cardValue {
    color: var(--gray-900, #101828);
    font-family: Inter;
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 24px;
  }

  .cardParam {
    color: var(--base-black, #000);
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 20px;
  }

  .dashed {
    border-top: 1px dashed #d0d5dd;
    width: 100%;
  }
  

  .chart {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }
`;


export const SummaryEmpty = styled.div`
  display: flex;
  width: 320px;
  padding: 16px 14px;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  border-radius: 6px;
  border: 1px dashed var(--gray-400, #98A2B3);
  background: var(--base-white, #FFF);
  color: var(--gray-400, #98A2B3);
`