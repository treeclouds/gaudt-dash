import React from "react";
import { Wrapper, ContentWrapper, CardItem, DisableWrapper } from "./element";
import Image from "next/image";
import moment from "moment";
import { useRouter } from "next/router";
import { LoadingScreen } from "..";
import { CustomTooltip } from "../../utils/formatter";

const DashboardHome = ({ token }) => {
  const [loading, setLoading] = React.useState(false);
  const [currentCountry, setCurrentCountry] = React.useState("displayAll");
  const router = useRouter();
  const today = moment();
  const EconomyDummy = [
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
  ];

  const InfraDummy = [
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
      location: "/goodcity/amenities-access",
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
    // {
    //   id: 3,
    //   title: "Transport Demand & Capacity",
    //   date: "Coming soon",
    //   disable: true,
    //   logo: "/icons/transport-icon.svg",
    //   description:
    //     "Gain insights into traffic patterns, predict congestion, and optimize transportation planning. Experience the power of data-driven decision-making during",
    //   location: "/environment",
    // },
  ];

  const PeopleDummy = [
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
  ];

  const itemsToDisplay = (items, country) => {
    const idsToDisplay = countryItemMapping[country] || [];
    if (!country || idsToDisplay.length === 0) {
      return items;
    }
    return items.filter((item) => idsToDisplay.includes(item.id));
  };
  const countryItemMapping = {
    displayAll: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    Singapore: [1, 2, 3, 4, 5], // Display "Environmental Impact"
    Indonesia: [1, 3, 5, 9], // Display "Good City Score" and "Proptech Analytics"
    // Add more countries and their corresponding IDs here
  };

  const filteredInfraDummy = itemsToDisplay(InfraDummy, currentCountry);
  const filteredEconomyDummy = itemsToDisplay(EconomyDummy, currentCountry);
  const filteredPeopleDummy = itemsToDisplay(PeopleDummy, currentCountry);

  const handleClick = (link) => {
    router.push(link);
    setLoading(true);
  };
  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <Wrapper>
      <ContentWrapper>
        <div>
          <h3 className="t18-bold">Economy</h3>
          <p className="t14-regular">
            Economic Insights transform complex data into clear metrics on
            Traffic Congestion and Forecasting, Transportation
            Affordability, and Market Segments
          </p>
        </div>
        {filteredEconomyDummy.map((val, index) => {
          return (
            <CardItem
              key={index}
              disable={val.disable}
              onClick={() => {
                if (!val.disable) {
                  handleClick(val.location);
                }
              }}
            >
              <div className="header-card">
                <div>
                  <Image
                    className="image-logo"
                    src={val?.logo}
                    alt={val?.logo}
                    width={58}
                    height={58}
                  />
                </div>
                <div>
                  {val.disable ? null : (
                    <CustomTooltip title={val.description || "oke"}>
                      <Image
                        src="/icons/info_1.svg"
                        alt="Info Icon"
                        width={24}
                        height={24}
                      />
                    </CustomTooltip>
                  )}
                </div>
              </div>
              <div className="t18-bold title-card ">{val.title}</div>
              {val.date === "Coming soon" ? (
                <button className="btn-comingsoon t12-regular">
                  Coming soon
                </button>
              ) : (
                <div className="t12-regular footer-card">
                  {/* Viewed: {val.date} */}
                </div>
              )}
            </CardItem>
          );
        })}
      </ContentWrapper>

      <ContentWrapper>
        <div>
          <h3 className="t18-bold">Infrastructure</h3>
          <p className="t14-regular">
            Infrastructure Insights reveal Multimodal Scoring, Transport Demand
            & Capacity, and Environmental Impacts for holistic urban planning.
          </p>
        </div>
        {filteredInfraDummy.map((val, index) => {
          return (
            <CardItem
              key={index}
              disable={val.disable}
              onClick={() => {
                if (!val.disable) {
                  handleClick(val.location);
                }
              }}
            >
              <div className="header-card">
                <div>
                  <Image
                    className="image-logo"
                    src={val?.logo}
                    alt={val?.logo}
                    width={58}
                    height={58}
                  />
                </div>
                {val.disable ? null : (
                  <CustomTooltip title={val.description || "oke"} >
                    <Image
                      src="/icons/info_1.svg"
                      alt="Info Icon"
                      width={24}
                      height={24}
                    />
                  </CustomTooltip>
                )}
              </div>
              <div className="t18-bold title-card ">{val.title}</div>
              {val.date === "Coming soon" ? (
                <button className="btn-comingsoon t12-regular">
                  Coming soon
                </button>
              ) : (
                <div className="t12-regular footer-card">
                  {/* Viewed: {val.date} */}
                </div>
              )}
            </CardItem>
          );
        })}
      </ContentWrapper>
      <ContentWrapper>
        <div>
          <h3 className="t18-bold">People</h3>
          <p className="t14-regular">
            People Insights delve into People Movement and Policy Analysis.
          </p>
        </div>
        {filteredPeopleDummy.map((val, index) => {
          return (
            <CardItem
              key={index}
              disable={val.disable}
              onClick={() => {
                if (!val.disable) {
                  handleClick(val.location);
                }
              }}
            >
              <div className="header-card">
                <div>
                  <Image
                    className="image-logo"
                    src={val?.logo}
                    alt={val?.logo}
                    width={58}
                    height={58}
                  />
                </div>
                {val.disable ? null : (
                  <CustomTooltip title={val.description || "oke"} >
                    <Image
                      src="/icons/info_1.svg"
                      alt="Info Icon"
                      width={24}
                      height={24}
                    />
                  </CustomTooltip>
                )}
              </div>
              <div className="t18-bold title-card ">{val.title}</div>
              {val.date === "Coming soon" ? (
                <button className="btn-comingsoon t12-regular">
                  Coming soon
                </button>
              ) : (
                <div className="t12-regular footer-card">
                  {/* Viewed: {val.date} */}
                </div>
              )}
            </CardItem>
          );
        })}
      </ContentWrapper>
    </Wrapper>
  );
};

export default DashboardHome;
