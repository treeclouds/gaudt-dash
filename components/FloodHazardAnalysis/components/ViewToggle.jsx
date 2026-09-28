import styled from "styled-components";
import { colors } from "../../global/token";

const Wrapper = styled.div`
  display: inline-flex;
  background: #fff;
  border: 1px solid ${colors.borderDefault};
  border-radius: 8px;
  padding: 7px;
  box-shadow: ${colors.panelShadow};
`;

const Button = styled.button`
  border: none;
  outline: none;
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: ${({ $active }) => ($active ? 600 : 400)};
  color: ${({ $active }) => ($active ? "#fff" : colors.textDefault)};
  background: ${({ $active }) => ($active ? colors.primaryBg : "transparent")};
  cursor: pointer;
  transition:
    background 0.15s ease,
    color 0.15s ease;
`;

const ViewToggle = ({ value, onChange, options }) => {
  return (
    <Wrapper>
      {options.map((opt) => (
        <Button
          key={opt.value}
          $active={value === opt.value}
          onClick={() => onChange(opt.value)}
          type="button"
        >
          {opt.label}
        </Button>
      ))}
    </Wrapper>
  );
};

export default ViewToggle;
