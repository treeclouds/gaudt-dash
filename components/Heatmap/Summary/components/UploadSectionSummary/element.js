import styled from "styled-components";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

export const Wrapper = styled.div`
  width: 100%;
  background-color: ${(props) => (props.successUpload ? "#f2f4f7" : "white")};

  display: grid;
  align-items: center;
  padding: 3% 5%;

  cursor: pointer;
`;

export const ContentWrapper = styled(Wrapper)`
  background-color: ${(props) => (props.successUpload ? "#f2f4f7" : "white")};
  span {
    color: #625adf;
    font-weight: bold;
  }
  .warning-sign {
    border-radius: 8px;
    padding: 5% 10%;
    background-color: #efeefc;

    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 10px;
  }

  .custom-textarea {
    margin-top: 1rem;
    width: 100%; /* Adjust width as needed */
    padding: 12px;
    border: 1px solid #d0d5dd;
    border-radius: 8px;
    box-shadow: 0px 1px 3px rgba(16, 24, 40, 0.1); /* Subtle shadow */
    font-size: 14px;
    line-height: 20px;
    resize: vertical; /* Allows vertical resizing only */
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .custom-textarea:focus {
    border-color: #625adf; /* Optional: change border color on focus */
    box-shadow: 0px 4px 6px rgba(16, 24, 40, 0.2); /* Slightly stronger shadow on focus */
  }
`;

export const ButtonArea = styled.div`
  display: grid;
  grid-template-columns: 40% 1fr;
  column-gap: 1rem;

  padding: 4% 0;
  .btn {
    box-sizing: border-box;

    justify-content: center;
    align-items: center;
    padding: 8px 14px;
    text-align: center;
    background: #625adf;
    border: 1px solid #625adf;
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    border-radius: 24px;
    font-weight: 600;
    font-size: 14px;
    line-height: 20px;
    color: #ffffff;
    cursor: pointer;
  }
  .btn-disabled {
    box-sizing: border-box;
    justify-content: center;
    align-items: center;
    padding: 8px 14px;
    text-align: center;
    background: #a19cec; /* Grey background */
    color: white;
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    border-radius: 24px;
    font-weight: 600;
    font-size: 14px;
    line-height: 20px;
    cursor: not-allowed;
  }
`;

export const RotatingIcon = styled(ArrowForwardIosIcon)`
  transition: transform 0.3s ease;
  transform: ${({ isRotated }) =>
    isRotated ? "rotate(180deg)" : "rotate(0deg)"};
`;

export const UploadArea = styled.div`
  border: ${(props) =>
    props.isEmpty ? "2px dashed #cccccc" : "2px dashed #cccccc"};
  padding: 20px;
  text-align: center;
  align-items: center;
  margin-top: 10px;
  cursor: pointer;
  background-color: ${(props) => (props.isEmpty ? "#f9f9f9" : "white")};
  transition: border-color 0.3s;
  &:hover {
    border-color: ${(props) => (props.isEmpty ? "#666" : "#aaa")};
  }
`;

export const ContentAiAnswer = styled.div`
  padding: 1% 5%;
  height: 50vh;
  overflow: auto;
  width: 100%;
  text-align: left;
  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #e4e7ec; /* Replace with your desired thumb color */
  }
`;


export const EmptyWrapper = styled.div`
  height: 50vh;
  overflow: auto;
  .empty-word {
    display: grid;
    padding: 5%;
    border-radius: 6px;
    color: #98a2b3;
    border: 1px dashed #98a2b3;
    margin: 2% 5%;
  }
`;
export const ContentPlaceWrapper = styled.div`
  padding: 2% 3%;
  border: 1px solid #d0d5dd;
  border-radius: 6px;
  margin-bottom: 10px;

  .title {
    display: flex;
    align-items: center;
    gap: 8px; /* Space between the dot and the text */
  }
  .title-category {
    font-weight: 700;
    text-transform: capitalize;
  }
  hr {
    border: none; /* Removes the default border */
    border-top: 1px dashed #000; /* Adds a dashed border */
    margin: 10px 0; /* Adjust spacing as needed */
  }
  .blue-title {
    color: #625adf;
    font-weight: 700;
    text-transform: capitalize;
    line-height: 20px;
  }
`;