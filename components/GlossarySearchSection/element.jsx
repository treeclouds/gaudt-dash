import styled from "styled-components";

export const Wrapper = styled.div`
  position: absolute;
  width: 100%;
  background-color: #f9fafb;
  padding: 20px;
  min-height: 222px;
  .text-field {
    background-color: #fff !important;
  }
`;
export const PopularSection = styled.div`
  display: flex;
  flex-direction: row;
  gap:1rem;
`;
export const PopularItem = styled.div`
  cursor: pointer;
  min-width:100px;
  text-align: center;
  padding: 2px 8px;
  border-radius: 12px;
  background-color: #efeefc;
  color: #625adf;
  
`;
