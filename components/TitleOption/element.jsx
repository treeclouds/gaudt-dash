import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  width: 320px;
  justify-content: space-between;
  align-items: center;
  p {
    margin: auto;
  }
`;

export const Title = styled.div`
  color: var(--gray-900, #101828);
  text-align: right;
  font-family: Inter;
  font-size: 18px;
  font-style: normal;
  font-weight: 600;
  line-height: 28px; /* 155.556% */
  text-transform: lowercase;
  :first-letter {
    text-transform: uppercase;
  }
`;


export const Icon = styled.div`
  display: flex;
  justify-content: center;
`