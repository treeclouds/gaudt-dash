import styled from "styled-components";

export const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 10% 1fr auto;

  margin: 2% 1%;
  .testing {
    border: 1px solid;
  }
`;

export const DetailSteps = styled.div`
  display: grid;
  margin: 1% 1%;
  .detail-steps {
    display: grid;
    grid-template-columns:10% 10% 1fr auto;
    padding: 1% 0;
    align-items:flex-start ;
    
  }

  .MuiPaper-elevation {
    border: none !important;
    box-shadow: none !important;
  }
  .MuiButtonBase-root {
    padding-left: 1.8rem !important;
    margin-top: -1rem !important;
  }
`;


export const DotWrapper = styled.div`
  display: grid;
  grid-template-columns: 9% auto;
  align-items: center;
  padding: 0 2.5%  ;

`;