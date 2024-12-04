import React from "react";
import Loading from "react-loading";
import styled from "styled-components";

const data = [
  {
    title: "Location 1",
    description: [
      "Bakeries have an average density of 28,533.",
      "Cafes have a slightly higher density, averaging 28,849.",
      "Restaurants show the highest density, with an average of 29,262.",
    ],
  },
  {
    title: "Location 2",
    description: [
      "Bakeries have a single, high density value of 45,716.",
      "Cafes and restaurants show considerably higher densities than in the first location, with averages of 54,555 and 57,056, respectively.",
    ],
  },
  {
    title: "Density Range",
    description: [
      "The second location has significantly higher foot traffic, especially for cafes and restaurants, suggesting it’s a more active area for potential investment.",
      "Restaurants consistently show the highest density in both locations, which suggests strong popularity and potential for high foot traffic.",
    ],
  },
  {
    title: "Investment Recommendation",
    description: [
      "Location 2 seems more favorable for investment, especially for cafes and restaurants, given their higher density and broader range.",
    ],
  },
];

// Styled-components
const Container = styled.div`
  padding: 0 5%;
`;

const LocationContainer = styled.div`
  border-bottom: 1px dotted #d0d5dd;
  margin-bottom: 10px;
`;

const Title = styled.h2`
  color: #625adf;
  font-weight: bold;
  font-size: 14px;
`;

const Description = styled.p`
  font-weight: normal;
  font-size: 14px;
`;

const BoldText = styled.span`
  font-weight: bold;
`;

const App = ({ loadingInsight }) => {
  return (
    <Container>
      {loadingInsight && <Loading type={"bars"} color={"#625ADF"} />}
      {!loadingInsight &&
        data.map((location, index) => (
          <LocationContainer key={index}>
            <Title className="t14-bold">{location.title}</Title>
            <div>
              {location.description.map((desc, i) => (
                <Description key={i} className="t14-regular">
                  {desc.split(" ").map((word, idx) => {
                    // Check if the word is "Cafe", "Bakery", or "Restaurant" and make it bold
                    if (["Bakeries", "Cafes", "Restaurants"].includes(word)) {
                      return <BoldText key={idx}>{word} </BoldText>;
                    }
                    return <span key={idx}>{word} </span>;
                  })}
                </Description>
              ))}
            </div>
          </LocationContainer>
        ))}
    </Container>
  );
};

export default App;
