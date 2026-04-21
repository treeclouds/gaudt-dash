// components/CityNotSupported.js
import React from "react";
import styled from "styled-components";

const CityNotSupported = () => {
  return (
    <Container>
      <Heading>Fetching your city data…</Heading>
      <Message>
        We are getting things ready for your city. This should take a moment -
        if it takes long, reload the page or clear your browser's cache.
      </Message>
    </Container>
  );
};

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
