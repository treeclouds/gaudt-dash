import styled from "styled-components";

export const WrapperIframe = styled.div`
  position: absolute;
  top: 190px;
  left: 0;
  width: 100vw; /* Full viewport width */
  height: 100vh; /* Full viewport height */
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden; /* Hide overflow if iframe exceeds container */

  iframe {
    width: 99%; /* Adjust width relative to container */
    height: 98%; /* Adjust height relative to container */
    border: none;
    max-width: 100%; /* Ensure iframe does not exceed container width */
    max-height: 100%; /* Ensure iframe does not exceed container height */
  }

  /* Optional: Media queries for additional adjustments */
  @media (max-width: 768px) {
    iframe {
      width: 100%; /* Make iframe full width on smaller screens */
      height: auto; /* Maintain aspect ratio */
    }
  }

  @media (max-width: 480px) {
    iframe {
      width: 100%; /* Full width on very small screens */
      height: auto; /* Maintain aspect ratio */
    }
  }
`;

export const SearchWrapper = styled.div`
  display: grid;
  grid-template-columns: 3% 20% 20% 20%;
  column-gap: 1rem;
  border-bottom: 1px solid #d0d5dd;
  align-items: center;
  height: 80px;
  padding-left: 2%;
`;
