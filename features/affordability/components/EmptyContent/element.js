import styled from "styled-components";

export const Wrapper = styled.div`
  position: absolute;
  top:  ${(props) => (props.top ? `${props.top}px` : "150px")};;
  right:  ${(props) => (props.right ? `${props.right}px` : "30px")};
  width: max-content;
  background-color: white;
  z-index: 101;
  border-radius:6px ;
  padding: 1% 1%;
  cursor: pointer;

  .content-empty{
    display:flex;
    flex-direction:row;
    gap: 1rem;
  cursor: pointer;

  }
`;
