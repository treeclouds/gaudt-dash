import React from "react";
import { Wrapper, ContentWrapper, CardItem, DisableWrapper } from "./element";
import Image from "next/image";
import { Tooltip } from "@nextui-org/react";
import moment from "moment";
import { useRouter } from "next/router";
import { LoadingScreen } from "..";

const DashboardHome = ({ token }) => {
  const [loading, setLoading] = React.useState(false);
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
      title: "Demand-responsive transport (DRT) Site Analytics",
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
      id: 2,
      title: "Environmental Impact",
      date: `${today.diff("2 July 2023", "days")} days ago`,
      disable: false,
      logo: "/icons/environmental-icon.svg",
      description:
        "Enable transportation sector policy makers to effectively assess CO2 emissions with our environmental dashboard. Use data-driven insights to target and enhance green transportation solutions in areas of greatest need for sustainable urban planning",
      location: "/environment",
    },

    {
      id: 1,
      title: "Good City Score",
      date: `${today.diff("2 July 2023", "days")} days ago`,
      disable: false,
      logo: "/icons/multi-icon.svg",
      description: "Gain Walk score point for bike travel and transit",
      location: "/goodcity/amenities-access",
    },
    {
      id: 3,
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
      id: 1,
      title: "People Movement",
      date: `${today.diff("4 July 2023", "days")} days ago`,
      disable: false,
      logo: "/icons/people-icon.svg",
      description:
        "Access critical insights into people movement with our dashboard, enabling you to analyze commuting patterns, peak travel times, activity distribution, and more. Leverage this data to design user-centered services and make informed planning decisions",
      location: "/peoplemovement",
    },
    {
      id: 2,
      title: "SDK Analytics & Nudge",
      date: `${today.diff("4 July 2023", "days")} days ago`,
      disable: false,
      logo: "/icons/policy-icon.svg",
      description:
        "People Movement analytics from SDK data such as transport modes, home, work, significant locations, origin-destinations patterns, users lifestyle segment analysis, driving insights and more.",
      location: "/sdk-analytics-nudge/main",
    },
    {
      id: 3,
      title: "H+T Classic",
      date: `${today.diff("4 July 2023", "days")} days ago`,
      disable: false,
      logo: "/icons/multi-icon.svg",
      description: "Leafmap example",
      location: "/leafmap",
    },
  ];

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
        {EconomyDummy.map((val, index) => {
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
                  <Tooltip
                    content={val.description || "oke"}
                    placement={val.id === 3 ? "left" : "top"}
                    rounded
                  >
                    <Image
                      src="/icons/info_1.svg"
                      alt="Info Icon"
                      width={24}
                      height={24}
                    />
                  </Tooltip>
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
          <h3 className="t18-bold">Infrastructure</h3>
          <p className="t14-regular">
            Infrastructure Insights reveal Multimodal Scoring, Transport Demand
            & Capacity, and Environmental Impacts for holistic urban planning.
          </p>
        </div>
        {InfraDummy.map((val, index) => {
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
                  <Tooltip
                    content={val.description || "oke"}
                    placement={val.id === 3 ? "left" : "top"}
                    rounded
                  >
                    <Image
                      src="/icons/info_1.svg"
                      alt="Info Icon"
                      width={24}
                      height={24}
                    />
                  </Tooltip>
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
        {PeopleDummy.map((val, index) => {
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
                  <Tooltip content={val.description || "oke"} rounded>
                    <Image
                      src="/icons/info_1.svg"
                      alt="Info Icon"
                      width={24}
                      height={24}
                    />
                  </Tooltip>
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
