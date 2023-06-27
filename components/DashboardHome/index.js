import React from "react";
import { Wrapper, ContentWrapper, CardItem } from "./element";
import Image from "next/image";

const DashboardHome = () => {
  const EconomyDummy = [
    {
      id: 1,
      title: "Traffic Congestion & Forecasting",
      date: "30 April 2023, 22:30PM",
      disable: false,
    },
    {
      id: 2,
      title: "Affordability",
      date: "30 April 2023, 22:30PM",
      disable: false,
    },
    {
      id: 3,
      title: "Transportation Market Segment",
      date: "Coming soon",
      disable: true,
    },
  ];

  const InfraDummy = [
    {
      id: 1,
      title: "Multimodal Scoring",
      date: "30 April 2023, 22:30PM",
      disable: false,
    },
    {
      id: 2,
      title: "Environmental Impact",
      date: "30 April 2023, 22:30PM",
      disable: false,
    },
    {
      id: 3,
      title: "Transport Demand & Capacity",
      date: "Coming soon",
      disable: false,
    },
  ];

  const PeopleDummy = [
    {
      id: 1,
      title: "People Movement",
      date: "30 April 2023, 22:30PM",
      disable: false,
    },
  
    {
      id: 2,
      title: "Policy Analysis",
      date: "Coming soon",
      disable: true,
    },
  ];
  return (
    <Wrapper>
      <h2>My Dashboard</h2>
      <ContentWrapper  color="#EFEEFC">
        <div>
          <h3>Economy</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
        {EconomyDummy.map((val, index) => {
          return (
            <CardItem key={index} disable={val.disable}>
              <div className="header-card">
                <div className="square" />
                <Image
                  src="/icons/info_1.svg"
                  alt="Info Icon"
                  width={24}
                  height={24}
                />
              </div>
              <div className="t20-semibold title-card ">{val.title}</div>
              <div className="t12-regular footer-card">
                <Image
                  src="/icons/clock_1.svg"
                  alt="Clock Icon"
                  width={24}
                  height={24}
                />
                Last viewed: {val.date}
              </div>
            </CardItem>
          );
        })}
      </ContentWrapper>

      <ContentWrapper color="#ECFDF3">
        <div>
          <h3>Economy</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
        {InfraDummy.map((val, index) => {
          return (
            <CardItem key={index} disable={val.disable}>
              <div className="header-card">
                <div className="square" />
                <Image
                  src="/icons/info_1.svg"
                  alt="Info Icon"
                  width={24}
                  height={24}
                />
              </div>
              <div className="t20-semibold title-card ">{val.title}</div>
              <div className="t12-regular footer-card">
                <Image
                  src="/icons/clock_1.svg"
                  alt="Clock Icon"
                  width={24}
                  height={24}
                />
                Last viewed: {val.date}
              </div>
            </CardItem>
          );
        })}
      </ContentWrapper>

      <ContentWrapper color="#FEE4E2">
        <div>
          <h3>Economy</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
        {PeopleDummy.map((val, index) => {
          return (
            <CardItem key={index} disable={val.disable}>
              <div className="header-card">
                <div className="square" />
                <Image
                  src="/icons/info_1.svg"
                  alt="Info Icon"
                  width={24}
                  height={24}
                />
              </div>
              <div className="t20-semibold title-card ">{val.title}</div>
              <div className="t12-regular footer-card">
                <Image
                  src="/icons/clock_1.svg"
                  alt="Clock Icon"
                  width={24}
                  height={24}
                />
                Last viewed: {val.date}
              </div>
            </CardItem>
          );
        })}
      </ContentWrapper>
    </Wrapper>
  );
};

export default DashboardHome;
