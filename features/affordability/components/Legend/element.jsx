import styled from "styled-components";

export const Wrapper = styled.div`
  position: fixed;
  bottom: 20px;
  left: 20px;
  height: 100px;
  width: 50%;
  border-radius: 6px;
  background-color: white;
  z-index: 101;
  padding: 2% 2%;
`;

export const Color = styled.div`
  background-color:  ${(props) =>
    props.color ? props.color : "#FDF4DC"};
  height: 10px;
`

export const ContentWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(8, 70px);
  column-gap: 5px;
  margin-top: 1rem;
  .l1 {
    background-color: ${(props) =>
      props.pos === 0 ? `#FFD068` : props.pos === 1 ? "#F5F9EF" : "#FDF4DC"};
    height: 10px;
  }
  .l2 {
    background-color: ${(props) =>
      props.pos === 0 ? `#FFDF9A` : props.pos === 1 ? "#DAEED1" : "#F9E98C"};
    height: 10px;
  }
  .l3 {
    background-color: ${(props) =>
      props.pos === 0 ? `#FFEFCD` : props.pos === 1 ? "#C2E3C6" : "#F4BC6E"};
    height: 10px;
  }
  .l4 {
    background-color: ${(props) =>
      props.pos === 0 ? `#FFF7E4` : props.pos === 1 ? "#A5D6D1" : "#E49F78"};
    height: 10px;
  }
  .l5 {
    background-color: ${(props) =>
      props.pos === 0 ? `#F6EDEB` : props.pos === 1 ? "#9ACBE0" : "#C4716C"};
    height: 10px;
  }
  .l6 {
    background-color: ${(props) =>
      props.pos === 0 ? `#F5C7BD` : props.pos === 1 ? "#68B2CF" : "#AD5173"};
    height: 10px;
  }
  .l7 {
    background-color: ${(props) =>
      props.pos === 0 ? `#F1AD9E` : props.pos === 1 ? "#3385A5" : "#781C3D"};
    height: 10px;
  }
  .l8 {
    background-color: ${(props) =>
      props.pos === 0 ? `#EC6763` : props.pos === 1 ? "#3D4EA9" : "#8C2C2C"};
    height: 10px;
  }
`;
