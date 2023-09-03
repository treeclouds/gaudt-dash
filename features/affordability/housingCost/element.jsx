import styled from "styled-components";

export const Container = styled.div`
  width: 100vw;
  height: 600px;
`;

export const SplitContainer = styled.div `
  display: flex;
  flex-direction: row;
  width: 100%;
`
export const HalfMap = styled.div `
  width: 75%;
  height: 600px;
  background-color: blue;
`

export const SummaryContent = styled.div `
  overflow: scroll;
  display: flex;
  flex-direction: column;
  gap: 20px;
  height: 600px;
  width: 25%;
  padding: 20px;
  border-left: 1px solid var(--gray-300, #D0D5DD);
  background: var(--base-white, #FFF);
`

