import Select from "@mui/material/Select";
import styled from "styled-components";

export const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
  column-gap: 1rem;
  border-bottom: 1px solid #d0d5dd;
  align-items: center;
  height: 80px;
  padding-left: 2%;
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
  .red-dot {
    margin-right: 1rem;
    width: 10px;
    height: 10px;
    background-color: red;
    border-radius: 50%;
    display: inline-block;
  }
  .blue-dot {
    margin-right: 1rem;
    width: 10px;
    height: 10px;
    background-color: blue;
    border-radius: 50%;
    display: inline-block;
  }
  .upload-section {
    display: flex;
    align-items: center;
    justify-self: end; /* Aligns upload-section to the right in its grid column */
    gap: 0.5rem;
  }
  .dropdown-section {
    display: flex;
    flex-direction: row;
    gap: 2rem;
  }
  .btn-action-section {
    display: flex;
    flex-direction: row;
    gap: 1rem;
  }
`;

export const WrapperAction = styled.div`
  display: grid;
  grid-template-columns: 6% auto;
  column-gap: 1rem;
  border-bottom: 1px solid #d0d5dd;
  align-items: center;
  height: 80px;
  padding-left: 2%;
  button {
    margin-right: 1rem;
  }
`;

export const WarningMessage = styled.div`
  position: absolute;
  top: 66px;
  left: 67%;
  transform: translateX(-50%);
  background-color: rgba(255, 69, 58, 0.9); /* Elegant warning color */
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 16px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  animation: fadeInOut 3s ease-in-out;

  @keyframes fadeInOut {
    0% {
      opacity: 0;
      transform: translateX(-50%) translateY(-10px);
    }
    10%,
    90% {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
    100% {
      opacity: 0;
      transform: translateX(-50%) translateY(-10px);
    }
  }
`;

export const ButtonOutlined = styled.div`
  user-select: none;
  box-sizing: border-box;
  display: flex;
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
  position: relative; /* For dropdown positioning */

  &:hover {
    opacity: 0.9; /* Optional hover effect */
  }

  .btn-disabled {
    background: #d3d3d3;
    color: #a1a1a1;
    cursor: not-allowed;
  }
`;

export const DropdownMenu = styled.div`
  position: absolute;
  top: 174px; /* Position below the button */
  left: 45px;
  margin-top: 8px;
  background: white;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  width: 250px; /* Adjust width as needed */
  z-index: 1000;
  display: ${(props) => (props.show ? "block" : "none")};
  user-select: none;
  ul {
    list-style: none;
    padding: 0;
    margin: 0;

    li {
      padding: 10px;
      cursor: pointer;
      font-size: 14px;
      color: #333;

      &:hover {
        background: #f5f5f5;
      }
    }
  }
`;