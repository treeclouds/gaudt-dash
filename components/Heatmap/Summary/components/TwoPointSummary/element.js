import styled from "styled-components";

export const Wrapper = styled.div`
  .separate-section {
    background-color: #d0d5dd; /* Set background color */
    height: 5px; /* Set height to 20px */
    width: 100%; /* Make it take up the full width of the container */
    border: none; /* Remove default border */
    margin: 0; /* Optional: Remove margin if not needed */
  }
  .scroll-container {
    height: calc(100vh - 196px - 330px);
    overflow-y: auto;
    padding: 8px;
    text-align: justify;
    p {
      padding: 2% 0;
    }

    &::-webkit-scrollbar {
      width: 6px;
    }

    &::-webkit-scrollbar-thumb {
      background-color: #e4e7ec; /* Replace with your desired thumb color */
    }
  }

  .scroll-container-uploadsection {
    height: 17vh;
    overflow-y: auto;
    padding: 8px;
    text-align: justify;
    p {
      padding: 2% 0;
    }

    &::-webkit-scrollbar {
      width: 6px;
    }

    &::-webkit-scrollbar-thumb {
      background-color: #e4e7ec; /* Replace with your desired thumb color */
    }
  }

  .header-content {
    background-color: #f9fafb;
    border: 1px solid #f2f4f7;
    padding: 5% 5%;

    display: flex;
    flex-direction: row;
    justify-content: space-between;
  }
  .header-content div {
    display: flex;
    align-items: center; /* Ensures vertical alignment */
    gap: 8px; /* Adds space between the icon and the text */
  }
  .t14-bold {
    margin: 0; /* Removes default margin from <p> */
  }

  .t14-regular {
    margin: 6px; /* Removes default margin from <label> */
  }
`;

export const ContentWrapper = styled.div`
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

export const ColorDot = styled.div`
  width: 10px;
  height: 10px;
  border-radius: 50%; /* Makes it a circle */
  background-color: ${({ color }) =>
    color || "#000"}; /* Default color if none provided */
`;

export const LoadingWrapper = styled.div`
  display: grid;
  justify-content: center;
  align-items: center;
`;