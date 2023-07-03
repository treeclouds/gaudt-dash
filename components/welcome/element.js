import styled from "styled-components";

export const WelcomeWrapper = styled.div`
  display: grid;
  text-align: center;

  padding: 5% 30%;

  background: rgb(2, 0, 36);
  background: linear-gradient(
    90deg,
    rgba(2, 0, 36, 1) 0%,
    rgba(255, 255, 255, 1) 0%,
    rgba(238, 202, 255, 1) 41%
  );

  .welcome-button-wrapper {
    display: grid;
    grid-template-columns: repeat(3, 1fr);

    border: 1px solid #d0d5dd;
    border-radius: 24px;
    background-color: white;
    margin-top: 3rem;

    div {
      cursor: pointer;
      padding: 4%;
      margin: 4% 5%;
    }
    .active {
      border-radius: 24px;
      border: 1px solid #d0d5dd;
      background-color: #625adf;
      color: white;
    }
  }
`;
