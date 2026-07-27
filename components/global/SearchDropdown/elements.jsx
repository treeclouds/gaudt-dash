import styled from "styled-components";
import { colors } from "../token";

export const Wrapper = styled.div`
  position: relative;
  width: 100%;
  box-sizing: border-box;
`;

export const InputBox = styled.div`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  width: 100%;
  padding: 0 18px;
  border: 1px solid ${colors.borderDefault};
  border-radius: 12px;

  &:focus-within {
    border-color: ${colors.borderFocus};
  }
  background: rgba(255, 255, 255, 1);
`;

export const LeadingIconSlot = styled.span`
  display: flex;
  align-items: center;
  margin-right: 10px;
  flex-shrink: 0;
  color: #6b7280;
`;

export const TriggerInput = styled.input`
  flex: 1;
  border: none;
  outline: none;
  padding: 14px 0;
  font-size: 15px;
  color: ${colors.textDefault};
  background: transparent;

  &::placeholder {
    color: ${colors.textPlaceholder};
  }
`;

export const Chevron = styled.span`
  flex-shrink: 0;
  pointer-events: none;
  color: #374151;
  transform: ${({ $isOpen }) => ($isOpen ? "rotate(180deg)" : "rotate(0deg)")};
`;

export const Panel = styled.ul`
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  background: #fff;
  border-radius: 12px;
  box-shadow: ${colors.panelShadow};
  list-style: none;
  margin: 0;
  padding: 4px 0;
  max-height: 280px;
  overflow-y: auto;
  z-index: 1000;

  .empty-state {
    padding: 12px 18px;
    font-size: 15px;
    color: ${colors.textPlaceholder};
    text-align: center;
    cursor: default;
  }
`;

export const Item = styled.li`
  padding: 12px 18px;
  font-size: 15px;
  cursor: pointer;
  color: ${({ $active }) =>
    $active ? colors.itemActiveText : colors.textDefault};
  background: ${({ $active }) =>
    $active ? colors.itemActiveBg : "transparent"};
  font-weight: ${({ $active }) => ($active ? 600 : 400)};

  &:hover {
    background: ${({ $active }) =>
      $active ? colors.itemActiveBg : colors.itemHoverBg};
  }
`;

export const TriggerButton = styled.button`
  flex: 1;
  border: none;
  outline: none;
  padding: 14px 0;
  font-size: 15px;
  background: transparent;
  text-align: left;
  cursor: pointer;
  color: ${({ $hasValue }) =>
    $hasValue ? colors.textDefault : colors.textPlaceholder};
`;
