import styled from 'styled-components';

export const Container = styled.div`
  position: relative;
  display: flex;
  width: 100%;
  height: ${({ height }) => height || 20}px;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid #ccc;
  background: #fff;
`;

export const RedBar = styled.div`
  height: 100%;
  background-color: #e74c3c;
  width: ${({ width }) => width}%;
  transition: width 0.5s ease-in-out;
`;

export const BlueBar = styled.div`
  height: 100%;
  background-color: #3498db;
  width: ${({ width }) => width}%;
  transition: width 0.5s ease-in-out;
`;
export const MiddleLine = styled.div`
  position: absolute;
  left: 50%;
  top: 0;
  height: 100%;
  width: 1px;
  background-color: #222;
  z-index: 1;
`;

export const LabelWrapper = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 10px;
  font-size: 12px;
  font-weight: bold;
  color: #fff;
  z-index: 2;
`;
