import styled from "styled-components";

export const Container = styled.div`
  width: 100%;
  height: calc(100vh - 116px);
  position: relative;
`;

export const SplitContainer = styled.div `
  display: flex;
  flex-direction: row;
  width: 100%;
`
export const HalfMap = styled.div `
  width: 75%;
  background-color: blue;
`

export const SummaryContent = styled.div `
  overflow: scroll;
  display: flex;
  flex-direction: column;
  gap: 20px;
  height: calc(100vh - 116px);
  width: 25%;
  padding: 20px;
  border-left: 1px solid var(--gray-300, #D0D5DD);
  background: var(--base-white, #FFF);
`

