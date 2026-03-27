// components/CityNotSupported.js
import React from "react";
import styled from "styled-components";
import { useSharedState } from "../../context/SharedStateContext";

const CityNotSupported = () => {
  const { cityDetail } = useSharedState();

  return (
    <Container>
      <Heading>Coming soon to {cityDetail?.name || "this area"}</Heading>
      <Message>
        Data for this region is currently being updated. Check back soon — we're
        expanding coverage and your city won't be far behind.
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
