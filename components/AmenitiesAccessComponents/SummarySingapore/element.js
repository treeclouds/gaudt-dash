import styled from "styled-components";

export const Wrapper = styled.div`
  position: fixed; /* Changed to fixed to ensure it stays fixed relative to the viewport */
  top: 115px; /* Adjust this value based on your requirement */
  bottom: 0; /* Set bottom to 0 to ensure it stretches to the bottom of the viewport */
  right: 0;
  width: 35vw;
  background-color: white;
  z-index: 101;
  overflow-y: auto; /* Add overflow-y auto to allow scrolling if content exceeds viewport height */

  border-left: 1px solid #d0d5dd;
  padding: 2% 2%;

  .destination-section {
    display: grid;
    align-items: start;

    grid-template-columns: 1fr 1fr;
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
  background-color: #f9fafb;
  padding: 5% 5%;

  overflow-y: auto;

  border-radius: 6px;
  font-family: Inter;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  text-align: left;

  .title-content {
    margin-bottom: 0.5rem;
    margin-left: 10px;
  }
  .sub-content {
    display: flex;
    flex-direction: row;
    gap: 1%;
    margin-bottom: 2%;
    margin-left: 10px;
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
    margin-right: 2rem;
    width: 10px;
    height: 10px;
    background-color: blue;
    border-radius: 50%;
    display: inline-block;
    margin-top: 0.4rem;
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
    display: grid;
    grid-template-columns: auto auto 1fr auto;
    column-gap: 2%;
    align-items: center;
  }
  .score-wrapper {
    padding: 5%;
    background-color: #f9fafb;
    border-radius: 6px;
    margin: 1rem 0 -1rem 0;
  }
  .detail-wrapper {
    display: grid;
    grid-template-columns: 1fr 10px 1fr 1fr; /* 4 columns */
    align-items: center;
  }

  .category-label {
    font-weight: bold;
    border-radius: 5px;
    text-align: left;
  }

  .category-value {
    padding: 5px 10px;
    background-color: #d1e7dd;
    border-radius: 5px;
    text-align: center;
  }
  .red-dot {
    width: 10px;
    height: 10px;
    background-color: red;
    border-radius: 50%;
  }
  .blue-dot {
    width: 10px;
    height: 10px;
    background-color: blue;
    border-radius: 50%;
  }

  .separator {
    flex-grow: 1;
    border-bottom: 1px dashed #000; /* Adjust the style as needed */
    margin: 0 8px; /* Adjust the spacing as needed */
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

export const DetailChartWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  max-width: 100%;
  border-radius: 15px;
  padding: 1rem;
  hr {
    margin: 0.5rem -1rem; /* Extends beyond the wrapper's padding */
  }
  margin-top: 1rem;
  background-color: white;
  border: 1px solid #d0d5dd;
  .header {
    display: grid;
    grid-template-columns: 50% auto; /* First column for POI, second for Areas */
    align-items: center;
    font-weight: bold;
  }

  .header-right {
    display: flex;
    justify-content: flex-end; /* Pushes children (Area 1 & Area 2) to the right */
    gap: 1rem; /* Space between Area 1 and Area 2 */
  }

  .header-title {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 0.2rem;
  }
  .red-dot {
    width: 10px;
    height: 10px;
    background-color: red;
    border-radius: 50%;
  }
  .blue-dot {
    width: 10px;
    height: 10px;
    background-color: blue;
    border-radius: 50%;
  }

  .dot {
    width: 5px;
    height: 5px;
    background-color: grey;
    border-radius: 50%;
  }

  .detail-row {
    display: grid;
    grid-template-columns: 52% 20% 20%; /* Ensures consistent spacing */
    align-items: center;
    gap: 10px; /* Adjust spacing for better alignment */
    border-bottom: 1px dashed #d0d5dd;
    padding: 1% 0;
  }

  .category-label {
    display: grid;
    grid-template-columns: 10% 60% auto;

    align-items: center;
    gap: 1rem;
    font-weight: bold;
    padding: 5px 10px;
    text-align: left;
    white-space: nowrap;
    cursor: pointer;
  }

  .category-value {
    padding: 5px 10px;
    text-align: right;
    white-space: nowrap;
  }

  .dot {
    width: 5px;
    height: 5px;
    background-color: grey;
    border-radius: 50%;
    justify-self: center; /* Ensures the dot is centered */
  }

  .dataA {
    color: red;
  }

  .dataB {
    color: blue;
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

export const ComparisonWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 1rem;
  .content-section {
    padding: 5%;
    background-color: #f9fafb;
    border-radius: 6px;
  }

  span {
    margin-right: 5px;
  }
  .color1 {
    color: #f04438;
    font-weight: bold;
  }
  .color2 {
    color: #625adf;

    font-weight: bold;
  }
`;

export const ToolTipWrapper = styled.div`
  display: grid;
  padding: 5% 5%;

  font-family: Inter;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  text-align: left;

  width: 250px;

  img {
    width: 20px;
  }

  .sub-content {
    display: flex;
    flex-direction: row;
    gap: 1rem;
    align-items: center;
    padding: 2%;
  }
`;

