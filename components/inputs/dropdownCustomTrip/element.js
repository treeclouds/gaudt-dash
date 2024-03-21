import styled from "styled-components";

export const ChipWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  row-gap: 1rem;
  .chipset-style {
    padding: 1% 1%;
    border-radius: 5px;
  }
  .addingChip-icon {
    padding: 8% 8%;
    border-radius: 5px;
    width: 25px;
    padding-left: 1.5rem;

    span {
      display: none !important;
    }
  }
  .wrapper-add-section {
    position: relative;
  }
  .selection-section {

   
    width: 142px;
    border-radius: 8px;
    border: 1px solid var(--primary-300, #625adf);
    background: var(--base-white, #fff);

    padding: 5% 5% 2% 5%;
    margin: 5% 0 ;
    p {
      cursor: pointer;
    }
    p:hover {
      background: #f9fafb;
    }
  }
`;
