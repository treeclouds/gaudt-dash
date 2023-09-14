import styled from "styled-components";

export const Wrapper = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: 5% 1fr auto;
  margin-left: 13px;

 
  > div:not(:first-child) {
    border-bottom: 1px solid #e4e7ec;
    margin-left: 15px;
  }
  > div:last-child {
    margin-left: 0;
  }

  .description {
    padding: 0 2%;
  }
  .header {
    text-align: center;
    background-color: #45b2ef;
    align-items: center;
    display: flex;
    justify-content: center;
    min-height: 4rem;
  }

  
`;
