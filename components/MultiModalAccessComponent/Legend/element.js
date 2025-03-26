import styled from "styled-components";

export const Wrapper = styled.div`
  position: fixed;
  bottom: 20px;
  left: 20px;
  height: 100px;
  width: 25vw;
  border-radius: 6px;
  background-color: white;
  z-index: 101;

  display: grid;
  align-items:center;
  padding: 1% 1% ;
`;

export const ContentWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  column-gap: 5px;
  .minute-15 {
    background-color: rgba(98, 90, 223, 0.8); /* Adjust alpha to match */
    height: 10px;
  }
  .minute-30 {
    background-color: rgba(70, 150, 190, 0.6); /* Darker blue, lower opacity */
    height: 10px;
  }
  .minute-60 {
    background-color: rgba(220, 170, 60, 0.6); /* Darker yellow-orange */
    height: 10px;
  }
  .minute-custom {
    background-color: rgba(34, 197, 94, 0.8); /* A shade of green */
    height: 10px;
  }
`;
