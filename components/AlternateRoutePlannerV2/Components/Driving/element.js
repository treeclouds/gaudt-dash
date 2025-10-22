import styled from "styled-components";

export const Wrapper = styled.div`
  display: grid;
  grid-template-columns: auto 15%;
  margin-left: 0.5rem;
  padding: 0;

  .description {
    border-bottom: 1px solid #e4e7ec;
    padding: 12px 0;
  }
`;

export const ContainerDriving = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: 1rem auto;
  margin-left: 0.4rem;

  @media (max-width: 1280px) {
    margin-left: 0.5rem;
  }

  @media (min-width: 1281px) {
    margin-left: 0.4rem;
  }

  .sidebar {
    background-color: #45b2ef;
    height: 100%;

    /* Border radius untuk item pertama */
    ${(props) =>
      props.isFirst &&
      `
      border-top-left-radius: 0.5rem;
      border-top-right-radius: 0.5rem;
    `}

    /* Border radius untuk item terakhir */
    ${(props) =>
      props.isLast &&
      `
      border-bottom-left-radius: 0.5rem;
      border-bottom-right-radius: 0.5rem;
    `}
  }
`;

export const Bullet = styled.div`
  width: 10px;
  height: 10px;
  background-color: #ffffff;
  border-radius: 50%;
  position: absolute;
  left: 0.222rem;
  top: 50%;
  transform: translateY(-50%);
`;
