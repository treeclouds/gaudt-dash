import styled from "styled-components";

export const Wrapper = styled.div`
  position: fixed; /* Changed to fixed to ensure it stays fixed relative to the viewport */
  top: 117px; /* Adjust this value based on your requirement */
  bottom: 0; /* Set bottom to 0 to ensure it stretches to the bottom of the viewport */
  right: 0;
  width: 36vw;
  background-color: white;
  z-index: 101;
  overflow-y: auto; /* Add overflow-y auto to allow scrolling if content exceeds viewport height */

  border-left: 1px solid #d0d5dd;
  padding: 2% 2%;
  .reset-btn {
    cursor: pointer;
    margin-left: 2rem;
    padding-right: 0.4rem;
  }
  .reset-section {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
  .category-count {
    display: inline-block;
    width: 20px;
    height: 20px;
    background-color: #d0d5dd; /* Change to your desired color */
    color: black;
    border-radius: 50%;
    text-align: center;
    line-height: 20px;
    margin-left: 5px;
  }
`;

export const SummaryWrapper = styled.div`
  display: grid;
  grid-template-columns: 9% 1fr;

  border-radius: 6px;
  margin-bottom: 1rem;
  padding: 2% 4% 5% 2%;
  border: 1px solid #d0d5dd;

  .primary {
    color: #625adf;
    font-weight: 600;
  }

  .title-score {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;

    min-height: 25px;
  }
  .current-box {
    width: max-content;
    padding: 1% 2%;
    border-radius: 4px;

    background-color: ${({ currentScore }) => {
      if (currentScore >= 75) return "#12b76a"; // Green
      if (currentScore >= 50) return "#f79009"; // Yellow
      if (currentScore >= 5) return "#f97066"; // Red
      return "#d3d3d3"; // Light grey as default
    }};
    color: ${({ currentScore }) => {
      if (currentScore >= 75) return "#004d1a"; // Dark green
      if (currentScore >= 50) return "#5c4b00"; // Dark brown
      if (currentScore >= 5) return "#8b0000"; // Dark red
      return "#696969"; // Dark grey as default
    }};
  }

  .new-box {
    width: max-content;
    padding: 1% 2%;
    border-radius: 4px;
    background-color: ${({ newScore }) => {
      if (newScore >= 75) return "#12b76a"; // Green
      if (newScore >= 50) return "#f79009"; // Yellow
      if (newScore >= 5) return "#f97066"; // Red
      return "#d3d3d3"; // Light grey as default
    }};
    color: ${({ newScore }) => {
      if (newScore >= 75) return "#004d1a"; // Dark green
      if (newScore >= 50) return "#5c4b00"; // Dark brown
      if (newScore >= 5) return "#8b0000"; // Dark red
      return "#696969"; // Dark grey as default
    }};
  }
  .box-empty {
    width: max-content;
    padding: 1% 2%;
    border-radius: 4px;
    background-color: #d0d5dd;
    text-align: center;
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
      margin: 4px;
    }
  }

  .styled-button {
    border-radius: 50%;
    border: 1px solid #625adf;
    background: #625adf;
    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
    color: #ffffff;
    width: 30px;
    height: 30px;
    font-size: 1rem;
    cursor: pointer;
    transition: background 0.3s, border-color 0.3s;
    text-align: center;
  }

  .styled-button:hover {
    background: var(--Primary-300, #4e47c4);
    border-color: var(--Primary-300, #4e47c4);
  }

  .modify-section {
    display: flex;
    flex-direction: row;
    align-items: center;
    border: 1px solid #625adf;
    border-radius: 20px; /* Reduced from 30px */
    padding: 0 1%; /* Reduced from 2% */
    font-weight: bold;

    font-size: 1rem; /* Reduced from 1.5rem */
    label {
      font-size: 0.75rem; /* Reduced from 1rem */
    }
    span {
      cursor: pointer; /* Added to indicate clickability */
      padding: 0 0.5rem; /* Optional: Add padding for better click targets */
    }
  }
  .no-select {
    user-select: none; /* Standard syntax */
    -webkit-user-select: none; /* For Safari */
    -moz-user-select: none; /* For Firefox */
    -ms-user-select: none; /* For Internet Explorer/Edge */
  }
`;

export const ContentWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 2%;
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

export const WrapperCalculation = styled.div`
  display: grid;
  border: 1px solid #d0d5dd;
  border-radius: 6px;
  .current-total {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #d0d5dd;
    padding: 2% 5%;
  }
  .new-total {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 2% 5%;
  }
  .grey {
    color: #667085;
  }
  .primary {
    color: #625adf;
    font-weight: 600;
  }

  .current-box {
    width: max-content;
    padding: 2%;
    border-radius: 4px;
    background-color: ${({ currentTotal }) => {
      if (currentTotal >= 75) return "#12b76a"; // Green
      if (currentTotal >= 50) return "#f79009"; // Yellow
      if (currentTotal >= 5) return "#f97066"; // Red
      return "#d3d3d3"; // Light grey as default
    }};
    color: ${({ currentTotal }) => {
      if (currentTotal >= 75) return "#004d1a"; // Dark green
      if (currentTotal >= 50) return "#5c4b00"; // Dark brown
      if (currentTotal >= 5) return "#8b0000"; // Dark red
      return "#696969"; // Dark grey as default
    }};
  }
  .new-box {
    width: max-content;
    padding: 2%;
    border-radius: 4px;
    background-color: ${({ totalNewScore }) => {
      if (totalNewScore >= 75) return "#12b76a"; // Green
      if (totalNewScore >= 50) return "#f79009"; // Yellow
      if (totalNewScore >= 5) return "#f97066"; // Red
      return "#d3d3d3"; // Light grey as default
    }};
    color: ${({ totalNewScore }) => {
      if (totalNewScore >= 75) return "#004d1a"; // Dark green
      if (totalNewScore >= 50) return "#5c4b00"; // Dark brown
      if (totalNewScore >= 5) return "#8b0000"; // Dark red
      return "#696969"; // Dark grey as default
    }};
  }
`;

export const DetailChartWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  max-width: 100%;
  border-radius: 15px;
  padding: 1rem;
  margin-top: 1rem;
  background-color: white;
  border: 1px solid #d0d5dd;

  hr {
    margin: 0.5rem -1rem;
  }

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: bold;
    padding-bottom: 0.5rem;
  }

  .header-title {
    text-align: center;
    min-width: 100px;
  }

  .detail-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px dashed #d0d5dd;
    padding: 0.75rem 0;

    &:last-child {
      border-bottom: none;
    }
  }

  .category-label {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-weight: 500;
    flex: 1;
  }

  .category-icon {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }

  .category-value {
    text-align: center;
    font-weight: 600;
    min-width: 100px;
    color: #344054;
  }
`;

export const GapsChartWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  max-width: 100%;
  border-radius: 15px;
  padding: 1rem;
  margin-top: 1rem;
  background-color: white;
  border: 1px solid #d0d5dd;

  hr {
    margin: 0.5rem -1rem;
  }

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: bold;
    padding-bottom: 0.5rem;
  }

  .header-title {
    text-align: center;
    min-width: 120px;
  }

  .gaps-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px dashed #d0d5dd;
    padding: 0.75rem 0;

    &:last-child {
      border-bottom: none;
    }
  }

  .category-label {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-weight: 500;
    flex: 1;
    text-transform: capitalize;
  }

  .category-icon {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }

  .gap-value {
    text-align: center;
    font-weight: 600;
    min-width: 120px;
    padding: 0.25rem 0.75rem;
    border-radius: 6px;

    &.positive {
      color: #16a34a;
      background-color: #f0fdf4;
    }

    &.negative {
      color: #dc2626;
      background-color: #fef2f2;
    }

    &.neutral {
      color: #64748b;
      background-color: #f8fafc;
    }
  }
`;
