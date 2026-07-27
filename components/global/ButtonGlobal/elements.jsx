import styled, { css } from "styled-components";
import { colors, buttonSizes } from "../token";

const variantStyles = {
  primary: css`
    background: ${colors.primaryBg};
    color: #ffffff;
    border: 1px solid ${colors.primaryBorder};

    &:hover:not(:disabled) {
      opacity: 0.9;
    }
  `,
  secondary: css`
    background: transparent;
    color: ${colors.primaryBg};
    border: 1px solid ${colors.primaryBorder};

    &:hover:not(:disabled) {
      background: rgba(108, 92, 231, 0.06);
    }
  `,
  danger: css`
    background: ${colors.dangerBg};
    color: #ffffff;
    border: 1px solid ${colors.dangerBorder};

    &:hover:not(:disabled) {
      opacity: 0.9;
    }
  `,
  dangerSecondary: css`
    background: transparent;
    color: ${colors.dangerBg};
    border: 1px solid ${colors.dangerBorder};

    &:hover:not(:disabled) {
      background: rgba(220, 38, 38, 0.06);
    }
  `,
  neutral: css`
    background: ${colors.neutralBg};
    color: ${colors.neutralText};
    border: 1px solid ${colors.neutralBorder};

    &:hover:not(:disabled) {
      background: #f9fafb;
    }
  `,
};

export const StyledButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  cursor: pointer;
  border-radius: ${({ $shape }) => ($shape === "pill" ? "999px" : "8px")};
  transition:
    background-color 0.15s,
    opacity 0.15s;

  padding: ${({ $size }) => buttonSizes[$size].padding};
  font-size: ${({ $size }) => buttonSizes[$size].fontSize};
  gap: ${({ $size }) => buttonSizes[$size].gap};

  ${({ $variant }) => variantStyles[$variant]}

  &:disabled {
    opacity: ${colors.buttonDisabledOpacity};
    cursor: not-allowed;
  }
`;

export const IconSlot = styled.span`
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;

  svg {
    font-size: 1.15em;
  }
`;
