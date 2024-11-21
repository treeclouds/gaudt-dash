export const WrapperTwoPointSummary = styled.div`
  ::after .scroll-container {
    height: 200px; /* Adjust height as needed */
    overflow-y: auto;
    padding: 8px;
    text-align: justify;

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
    margin: 0; /* Removes default margin from <label> */
  }
`;
