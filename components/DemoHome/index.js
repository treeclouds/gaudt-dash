import React from "react";
import { Wrapper, ContentWrapper, CardItem } from "./element";
import Image from "next/image";

const DashboardHome = () => {
  const dummyData = [
    {
      id: 1,
      title: "Road Planner",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      disable: false,
    },
    {
      id: 2,
      title: "Accessibility",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      disable: false,
    },
  ];

  return (
    <Wrapper>
      <h2>Demo</h2>
      
      <ContentWrapper>
          {dummyData.map((val, index) => {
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
                <div className=" title-card ">
                  <p className="t20-semibold">{val.title}</p>
                  <p className="t14-regular">{val.description}</p>
                </div>
                <div className="t12-regular footer-card">
                    <button className="btn-trial t16-semibold">Free Trial</button>
                </div>
              </CardItem>
            );
          })}

      </ContentWrapper>

    </Wrapper>
  );
};

export default DashboardHome;
