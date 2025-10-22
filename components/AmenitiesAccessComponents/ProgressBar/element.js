import styled from "styled-components";

export const Wrapper = styled.div`
  display: grid;
  border: 1px solid #d0d5dd;
  border-radius: 10px;
  padding: 5%;
`;

export const BoxPanel = styled.div`
  .items-section {
    display: grid;
    grid-template-columns: 5% auto;
    align-items: flex-start;
  }
  .info-section {
    border-bottom: 1px dashed #d0d5dd;
  }
  .items-section-2 {
    display: grid;
    grid-template-columns: 5% auto;
    align-items: center;
  }
  &:last-of-type .info-section {
    border-bottom: none;
  }
  .chart-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    padding: 5%;
    place-items: center;
    margin: 2% 0;
  }
`;

export const ProgressContainer = styled.div`
  width: 100%;
  margin-top: 12px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 1rem;
`;

export const BarWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px; /* jarak aman antara bar dan text */
  max-width: 100%;
`;

export const Bar = styled.div`
  height: 20px;
  border-radius: 10px;
  background-color: ${({ color }) => color};
  width: ${({ width }) => width}%;
  min-width: 4px;
  max-width: 100%;
  transition: width 0.3s ease;
`;
export const ValueLabel = styled.span`
  color: #344054;
  font-weight: 500;
  white-space: nowrap;
`;
