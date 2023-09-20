import styled from "styled-components";

export const Box = styled.div`
  display: flex;
  width: 100%;
  padding: 16px 14px;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
  border-radius: 6px;
  border: 1px solid var(--gray-300, #d0d5dd);
  background: var(--base-white, #fff);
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

export const Body = styled.div`
  gap: 4px;
  width: 100%;
`;

export const Row = styled.div`
  display: grid;
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;

export const Col = styled.div`
  display: grid;
  flex-direction: col;
  align-items: center;
  gap: 8px;
`

export const Value = styled.div`
  color: var(--gray-900, #101828);

  /* T16/Bold */
  font-family: Inter;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 24px; /* 150% */
`;

export const Label = styled.div`
  color: var(--base-black, #000);

  /* T14/Regular */
  font-family: Inter;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px; /* 142.857% */
`;

export const Divider = styled.hr`
  width: 95%;
  border-top: 3px dashed #bbb;
  margin: 0;
`;
