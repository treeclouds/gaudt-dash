import styled from "styled-components";

export const MapCard = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
`;

export const MapCardTitle = styled.h3`
  color: #1e293b;
  font-size: 1rem;
  font-weight: 600;
  margin: 0;
  padding: 1rem 1.25rem 0;
`;

export const MapArea = styled.div`
  flex: 1;
  min-height: 0;
  position: relative;
`;

export const MapPlaceholder = styled.div`
  width: 100%;
  height: 100%;
  min-height: 420px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f0f4f8;
  color: #94a3b8;
  font-size: 1.5rem;
  font-weight: 600;
`;
