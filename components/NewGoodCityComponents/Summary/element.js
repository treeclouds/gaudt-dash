import styled from "styled-components";

export const Wrapper = styled.div`
  position: fixed; /* Changed to fixed to ensure it stays fixed relative to the viewport */
  top: 115px; /* Adjust this value based on your requirement */
  bottom: 0; /* Set bottom to 0 to ensure it stretches to the bottom of the viewport */
  right: 0;
  width: 30vw;
  background-color: white;
  z-index: 101;
  overflow-y: auto; /* Add overflow-y auto to allow scrolling if content exceeds viewport height */

  border-left: 1px solid #d0d5dd;
  padding: 2% 2%;

  .destionation-section {
    display: grid;
    align-items: start;

    grid-template-columns: 1fr 1px 1fr;
    column-gap: 1rem;
  }
  .grey-line {
    height: 100%;
    border: 1px solid #d0d5dd;
    margin-right: 1rem;
  }
`;

export const SummaryWrapper = styled.div`
  display: grid;
  align-items: start;
  grid-template-columns: 7% 1fr;

  .red-dot {
    width: 10px;
    height: 10px;
    background-color: red;
    border-radius: 50%;
    display: inline-block;
    margin-top: 0.6rem;
  }
  .blue-dot {
    margin-right: 2rem;
    width: 10px;
    height: 10px;
    background-color: blue;
    border-radius: 50%;
    display: inline-block;
    margin-top: 0.6rem;
  }
  cursor: pointer;
  .no-border {
    border: none !important;
  }
  .route-wrapper {
    display: flex;
    flex-direction: row;
    align-items: center;
    border-radius: 6px;
    background: var(--gray-100, #f2f4f7);
    height: 30px;
    min-width: 60px;
    padding: 2px 4px;
    gap: 4px;
  }
  .grey {
    color: var(--gray-500, #667085);
  }
  .content {
    p {
      margin: 0 5%;
    }
  }
`;

export const ContentWrapper = styled.div`
  display: grid;
  overflow-y: auto;
  height: max-content;
  margin-top: 1rem;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #e4e7ec; /* Replace with your desired thumb color */
  }
`;

export const WalkScoreWrapper = styled.div`
  display: grid;
  border: 1px solid #d0d5dd;
  border-radius: 15px;
  padding: 0 1rem;

  .location-wrapper {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
  }
  .red-dot {
    width: 10px;
    height: 10px;
    background-color: red;
    border-radius: 50%;
    display: inline-block;
    margin-top: 0.4rem;
  }
  .blue-dot {
    width: 10px;
    height: 10px;
    background-color: blue;
    border-radius: 50%;
    display: inline-block;
    margin-top: 0.4rem;
  }
  .location-section {
    display: flex;
    flex-direction: row;
    gap: 0.41rem;
  }

  .item-container {
    display: grid;
    justify-content: center;
    column-gap: 2rem;
  }
  .item-section {
    display: grid;
    text-align: left;
  }
  .avatar-section {
    display: flex;
    flex-direction: row;
    color: #625adf;
  }
  .row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px; /* Adjust the gap between cells as needed */
  }

  .cell {
    padding: 0.5rem;
    text-align: left; /* Center-align content within cells */
  }
  .cell:not(:last-child) {
    border-right: 1px dotted grey;
  }

  .t14-bold {
    font-size: 14px;
    font-weight: bold;
  }

  .score-section {
    font-size: 18px;
    font-weight: bold;
  }
`;

export const FinalWrapper = styled.div`
  display: grid;

  align-items: center;
  border: 1px solid #d0d5dd;
  border-radius: 6px;
  margin-bottom: 1rem;
  overflow-y: auto;
  padding: 2% 5%;
`;
