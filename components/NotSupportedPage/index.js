// components/CityNotSupported.js
import React from "react";
import styled from "styled-components";

const CityNotSupported = () => {
  return (
    <Container>
      <Heading>City is not supported yet</Heading>
      <Message>
        The city you are trying to access is currently not supported. Please
        choose a different city from the list.
      </Message>
    </Container>
  );
};

// Styled components
const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  text-align: center;
  padding: 20px;
`;

const Heading = styled.h1`
  font-size: 2rem;
  color: #333;
`;

const Message = styled.p`
  font-size: 1rem;
  color: #666;
`;

export default CityNotSupported;
