import styled from "styled-components";

export const ContainerDriving = styled.div`
  position: relative;
  display: flex;
  gap: 0;
  margin: 1rem 0;
  margin-left: -1rem; /* Geser ke kiri */
  width: 100%;

  @media (max-width: 1280px) {
    margin-left: -0.5rem;
  }

  .sidebar {
    position: relative;
    width: 4px;
    background: linear-gradient(to bottom, #45b2ef 0%, #45b2ef 100%);
    flex-shrink: 0;
    margin-right: 1rem; /* Kurangi spacing ke konten */

    /* Dot untuk start */
    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 12px;
      height: 12px;
      background: #45b2ef;
      border-radius: 50%;
      border: 3px solid #fff;
      box-shadow: 0 0 0 1px #45b2ef;
      z-index: 1;
    }

    /* Dot untuk finish */
    &::after {
      content: "";
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 12px;
      height: 12px;
      background: #45b2ef;
      border-radius: 50%;
      border: 3px solid #fff;
      box-shadow: 0 0 0 1px #45b2ef;
      z-index: 1;
    }
  }
`;

export const Wrapper = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;

  .description {
    line-height: 1.6;

    /* Reset semua spacing default dari HTML */
    * {
      margin: 0;
      padding: 0;
    }

    /* HIDE semua "Step by Step" heading dari backend */
    h1,
    h2,
    h3,
    h4,
    h5,
    h6 {
      display: none !important;
    }

    /* Style untuk setiap step */
    > p,
    > div {
      padding: 1rem 0;
      color: #4a5568;
      font-size: 0.95rem;
      line-height: 1.6;
      border-bottom: 1px solid #f0f0f0;

      /* Bold untuk instruksi utama */
      strong,
      b {
        font-weight: 600;
        color: #1a1a1a;
      }

      &:last-child {
        border-bottom: none;
        padding-bottom: 0;
      }

      &:first-child {
        padding-top: 0;
      }

      /* Remove empty paragraphs */
      &:empty {
        display: none;
      }
    }
  }
`;
