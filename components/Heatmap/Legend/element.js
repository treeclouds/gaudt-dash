import styled from "styled-components";

export const Wrapper = styled.div`
  position: fixed;
  bottom: 20px;
  left: 20px;
  height: 140px;
  width: 55vw;
  border-radius: 6px;
  background-color: white;
  z-index: 101;

  display: grid;
  align-items: center;
  padding: 1% 1%;
`;

export const ContentWrapper = styled.div`
  display: flex;
  justify-content: space-around; /* Center the circles */
  gap: 20px; /* Adjust spacing between the circles */
  align-items: flex-end; /* Align text lines properly */
  text-align: center;

  .circle-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 1rem;
    border-right: 1px solid #d0d5dd;
    padding-right: 5%;
  }
  div:last-child {
    border-right: none;
  }

  .circle {
    border-radius: 50%;
    margin-bottom: 8px; /* Space between the circle and the first label */
  }

  .circle-1 {
    background-color: #d0d5dd;
    width: 30px;
    height: 30px;
  }

  .circle-2 {
    background-color: #d0d5dd;
    width: 20px;
    height: 20px;
  }

  .circle-3 {
    background-color: #d0d5dd;
    width: 15px;
    height: 15px;
  }

  .label {
    text-align: left;
  }

  .sub-label {
    text-align: left;

    color: #666; /* Subtle color for the sub-label */
  }
  p {
    margin: 0px;
  }
`;
