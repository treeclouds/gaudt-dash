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

export const Wrapper = styled.div`
  position: fixed;
  bottom: 20px;
  left: 20px;
  height: 100px;
  width: 22%;
  border-radius: 6px;
  background-color: white;
  z-index: 101;
  padding: 2% 2%;
`

export const WrapperRight = styled.div`
  position: fixed;
  bottom: 20px;
  left: 40%;
  height: 100px;
  width: 22%;
  border-radius: 6px;
  background-color: white;
  z-index: 101;
  padding: 2% 2%;
`

export const Color = styled.div`
  background-color:  ${(props) =>
    props.color ? props.color : "#FDF4DC"};
  height: 10px;
`

export const ContentWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(8, 25px);
  column-gap: 5px;
  margin-top: 1rem;
  .l1 {
    background-color: ${(props) =>
      props.pos === 0 ? `#FFD068` : props.pos === 1 ? "#F5F9EF" : "#FDF4DC"};
    height: 10px;
  }
  .l2 {
    background-color: ${(props) =>
      props.pos === 0 ? `#FFDF9A` : props.pos === 1 ? "#DAEED1" : "#F9E98C"};
    height: 10px;
  }
  .l3 {
    background-color: ${(props) =>
      props.pos === 0 ? `#FFEFCD` : props.pos === 1 ? "#C2E3C6" : "#F4BC6E"};
    height: 10px;
  }
  .l4 {
    background-color: ${(props) =>
      props.pos === 0 ? `#FFF7E4` : props.pos === 1 ? "#A5D6D1" : "#E49F78"};
    height: 10px;
  }
  .l5 {
    background-color: ${(props) =>
      props.pos === 0 ? `#F6EDEB` : props.pos === 1 ? "#9ACBE0" : "#C4716C"};
    height: 10px;
  }
  .l6 {
    background-color: ${(props) =>
      props.pos === 0 ? `#F5C7BD` : props.pos === 1 ? "#68B2CF" : "#AD5173"};
    height: 10px;
  }
  .l7 {
    background-color: ${(props) =>
      props.pos === 0 ? `#F1AD9E` : props.pos === 1 ? "#3385A5" : "#781C3D"};
    height: 10px;
  }
  .l8 {
    background-color: ${(props) =>
      props.pos === 0 ? `#EC6763` : props.pos === 1 ? "#3D4EA9" : "#8C2C2C"};
    height: 10px;
  }
`;