import styled from "styled-components";

export const WelcomeWrapper = styled.div`
  display: grid;
  text-align: left;

  padding: 5% 55% 5% 5%;
  background-image: url("/icons/logo-banner.svg");
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;

  color: white;
  .welcome-button-wrapper {
    display: grid;
    grid-template-columns: repeat(3, 1fr);

    border: 1px solid #d0d5dd;
    border-radius: 24px;
    background-color: white;
    margin-top: 1rem;
    margin-bottom: 2rem;

    div {
      cursor: pointer;
      padding: 4%;
      margin: 4% 5%;
      color: black;
      text-align: center;

      &:hover {
        border: 1px solid #d0d5dd;
        border-radius: 24px;
        color: #625adf;
        background: var(--gray-50, #f9fafb);
      }
    }
    .active {
      border-radius: 24px;
      border: 1px solid #d0d5dd;
      background-color: #625adf;
      color: white;
    }
  }
`;
