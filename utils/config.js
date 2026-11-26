import Cookies from "universal-cookie";

const cookies = new Cookies();
const token = cookies.get("getUserInfo");

export const menuList = {
  economy: [
    {
      id: 1,
      title: "Traffic Congestion & Forecasting",
      disable: false,
      logo: "/icons/traffic-logo.svg",
      logoDisable: "/icons/traffic-logo-disable.svg",
      description:
        "Gain insights into traffic patterns, predict congestion, and optimize transportation planning. Experience the power of data-driven decision-making during",
      location:
        token === "tokenValueHex64B" ? "/dashboard?user=B" : "/tcnf?user=A",
    },
    {
      id: 2,
      title: "Affordability",
      disable: false,
      logo: "/icons/afford-icon.svg",
      logoDisable: "/icons/afford-icon-disable.svg",
      description:
        "Empower urban planners to identify areas in need of improved public transportation services. Utilize data-driven insights to predict demand and optimize public transportation planning, enhancing accessibility and convenience for urban residents",
      location: "/affordability",
    },
    {
      id: 3,
      title: "Demand-responsive transport (DRT) Sites Analytics",
      disable: false,
      logo: "/icons/transport-market-icon.svg",
      logoDisable: "/icons/transport-market-icon-disable.svg",
      description:
        "Geospatial analytics to discover the best locations  to operate demand-responsive transport (DRT) services and achieve sustainable, resilient, and human-centric mobility systems.",
      location: "/drt-analytics/main",
    },
  ],
  infra: [
    {
      id: 4,
      title: "Environmental Impact",
      disable: false,
      logo: "/icons/environmental-icon.svg",
      logoDisable: "/icons/environmental-icon-disable.svg",
      description:
        "Enable transportation sector policy makers to effectively assess CO2 emissions with our environmental dashboard. Use data-driven insights to target and enhance green transportation solutions in areas of greatest need for sustainable urban planning",
      location: "/environment",
    },

    {
      id: 5,
      title: "Access to Amenities",
      disable: false,
      logo: "/icons/multi-icon.svg",
      logoDisable: "/icons/multi-icon-disable.svg",
      description:
        "Access to Amenities provides a comprehensive scoring system for various essential amenities, including schools, healthcare, childcare, parks etc. Users can also utilize the simulator to modify points of interest and explore their impact on access to amenity score",
      location: "/goodcity/multimodal-access",
    },
    {
      id: 6,
      title: "Proptech Analytics",
      disable: false,
      logo: "/icons/transport-icon.svg",
      logoDisable: "/icons/transport-icon-disable.svg",
      description:
        "Geospatial analytics to provide insights from comparing property developers among peers, visitor levels, surrounding point-of-interests, inbound and outbound trip patterns, CO2e emissions and more.",
      location: "/proptech-analytics/main",
    },
    {
      id: 12,
      title: "Urban Heat Island",
      disable: true,
      logo: "/icons/environmental-icon.svg",
      logoDisable: "/icons/environmental-icon-disable.svg",
      description: "Urban Heat Island",
      location: "/",
    },
    {
      id: 13,
      title: "Hazard Analytics",
      disable: true,
      logo: "/icons/environmental-icon.svg",
      logoDisable: "/icons/environmental-icon-disable.svg",
      description:
        "Simulate the impact on reachability isochrone, recommends diversion routes based on the barriers due to man-made or natural hazards. Amenities score reduction analyzer for pre- and post-hazard assessment and recovery planning",
      location: "/hazardanalytic/reachability",
    },
    {
      id: 16,
      title: "Urban Metro Flood Risk Assessment",
      disable: false,
      logo: "/icons/environmental-icon.svg",
      logoDisable: "/icons/environmental-icon-disable.svg",
      description:
        "The Urban Metro Flood Risk Analysis provides a comprehensive assessment of flood risks within urban areas by evaluating four key components: Hazard Risk, Exposure Risk, Vulnerability Risk, and Integrated Flood Risk. It identifies areas susceptible to flooding, assesses the potential impact on people, infrastructure, and critical urban assets, and evaluates their sensitivity to flood events. By integrating these components, the analysis generates an overall flood risk profile to support informed decision-making, urban planning, infrastructure management, and effective flood mitigation strategies.",
      location: "/urban-metro-flood-risk/hazard-analysis",
    },
  ],
  people: [
    {
      id: 7,
      title: "People Movement",
      disable: false,
      logo: "/icons/people-icon.svg",
      logoDisable: "/icons/people-icon-disable.svg",
      description:
        "Access critical insights into people movement with our dashboard, enabling you to analyze commuting patterns, peak travel times, activity distribution, and more. Leverage this data to design user-centered services and make informed planning decisions",
      location: "/peoplemovement",
    },
    {
      id: 8,
      title: "SDK Analytics & Nudge",
      disable: false,
      logo: "/icons/policy-icon.svg",
      logoDisable: "/icons/policy-icon-disable.svg",
      description:
        "People Movement analytics from SDK data such as transport modes, home, work, significant locations, origin-destinations patterns, users lifestyle segment analysis, driving insights and more.",
      location: "/sdk-analytics-nudge/main",
    },
    {
      id: 9,
      title: "Lab",
      disable: false,
      logo: "/icons/multi-icon.svg",
      logoDisable: "/icons/multi-icon-disable.svg",
      description: "Experiment Pages",
      location: "/lab/citytwin",
    },
    {
      id: 14,
      title: "Crowd Management",
      disable: false,
      logo: "/icons/people-icon.svg",
      logoDisable: "/icons/people-icon-disable.svg",
      description:
        "People movement crowd intelligence analyzing flow rates, velocity shifts, pressure surges, shockwaves, and throughput",
      location: "/crowd-management/main",
    },
    {
      id: 15,
      title: "Advanced Route Planner",
      disable: false,
      logo: "/icons/road-planner-icon.svg",
      logoDisable: "/icons/road-planner-icon-disable.svg",
      description:
        "Advanced Route Planner delivers intelligent route optimization by generating alternative paths that factor in real-time congestion and nearby amenities. It also features a Route Diversion Analyzer, allowing users to define custom boundaries and instantly reroute traffic to avoid restricted or impacted zones.",
      location: "/alternate-route-planner/route-planner",
    },
  ],
  showcase: [
    {
      id: 10,
      title: "Accessibility",
      description:
        "Accessibility is a module in GauDT that provides mobility indicator of the possibilities and limitations for people to move from A to B, and how they can reach places of employment and education, parks, and other destinations, by all means of transport – walking, public transit, private vehicles, or cycling",
      disable: false,
      logo: "/icons/accessibility-icon.svg",
      logoDisable: "/icons/accessibility-icon-disable.svg",
      location: "/accessibility/main",
    },
    {
      id: 11,
      title: "Route Planner",
      description:
        "The process of finding the most efficient path or route for transportation, considering factors such as distance, traffic conditions, and road quality.",
      disable: false,
      logo: "/icons/road-planner-icon.svg",
      logoDisable: "/icons/road-planner-icon-disable.svg",
      location: "/accessibility/route-planner",
    },
  ],
};

export const city = {
  HANOI: "hanoi",
  MANILA: "manila",
  KUALA_LUMPUR: "kuala_lumpur",
  SINGAPORE: "singapore",
  NEW_YORK: "new_york",
  MANCHESTER: "manchester",
  LONDON: "london",
  JAKARTA: "jakarta",
  BALI: "bali",
  CHIYODA: "chiyoda",
  TOKYO: "tokyo",
  GLOBAL: "global",
  TNT_POST: "tnt-pos",
  INDIA_VARANASI: "ind-varanasi",
  PUTRAJAYA: "putrajaya",
};

export const cityCoordinates = {
  HANOI: { lat: 21.0285, lng: 105.8542 }, // Hoàn Kiếm Lake, Hanoi
  MANILA: { lat: 14.5995, lng: 120.9842 }, // Rizal Park, Manila
  KUALA_LUMPUR: { lat: 3.1579, lng: 101.7113 }, // Petronas Twin Towers
  SINGAPORE: { lat: 1.283, lng: 103.8607 }, // Marina Bay Sands
  NEW_YORK: { lat: 40.7851, lng: -73.9683 }, // Central Park
  MANCHESTER: { lat: 53.483, lng: -2.2446 }, // Manchester Town Hall
  LONDON: { lat: 51.5074, lng: -0.1278 }, // Trafalgar Square
  JAKARTA: { lat: -6.1751, lng: 106.8286 }, // Monas (National Monument)
  BALI: { lat: -8.6705, lng: 115.2126 }, // Renon, Denpasar (central urban area)
  CHIYODA: { lat: 35.6852, lng: 139.7528 }, // Imperial Palace, Tokyo
  TOKYO: { lat: 35.6586, lng: 139.7454 }, // Tokyo Tower
  GLOBAL: { lat: -6.1751, lng: 106.8286 }, // Default to Jakarta

  // Newly requested:
  TNT_POST: { lat: 10.6549, lng: -61.5102 },
  INDIA_VARASI: { lat: 25.3176, lng: 82.9739 }, // Dashashwamedh Ghat, Varanasi
};

const countryItemMapping = {
  [city.GLOBAL]: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  [city.JAKARTA]: [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 10], // Display based on ID
  [city.KUALA_LUMPUR]: [11, 10, 3],
  [city.SINGAPORE]: [11, 10],
  [city.BALI]: [],
  [city.NEW_YORK]: [],
  [city.MANCHESTER]: [],
  [city.CHIYODA]: [],
  [city.LONDON]: [],
  [city.MANILA]: [],
  [city.TOKYO]: [],
  [city.HANOI]: [],
};

export const itemsToDisplay = (items, country) => {
  const idsToDisplay = countryItemMapping[country] || "not_listed";
  if (idsToDisplay === "not_listed") {
    return items;
  }

  return items.filter((item) => idsToDisplay.includes(item.id));
};

export const LINE_WIDTH_BY_ZOOM = [
  "interpolate",
  ["linear"],
  ["zoom"],
  10,
  0.5,
  12,
  1,
  14,
  1.5,
  15,
  5,
];

// Shared risk-level colours for rail stop coloring across all Flood Analysis pages.
// Update here once — every component picks it up via their local constants.js re-export.
export const RISK_LEVEL_COLORS = {
  very_low: "#FED976",
  low: "#FEB24C",
  medium: "#FD8D3C",
  high: "#F03B20",
  very_high: "#BD0026",
};
