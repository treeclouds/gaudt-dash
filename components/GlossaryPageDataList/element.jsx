import styled from "styled-components";

export const Wrapper = styled.div`
  display: grid;
  row-gap: 1rem;
  padding: 3%;
  height: calc(100vh - 338px);
  margin-top: 222px;
  overflow-y: auto;
  background-color:white ;
  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #e4e7ec; /* Replace with your desired thumb color */
  }

  .card-section {
    border: 1px solid #e4e7ec;
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 20px;
  }
  .last-item-section {
    background-color: #efeefc;
    display: flex;
    flex-direction: row;
    padding: 2% 5%;
    justify-content: space-between;
    align-items: center;
    max-height:65px ;
  }

  .modal-style {
    border: 2px solid red;
    background-color: #fff;
    border-radius: 6px;
    position: absolute;
    top: 50%;
    left: 50%;
    width: 400;
  }
`;

export const Container = styled.div`
  display: grid;
  grid-template-columns: 40% auto;

`;
