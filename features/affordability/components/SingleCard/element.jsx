import styled from "styled-components";

export const Box = styled.div`
  display: flex;
  width: 320px;
  padding: 16px 14px;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;

  ${(props) =>
    props.border
      ? "border-radius: 6px; border: 1px solid var(--gray-300, #D0D5DD); background: var(--base-white, #FFF)"
      : null};
`;

export const Content = styled.div`
  display: flex;
  width: 292px;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
`;

export const IconTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: Inter;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 20px; /* 142.857% */
  ${(props) => (props.color ? `color: ${props.color}` : "color: black")};
`;

export const Body = styled.div `
    display: flex;
    align-items: center;
    gap: 2px;
`

export const Value = styled.p `
    color: var(--gray-900, #101828);
    /* T16/Bold */
    font-family: Inter;
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 24px; /* 150% */
`

export const Param = styled.p `
    color: var(--base-black, #000);
    font-family: Inter;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 20px; /* 142.857% */
`