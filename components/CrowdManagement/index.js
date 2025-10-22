import React, { useState } from "react";
import {
  WrapperContainer,
  NavigationSidebar,
  NavButton,
  IframeContainer,
  OverlayBlock,
  StyledIframe,
  InfoPanel,
  SectionBadge,
  InfoTitle,
  InfoDescription,
  MetricsSection,
  MetricsTitle,
  MetricsList,
  MetricItem,
  MetricText,
  AdditionalInfoBox,
  AdditionalInfoText,
} from "./element";

const CrowdManagementComponent = () => {
  const [selectedSection, setSelectedSection] = useState(1);

  // Mapping section ke URL Looker Studio
  const sectionUrls = {
    1: "https://lookerstudio.google.com/embed/reporting/498a3503-aca0-4caf-8699-1591622cd8ba/page/ERAaF",
    2: "https://lookerstudio.google.com/embed/reporting/498a3503-aca0-4caf-8699-1591622cd8ba/page/p_lv26z5trwd",
    3: "https://lookerstudio.google.com/embed/reporting/498a3503-aca0-4caf-8699-1591622cd8ba/page/p_3gtn28trwd",
    4: "https://lookerstudio.google.com/embed/reporting/498a3503-aca0-4caf-8699-1591622cd8ba/page/p_cau74curwd",
    5: "https://lookerstudio.google.com/embed/reporting/498a3503-aca0-4caf-8699-1591622cd8ba/page/p_fq7kv5mswd",
    6: "https://lookerstudio.google.com/embed/reporting/498a3503-aca0-4caf-8699-1591622cd8ba/page/p_iusqirgtwd",
    7: "https://lookerstudio.google.com/embed/reporting/498a3503-aca0-4caf-8699-1591622cd8ba/page/p_sdyh3xgtwd",
  };

  // Info untuk setiap section
  const sectionInfo = {
    1: {
      title: "Crowd Flow Rate (Q)",
      sections: [
        {
          question: "What is a Crowd Shockwave?",
          answer:
            "It refers to the number of individuals moving through a specific road segment each hour.",
        },
        {
          question: "How is it measured or analyzed?",
          answer:
            "The metric is calculated by compiling citywide data into an hourly format and counting the number of unique trips, ensuring each trip represents one person. These trips are then mapped to specific road segments to determine the total flow per hour.",
        },
        {
          question: "What does the video show?",
          answer:
            "The animation illustrates traffic flow across various road segments. Segments closer to red indicate higher flow levels and a greater likelihood of congestion.",
        },
        {
          question: "How can municipalities use this metric?",
          answer:
            "This data helps city officials identify high-risk road segments and take early preventive action. For instance, major roads may need more attention compared to local streets, or officials can pinpoint segments prone to overcrowding.",
        },
      ],
    },
    2: {
      title: "Crowd Velocity Analysis",
      sections: [
        {
          question: "What is Crowd Velocity?",
          answer:
            "It's the average speed of movement (walking, driving, or cycling) across each road segment, updated hourly.",
        },
        {
          question: "How is it measured?",
          answer:
            "Hourly trip speed data is averaged for each road segment, categorized by travel mode.",
        },
        {
          question: "What does the video show?",
          answer: "Road segments are shown in two colors:",
          bullets: [
            "Green indicates free-flowing movement (≥5 km/h for walking).",
            "Red marks congested areas (<5 km/h).",
          ],
        },
        {
          question: "How can municipalities use this metric?",
          answer:
            "The data provides insights into hourly traffic patterns, helping identify roads with persistent congestion. For instance:",
          bullets: [
            "If Road A shows congestion for 12 out of 24 hours, it's high-risk.",
            "If Road B is congested only 3 hours, it's low-risk.",
            "This allows for policy adjustments or infrastructure improvements.",
          ],
        },
      ],
    },
    3: {
      title: "Crowd Density Analysis",
      sections: [
        {
          question: "What is Crowd Density?",
          answer:
            "It represents the number of people present within a 6.5 m² area, calculated on an hourly basis.",
        },
        {
          question: "How is it measured?",
          answer:
            "Using Citydata, trip data is aggregated hourly and mapped onto small hexagonal units (H3) at resolution 14, which corresponds to 6.5 m² per hexagon. All trips within each hexagon are counted uniquely.",
        },
        {
          question: "What does the video show?",
          answer:
            "The visualization displays hexagons where the height and color intensity indicate the number of people present. Taller and more intensely colored hexagons point to areas with high crowd density.",
        },
        {
          question: "How can municipalities use this metric?",
          answer:
            "This helps urban planners monitor high-density zones, investigate possible causes (e.g., narrow streets, food hubs), and devise strategies to redistribute foot traffic and reduce overcrowding.",
        },
      ],
    },
    4: {
      title: "Crowd Pressure Analysis",
      sections: [
        {
          question: "What is Crowd Pressure?",
          answer:
            "It refers to sudden changes in the number of people within a road segment over time, measured hourly.",
        },
        {
          question: "How is it measured?",
          answer:
            "Based on hourly Citydata: Pressure Rise is identified when there's a sharp increase in crowd density and a simultaneous drop in average speed. Pressure Down is the opposite—when density falls and speed rises.",
          bullets: [
            "Pressure Rise: 12AM: Density = 5, Speed = 6 → 1PM: Density = 10, Speed = 2",
            "No Pressure: 12AM: Density = 10, Speed = 2 → 1PM: Density = 5, Speed = 6",
          ],
        },
        {
          question: "What does the video show?",
          answer:
            "Red indicates segments under crowd pressure (build-up), while green signals relief or crowd dispersion, displayed per road segment per hour.",
        },
        {
          question: "How can municipalities use this metric?",
          answer:
            "Officials can identify specific hours and locations where crowd buildup occurs, allowing for better crowd management, early warnings, or intervention strategies.",
        },
      ],
    },
    5: {
      title: "Crowd Shockwave Detection",
      sections: [
        {
          question: "What is a Crowd Shockwave?",
          answer:
            "It represents sudden reductions in movement speed—typically a sign of congestion or crowd buildup.",
        },
        {
          question: "How is it measured or analyzed?",
          answer:
            "Analysis: It uses the 1st quartile (bottom 25%) of trip speeds from city data. Walking speeds falling below this threshold (often 3-5 km/h) are considered abnormal in normal road conditions. Road segments with average speeds below this threshold are identified and marked with red circles, updated hourly.",
        },
        {
          question: "What does the video show?",
          answer:
            "It highlights areas where traffic or pedestrian speeds drop significantly, signaling potential congestion or bottlenecks.",
        },
        {
          question: "How can municipalities use this metric?",
          answer:
            "Enforcers can monitor these shockwave zones by time and location to implement targeted interventions. For example, during evening peak hours, they might deploy additional personnel or adjust lane policies to prevent crowding based on historical speed data.",
        },
      ],
    },
    6: {
      title: "Throughput Efficiency",
      sections: [
        {
          question: "What is Throughput Efficiency?",
          answer:
            "Throughput efficiency refers to how effectively a road supports the flow of people, measured by comparing the number of people using the road to its available area.",
        },
        {
          question: "How is it measured or analyzed?",
          answer:
            "To analyze throughput efficiency, data from OpenStreetMap (OSM) is used to determine the area of each road segment. The flow rate (number of people) is then divided by this area to calculate the density in people per square meter (people/m²).",
        },
        {
          question: "What does the chart show?",
          answer:
            "The chart indicates that over 250 roads experience poor throughput efficiency during various times of the day, with densities exceeding 1.5 people/m² — a threshold associated with an 80% efficiency benchmark.",
        },
        {
          question: "How can municipalities use this metric?",
          answer:
            "Municipalities can use throughput efficiency to assess how well roads handle pedestrian flow relative to their area, helping identify overcrowded or underperforming spaces. By analyzing density data (e.g., people per square meter), they can prioritize infrastructure improvements, optimize street design, enhance safety planning, and support data-driven policy decisions. This metric also allows them to evaluate the effectiveness of urban interventions and ensure public spaces meet actual usage demands.",
        },
      ],
    },
    7: {
      title: "Crowd Simulation (Agent-Based)",
      sections: [
        {
          question: "What is a Crowd Shockwave?",
          answer:
            "This is an agent-based crowd simulation for Kashi, using crowdsourced GPS data from mobile apps to detect high-pressure and congestion areas and recommend alternate routes, enhancing the Flow and Accessibility Dashboard.",
        },
        {
          question: "How is it measured or analyzed?",
          answer:
            "Simulations provide a testing ground for planning events for road closures.",
        },
        {
          question: "What does the video show?",
          answer:
            "The visualization uses GPS data to simulate realistic movement of 50 agents (green segments) moving toward Kashivishwanath temple, taking alternate paths to avoid high pressure areas.",
        },
        {
          question: "How can municipalities use this metric?",
          answer:
            "Test road closures/alternate routes with Flow Rate, adjust routes for Velocity delays, redistribute traffic via Density, mitigate Pressure peaks, and reroute for Shockwave zones, aiding smart cities, enforcers (6-minute response), and planners (20% utilization gain).",
        },
      ],
    },
  };

  return (
    <WrapperContainer>
      {/* Left Navigation */}
      <NavigationSidebar>
        {[1, 2, 3, 4, 5, 6, 7].map((num) => (
          <NavButton
            key={num}
            active={selectedSection === num}
            onClick={() => setSelectedSection(num)}
          >
            {num}
          </NavButton>
        ))}
      </NavigationSidebar>

      {/* Iframe Container */}
      <IframeContainer>
        {/* Overlay untuk menutupi navigasi Looker Studio */}
        <OverlayBlock />

        <StyledIframe
          key={selectedSection}
          src={sectionUrls[selectedSection]}
          allowFullScreen
          sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        />
      </IframeContainer>

      {/* Right Info Panel */}
      <InfoPanel>
        <InfoTitle>{sectionInfo[selectedSection]?.title}</InfoTitle>

        {sectionInfo[selectedSection]?.sections?.map((section, idx) => (
          <div key={idx} style={{ marginBottom: "24px" }}>
            <MetricsTitle
              style={{
                marginBottom: "8px",
                fontSize: "16px",
                fontWeight: "600",
              }}
            >
              {section.question}
            </MetricsTitle>
            <InfoDescription
              style={{ marginBottom: section.bullets ? "12px" : "0" }}
            >
              {section.answer}
            </InfoDescription>

            {section.bullets && (
              <ul
                style={{
                  margin: "0",
                  paddingLeft: "40px",
                  listStyleType: "circle",
                }}
              >
                {section.bullets.map((bullet, bulletIdx) => (
                  <li
                    key={bulletIdx}
                    style={{
                      marginBottom: "8px",
                      fontSize: "14px",
                      lineHeight: "1.6",
                      color: "#555",
                    }}
                  >
                    {bullet}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </InfoPanel>
    </WrapperContainer>
  );
};

export default CrowdManagementComponent;
