import styled from "styled-components";

export const DownloadWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 100%;
  background-color: #efeefc;
  padding: 2% 3%;
  justify-content: space-between;

  .description {
    display: flex;
    flex-direction: row;
    align-items: center;
    color: var(--gray-800, #1d2939);
    font-family: Inter;
    font-style: normal;
    font-weight: 600;
    line-height: 18px;
  }
  .download-wrapper {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-end;
  }
  .download-btn {
    display: flex;
    align-items: center;
    padding: 2% 4%;
    border: 1px solid;
    cursor: pointer;
    label {
      cursor: pointer;
      color: var(--gray-700, #344054);
      font-family: Inter;
      font-style: normal;
      font-weight: 600;
      line-height: 24px; /* 342.857% */
    }

    border-radius: 40px;
    border: 1px solid var(--gray-300, #d0d5dd);
    background: var(--base-white, #fff);
  }
`;
