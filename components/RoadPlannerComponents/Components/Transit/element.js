import styled from "styled-components";

export const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 7.1% 1fr auto;
  column-gap: 0.7rem;
  margin: 3% 0 0 1%;
  .responsive-image {
    width: 35px;
    height: 35px;
    @media (min-width: 1440px) and (min-height: 1000px) {
      width: 39px;
      height: 39px;
    }
  }
  .header {
    text-align: center;
    align-items: center;
    display: flex;
    justify-content: center;
    height: 2rem;
    position: relative;
  }
  .color-div {
    position: absolute;
    width: 15.5px !important;

    background-color: ${(props) => {
      switch (props.type.toLowerCase()) {
        case "train":
          return "#f04438";
        case "bus":
          return "#3064B9";
        case "mrt":
        case "subway":
          return "#32D583";
        case "lrt":
        case "tram":
          return "#F79009";
        case "mikrotrans":
        case "angkot":
          return "#64B6E1";
        case "others":
          return "#663ABA";
        default:
          return "#663ABA";
      }
    }};
    bottom: -9px;
    height: 10px;
    @media (min-width: 1440px) and (min-height: 1000px) {
      width: 1rem;
    }
  }

`;

export const DetailSteps = styled.div`
  display: grid;
  margin: 0 0 1% 2.12%;
  grid-template-columns: 5% 1fr auto;
  column-gap: 1rem;
  align-items: center;

  .background-custom {
    display: flex;
    padding: 15% 10%;
    background-color: ${(props) => {
      switch (props.type.toLowerCase()) {
        case "train":
          return "#f04438";
        case "bus":
          return "#3064B9";
        case "mrt":
        case "subway":
          return "#32D583";
        case "lrt":
        case "tram":
          return "#F79009";
        case "mikrotrans":
        case "angkot":
          return "#64B6E1";
        case "others":
          return "#663ABA";
        default:
          return "#663ABA";
      }
    }};
    height: 100%;
    align-items: flex-end;
    border-radius: 0 0 15px 15px;
    @media (min-width: 1440px) and (min-height: 1000px) {
      padding: 15% 12%;

    }
  }

  .space-between {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 5rem;
  }
`;

export const DotWrapper = styled.div`
  display: grid;
  grid-template-columns: 9% auto;
  align-items: center;
  padding: 0 2.5%;
`;