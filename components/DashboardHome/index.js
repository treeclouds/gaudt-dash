import React from "react";
import { Wrapper, ContentWrapper, CardItem, DisableWrapper } from "./element";
import Image from "next/image";
import { Tooltip } from "@nextui-org/react";
import moment from "moment";
import { useRouter } from "next/router";

const DashboardHome = ({ token }) => {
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
        token === "tokenValueHex64B"
          ? "/dashboard?user=B"
          : "/dashboard?user=A",
    },
    {
      id: 2,
      title: "Affordability",
      date: `${today.diff("6 July 2023", "days")} days ago`,
      disable: false,
      logo: "/icons/afford-icon.svg",
      description:
        "Gain insights into traffic patterns, predict congestion, and optimize transportation planning. Experience the power of data-driven decision-making during",
      location: "/affordability",
    },
    {
      id: 3,
      title: "Transportation Market Segment",
      date: "Coming soon",
      disable: true,
      logo: "/icons/transport-market-icon.svg",
      description:
        "Gain insights into traffic patterns, predict congestion, and optimize transportation planning. Experience the power of data-driven decision-making during",
      location: "/affordability",
    },
  ];

  const InfraDummy = [
    {
      id: 1,
      title: "Multimodal Scoring",
      date: `${today.diff("6 July 2023", "days")} days ago`,
      disable: false,
      logo: "/icons/multi-icon.svg",
      description:
        "Gain insights into traffic patterns, predict congestion, and optimize transportation planning. Experience the power of data-driven decision-making during",
      location: "/environment",
    },
    {
      id: 2,
      title: "Environmental Impact",
      date: `${today.diff("2 July 2023", "days")} days ago`,
      disable: false,
      logo: "/icons/environmental-icon.svg",
      description:
        "Gain insights into traffic patterns, predict congestion, and optimize transportation planning. Experience the power of data-driven decision-making during",
      location: "/environment",
    },
    {
      id: 3,
      title: "Transport Demand & Capacity",
      date: `${today.diff("8 July 2023", "days")} days ago`,
      disable: false,
      logo: "/icons/transport-icon.svg",
      description:
        "Gain insights into traffic patterns, predict congestion, and optimize transportation planning. Experience the power of data-driven decision-making during",
      location: "/environment",
    },
  ];

  const PeopleDummy = [
    {
      id: 1,
      title: "People Movement",
      date: `${today.diff("4 July 2023", "days")} days ago`,
      disable: false,
      logo: "/icons/people-icon.svg",
      description:
        "Gain insights into traffic patterns, predict congestion, and optimize transportation planning. Experience the power of data-driven decision-making during",
      location: "/peoplemovement",
    },

    {
      id: 2,
      title: "Policy Analysis",
      date: `Coming soon`,
      disable: true,
      logo: "/icons/policy-icon.svg",
      description:
        "Gain insights into traffic patterns, predict congestion, and optimize transportation planning. Experience the power of data-driven decision-making during",
      location: "/",
    },
    {
      id: 3,
      title: "Leaf Map",
      date: `${today.diff("4 July 2023", "days")} days ago`,
      disable: false,
      logo: "/icons/multi-icon.svg",
      description:
        "Leafmap example",
      location: "/leafmap",
    },
  ];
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
                  router.push(val.location);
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
                <Tooltip content={val.description || "oke"} rounded>
                  <Image
                    src="/icons/info_1.svg"
                    alt="Info Icon"
                    width={24}
                    height={24}
                  />
                </Tooltip>
              </div>
              <div className="t18-bold title-card ">{val.title}</div>
              {val.date === "Coming soon" ? (
                <button className="btn-comingsoon t12-regular">
                  Coming soon
                </button>
              ) : (
                <div className="t12-regular footer-card">
                  Viewed: {val.date}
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
                  router.push(val.location);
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
                <Tooltip content={val.description || "oke"} rounded>
                  <Image
                    src="/icons/info_1.svg"
                    alt="Info Icon"
                    width={24}
                    height={24}
                  />
                </Tooltip>
              </div>
              <div className="t18-bold title-card ">{val.title}</div>
              {val.date === "Coming soon" ? (
                <button className="btn-comingsoon t12-regular">
                  Coming soon
                </button>
              ) : (
                <div className="t12-regular footer-card">
                  Viewed: {val.date}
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
                  router.push(val.location);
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
                <Tooltip content={val.description || "oke"} rounded>
                  <Image
                    src="/icons/info_1.svg"
                    alt="Info Icon"
                    width={24}
                    height={24}
                  />
                </Tooltip>
              </div>
              <div className="t18-bold title-card ">{val.title}</div>
              {val.date === "Coming soon" ? (
                <button className="btn-comingsoon t12-regular">
                  Coming soon
                </button>
              ) : (
                <div className="t12-regular footer-card">
                  Viewed: {val.date}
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
