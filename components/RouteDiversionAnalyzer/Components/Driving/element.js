import styled from "styled-components";

export const Wrapper = styled.div`
  display: grid;

  grid-template-columns: auto 15%;
  margin-left: 1rem;

  padding: 10% 2%;
  .description {
    border-bottom: 1px solid #e4e7ec;
  }
`;

export const ContainerDriving = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: 1rem auto;
  margin-left: 1.3rem;
  margin-top: -20px;
  margin-bottom: -15px;

  @media (max-width: 1280px) {
    margin-left: 0.8rem;
  }

  @media (min-width: 1281px) {
    margin-left: 1.3rem;
  }

  .sidebar {
    background-color: #45b2ef;
    min-height: 4rem;
  }
`;
