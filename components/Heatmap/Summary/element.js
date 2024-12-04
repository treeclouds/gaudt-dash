import styled from "styled-components";

export const Wrapper = styled.div`
  position: absolute;
  top: ${(props) => (props.dataType === "default" ? "195px" : "114px")};
  right: 0;
  height: ${(props) =>
    props.dataType === "upload_summary" || props.dataType === "ai_insight"
      ? "calc(100vh - 116px)"
      : "calc(100vh - 196px)"};

  width: 28vw;
  background-color: white;
  z-index: 555;
  overflow-y: auto;
  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #e4e7ec; /* Replace with your desired thumb color */
  }

  border-left: 1px solid #d0d5dd;
  border-top: 1px solid #d0d5dd;

  .header-section {
    padding: 2% 5%;

    display: flex;
    flex-direction: row; /* Default, but keeping it for clarity */
    justify-content: space-between;
    align-items: center; /* Ensures vertical alignment on the same line */

    position: sticky; /* Make this sticky */
    top: 0; /* Position it at the top of the container when it sticks */
    z-index: 10; /* Ensure it appears above other content */
    background-color: white; /* Optional: Ensure background is solid to cover content underneath */
  }

  .title-section-insight {
    display: flex;
    flex-direction: column;
    margin-top: 5%;
  }
  .title-section {
    display: flex;
    flex-direction: row;
    gap: 5px;
    margin-top: 5%;
  }

  .t18-semibold {
    font-weight: bold; /* Makes the text bold */
    margin: 0; /* Removes any default margins from <p> */
  }

  .close-icon {
    cursor: pointer; /* Adds pointer cursor for the icon */
  }
`;

export const ParentWrapper = styled.div`
  position: relative; /* Create a relative positioning context */
  width: 100%; /* Full width */
  height: 100vh; /* Full height of the viewport or whatever container size */
`;

export const Overlay = styled.div`
  position: absolute; /* Positioned relative to ParentWrapper */
  top: 0; /* Start 18.5% down from the top of ParentWrapper */
  left: 0; /* Align to the left side of the ParentWrapper */
  width: 100%; /* Full width of ParentWrapper */
  height: 100%; /* Fill the remaining height of ParentWrapper */
  background-color: rgba(0, 0, 0, 0.2); /* Semi-transparent background */
  z-index: 555; /* Ensure it sits above other content */
`;

export const OverlayLoading = styled.div`
  position: absolute; /* Positioned relative to ParentWrapper */
  top: 196px; /* Start 18.5% down from the top of ParentWrapper */
  left: 0; /* Align to the left side of the ParentWrapper */
  width: 100%; /* Full width of ParentWrapper */
  height: calc(100vh - 196px); /* Fill the remaining height of ParentWrapper */
  background-color: rgba(0, 0, 0, 0.2); /* Semi-transparent background */
  z-index: 555; /* Ensure it sits above other content */

  display: flex; /* Enable flexbox */
  justify-content: center; /* Center horizontally */
  align-items: center; /* Center vertically */
`;

export const ButtonCustomFill = styled.div`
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
`;
export const ButtonCustomOutlined = styled.div`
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
`;
