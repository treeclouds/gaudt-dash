import styled from "styled-components";
export const VaranasiLegendWrapper = styled.div`
  position: fixed;
  bottom: ${({ bottom }) => bottom || "130px"};
  left: ${({ left }) => left || "20px"};
  background: white;
  padding: 10px 14px;
  border-radius: 6px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  z-index: 101;
`;

export const VaranasiLegendTitle = styled.div`
  font-weight: bold;
  font-size: 13px;
  margin-bottom: 10px;
`;

export const VaranasiLegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
  font-size: 12px;

  &:last-child {
    margin-bottom: 0;
  }
`;

export const VaranasiLegendLine = styled.div`
  width: 30px;
  height: ${({ thick }) => (thick ? "6px" : "4px")};
  background-color: ${({ color }) => color};
  border-radius: 2px;
  flex-shrink: 0;
`;
