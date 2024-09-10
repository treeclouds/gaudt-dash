import moment from "moment";
import Cookies from "universal-cookie";

const cookies = new Cookies();
const token = cookies.get("getUserInfo");
const today = moment();

export const menuList = {
  economy: [
    {
      id: 1,
      title: "Traffic Congestion & Forecasting",
      date: `${today.diff("3 July 2023", "days")} days ago`,
      disable: false,
      logo: "/icons/traffic-logo.svg",
      description:
        "Gain insights into traffic patterns, predict congestion, and optimize transportation planning. Experience the power of data-driven decision-making during",
      location:
        token === "tokenValueHex64B" ? "/dashboard?user=B" : "/tcnf?user=A",
    },
    {
      id: 2,
      title: "Affordability",
      date: `${today.diff("6 July 2023", "days")} days ago`,
      disable: false,
      logo: "/icons/afford-icon.svg",
      description:
        "Empower urban planners to identify areas in need of improved public transportation services. Utilize data-driven insights to predict demand and optimize public transportation planning, enhancing accessibility and convenience for urban residents",
      location: "/affordability",
    },
    {
      id: 3,
      title: "Demand-responsive transport (DRT) Sites Analytics",
      date: `${today.diff("6 July 2023", "days")} days ago`,
      disable: false,
      logo: "/icons/transport-market-icon.svg",
      description:
        "Geospatial analytics to discover the best locations  to operate demand-responsive transport (DRT) services and achieve sustainable, resilient, and human-centric mobility systems.",
      location: "/drt-analytics/main",
    },
  ],
  infra: [
    {
      id: 4,
      title: "Environmental Impact",
      date: `${today.diff("2 July 2023", "days")} days ago`,
      disable: false,
      logo: "/icons/environmental-icon.svg",
      description:
        "Enable transportation sector policy makers to effectively assess CO2 emissions with our environmental dashboard. Use data-driven insights to target and enhance green transportation solutions in areas of greatest need for sustainable urban planning",
      location: "/environment",
    },
    {
      id: 5,
      title: "Access to Amenities",
      date: `${today.diff("2 July 2023", "days")} days ago`,
      disable: false,
      logo: "/icons/multi-icon.svg",
      description:
        "Access to Amenities provides a comprehensive scoring system for various essential amenities, including schools, healthcare, childcare, parks etc. Users can also utilize the simulator to modify points of interest and explore their impact on access to amenity score",
      location: "/goodcity/simulation",
    },
    {
      id: 6,
      title: "Proptech Analytics",
      date: `${today.diff("2 July 2023", "days")} days ago`,
      disable: false,
      logo: "/icons/transport-icon.svg",
      description:
        "Geospatial analytics to provide insights from comparing property developers among peers, visitor levels, surrounding point-of-interests, inbound and outbound trip patterns, CO2e emissions and more.",
      location: "/proptech-analytics/main",
    },
  ],
  people: [
    {
      id: 7,
      title: "People Movement",
      date: `${today.diff("4 July 2023", "days")} days ago`,
      disable: false,
      logo: "/icons/people-icon.svg",
      description:
        "Access critical insights into people movement with our dashboard, enabling you to analyze commuting patterns, peak travel times, activity distribution, and more. Leverage this data to design user-centered services and make informed planning decisions",
      location: "/peoplemovement",
    },
    {
      id: 8,
      title: "SDK Analytics & Nudge",
      date: `${today.diff("4 July 2023", "days")} days ago`,
      disable: false,
      logo: "/icons/policy-icon.svg",
      description:
        "People Movement analytics from SDK data such as transport modes, home, work, significant locations, origin-destinations patterns, users lifestyle segment analysis, driving insights and more.",
      location: "/sdk-analytics-nudge/main",
    },
    {
      id: 9,
      title: "H+T Classic",
      date: `${today.diff("4 July 2023", "days")} days ago`,
      disable: false,
      logo: "/icons/multi-icon.svg",
      description: "Leafmap example",
      location: "/leafmap",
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
      location: "/accessibility/main",
    },
    {
      id: 11,
      title: "Route Planner",
      description:
        "The process of finding the most efficient path or route for transportation, considering factors such as distance, traffic conditions, and road quality.",
      disable: false,
      logo: "/icons/road-planner-icon.svg",
      location: "/accessibility/route-planner",
    },
  ],
};

//
const countryItemMapping = {
  Jakarta: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 10], // Display based on ID
  Bali: [10, 1, 2, 3, 4, 5],
  "Kuala Lumpur": [11, 10],
  Singapore: [11, 10],
  "New York": [],
  Manchaster: [],
  Chiyoda: [],
  London: [],
};

export const itemsToDisplay = (items, country) => {
  const idsToDisplay = countryItemMapping[country] || [];
  return items.filter((item) => idsToDisplay.includes(item.id));
};
