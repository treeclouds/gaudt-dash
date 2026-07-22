import styled from "styled-components";
import { colors } from "../token";

export const Wrapper = styled.label`
  display: inline-flex;
  align-items: flex-start;
  gap: 10px;
  cursor: pointer;

  &.disabled {
    cursor: not-allowed;
    opacity: ${colors.buttonDisabledOpacity};
  }
`;

export const HiddenInput = styled.input`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
`;

export const Box = styled.span`
  flex-shrink: 0;
  width: ${colors.checkboxSize};
  height: ${colors.checkboxSize};
  border-radius: ${colors.checkboxRadius};
  border: 1.5px solid ${colors.borderDefault};
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  transition:
    background-color 0.15s,
    border-color 0.15s;

  &.checked {
    background: ${colors.primaryBg};
    border-color: ${colors.primaryBorder};
  }

  svg {
    width: 14px;
    height: 14px;
    color: #fff;
  }
`;

export const TextGroup = styled.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const Label = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: ${colors.textDefault};
`;

export const Description = styled.span`
  font-size: 13px;
  color: ${colors.textPlaceholder};
`;
