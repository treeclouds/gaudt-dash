import styled from "styled-components";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

export const Wrapper = styled.div`
  position: absolute;
  top: 220px;
  left: 15px;
  width: max-content;
  border-radius: 6px;
  background-color: white;
  z-index: 101;

  display: grid;
  align-items: center;
  padding: 1% 1%;

  cursor: pointer;
  box-shadow: 0px 4px 6px 2px #1018281a;
`;

export const ContentWrapper = styled(Wrapper)`
  display: ${({ isRotated }) => (isRotated ? "block" : "none")};
  left: 80px;

  opacity: ${({ isRotated }) => (isRotated ? 1 : 0)};
  transition: opacity 0.5s ease-in-out;

  width: 350px;

  ${({ isRotated }) =>
    !isRotated &&
    `
    transition-delay: 0s, 0.5s;
  `}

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
  grid-template-columns: 1fr 1fr;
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
    background: #d3d3d3; /* Grey background */
    color: #a1a1a1;
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    border-radius: 24px;
    font-weight: 600;
    font-size: 14px;
    line-height: 20px;
    cursor: not-allowed;
  }
  .btn-outline {
    box-sizing: border-box;

    justify-content: center;
    align-items: center;
    padding: 8px 14px;
    text-align: center;

    background: #ffffff;
    border: 1px solid #625adf; /* Same as .btn background */
    color: #625adf; /* Same as .btn background */
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    border-radius: 24px;
    font-weight: 600;
    font-size: 14px;
    line-height: 20px;
    cursor: pointer;
  }

  .btn-outline-disabled {
    box-sizing: border-box;

    justify-content: center;
    align-items: center;
    padding: 8px 14px;
    text-align: center;

    background: #ffffff;
    border: 1px solid #a1a1a1;
    color: #a1a1a1;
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
  background-color: ${(props) => (props.isEmpty ? "#f9f9f9" : "transparent")};
  transition: border-color 0.3s;
  &:hover {
    border-color: ${(props) => (props.isEmpty ? "#666" : "#aaa")};
  }
`;
