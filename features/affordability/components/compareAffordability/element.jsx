import styled from "styled-components";

export const Summary = styled.div`
  width: 24%;
  overflow: scroll;
  height: 600px;
  border-left: 1px solid var(--gray-300, #D0D5DD);
  padding: 20px;

  .switchLayer {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 24px;
  }

  .layer {
    display: flex;
    width: 50%;
    padding-bottom: 0px;
    justify-content: center;
    align-items: center; 
    cursor: pointer;
  }
  
  .active {
    border-bottom: 2px solid var(--primary-300, #625ADF);
  }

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

  .cardTable {
    width: 100%;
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