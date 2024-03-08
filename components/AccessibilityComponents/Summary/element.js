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
`;

export const SummaryWrapper = styled.div`
  display: grid;
  grid-template-columns: 7% 1fr;
  border: 1px solid #d0d5dd;
  border-radius: 6px;
  margin-bottom: 1rem;
  padding: 2% 2%;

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
      margin: 4px;
    }
  }
`;

export const ContentWrapper = styled.div`
  display: grid;
  overflow-y: auto;
  height: 100%;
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

  padding: 0.81rem;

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
    height: 25px;
    justify-content: center;
  }
  .score-section {
    display: grid;
    align-items: center;
  }

  .description-section {
    width: 70%;
    white-space: pre-line;
  }
  .custom-table {
    display: flex;
    flex-direction: column;
  }

  .row {
    display: flex;
    flex-direction: row;
  }

  .cell {
    flex: 1;
    
  }

  .separator {
    border-right: 1px dotted #d0d5dd;
  }

  .custom-padding {
    padding-left: 2%;
  }
`;
