import React from "react";
import Loading from "react-loading";
import styled from "styled-components";

const data = [
  {
    maintitle: "Location Assessment: POI and Mobility",
    subtitle: [
      {
        title: "Location 1 Summary",
        description: [
          "Dominated by bakeries and restaurants with POI densities around 28,000 - 31,500",
          "POI types include restaurants, bakeries, and general food-related points, indicating stable economic activity",
          "Slightly lower density than Location 2, but high potential due to clustering of similar POIs",
        ],
      },
      {
        title: "Location 2 Summary",
        description: [
          "Includes a mix of bakeries, cafes, and restaurants with POI densities ranging from 42,000 - 68,000",
          "High economic activity due to a variety of food establishments and excellent proximity to transport hubs like a station",
        ],
      },
    ],
  },
  {
    maintitle: "Brainstorming on Locations",
    subtitle: [
      {
        title: "Location 1",
        description: [
          "The grouping of POIs shows a promising market for further food and lifestyle developments",
          "May appeal to middle-income professionals and families in a suburban-like environment",
          "Mobility appears average, requiring strategic investments in accessibility improvements",
        ],
      },
      {
        title: "Location 2",
        description: [
          "The location is likely a major transit hub due to its very high density and presence of diverse POIs",
          "Attracts commuters and high foot traffic, suggesting opportunities for retail and quick-service dining",
          "Connectivity is superior; mobility infrastructure supports heavy usage and likely boosts retail opportunities",
        ],
      },
    ],
  },
  {
    maintitle: "Insight for Each Location",
    subtitle: [
      {
        title: "Location 1",
        description: [
          "Suitable for targeted developments like premium bakeries, boutique cafes, or family restaurants.",
          "Slightly less saturated market allows room for niche developments or experiential venues.",
          "Potential need for better transport connectivity to increase accessibility and footfall.",
        ],
      },
      {
        title: "Location 2",
        description: [
          "Highly competitive market due to a very dense clustering of food POIs.",
          "Perfect for scalable, high-turnover businesses like fast-food chains or retail outlets catering to high-density urban demand.",
          "Leveraging existing mobility infrastructure can reduce upfront development costs.",
        ],
      },
    ],
  },
  {
    maintitle: "Investment Recommendation",
    subtitle: [
      {
        title: "",
        description: [
          "Preferred Location: Location 2 due to its stronger mobility network, higher foot traffic, and diverse POI ecosystem. Developments here are likely to see higher immediate returns due to existing demand.",
          "Strategy for Location 1: Invest in long-term projects focusing on lifestyle and niche markets. Use a phased approach to test market response, as the density is slightly lower but still promising.",
        ],
      },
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
            <div className="point-number">
              <span>
                {index + 1}. {location.maintitle}
              </span>{" "}
              {/* Point number and main title */}
            </div>

            {/* Loop through the subtitle array */}
            {location.subtitle.map((subtitle, i) => (
              <div key={i}>
                <Title className="t14-bold">{subtitle.title}</Title>{" "}
                {/* Subtitle title */}
                <div>
                  {/* Render the description as a list */}
                  <ul>
                    {subtitle.description.map((desc, j) => (
                      <li key={j} className="t14-regular">
                        {/* Split the sentence and handle the bolding of specific phrases and numbers */}
                        {desc
                          .split(
                            /(Preferred Location: Location 2|Strategy for Location 1|\d{1,3}(?:,\d{3})*)/
                          )
                          .map((part, idx) => {
                            // Check if the part is one of the specific phrases to bold
                            if (
                              part === "Preferred Location: Location 2" ||
                              part === "Strategy for Location 1"
                            ) {
                              return <strong key={idx}>{part}</strong>; // Bold the specific phrase
                            }
                            // Check if the part matches the number pattern (with commas)
                            const numberPattern = /\d{1,3}(?:,\d{3})*/;
                            if (numberPattern.test(part)) {
                              return <strong key={idx}>{part}</strong>; // Bold the number
                            }
                            return <span key={idx}>{part}</span>; // Keep other text as is
                          })}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </LocationContainer>
        ))}
    </Container>
  );
};

export default App;
