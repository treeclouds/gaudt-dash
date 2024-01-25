import styled from "styled-components";

export const ChipWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  row-gap: 1rem;
  .chipset-style {
    padding: 10% 2%;
    border-radius: 5px;
    width: 155px;
  }
  .text-to{
      color: #625ADF;
      font-family: Inter;
font-size: 14px;
font-style: normal;
font-weight: 400;
line-height: 20px;
    }
  .addingChip-icon {
    padding: 8% 8%;
    border-radius: 8px;
    width: 40px;
    height: 40px;
    padding-left: 1.5rem;

    background-color: #EFEEFC;
    border: 1px solid #625ADF;
    span {
      display: none !important;
    }
 
   
  }
  .wrapper-add-section {
    position: relative;
  }
  .selection-section {
    position: absolute;

    top: 34px;
    right: 38px;
    width: 142px;
    border-radius: 8px;
    border: 1px solid var(--primary-300, #625adf);
    background: var(--base-white, #fff);

    padding: 5% 5% 2% 5%;
    p {
      cursor: pointer;
    }
    p:hover {
      background: #f9fafb;
    }
  }
`;
