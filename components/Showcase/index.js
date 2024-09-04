import { CustomTooltip } from "../../utils/formatter";

import Image from "next/image";
import { Router, useRouter } from "next/router";
import React from "react";
import { LoadingScreen } from "..";
import { CardItem, ContentWrapper, Wrapper } from "./element";
const DashboardHome = () => {
  const [loading, setLoading] = React.useState(false);
  const router = useRouter();
  const dummyData = [
    {
      id: 2,
      title: "Accessibility",
      description:
        "Accessibility is a module in GauDT that provides mobility indicator of the possibilities and limitations for people to move from A to B, and how they can reach places of employment and education, parks, and other destinations, by all means of transport – walking, public transit, private vehicles, or cycling",
      disable: false,
      logo: "/icons/accessibility-icon.svg",
      location: "/accessibility/main",
    },
    {
      id: 1,
      title: "Route Planner",
      description:
        "The process of finding the most efficient path or route for transportation, considering factors such as distance, traffic conditions, and road quality.",
      disable: false,
      logo: "/icons/road-planner-icon.svg",
      location: "/accessibility/route-planner",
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
          <h2 className="t18-bold">Showcase</h2>
          <p className="t14-regular">
            Free Trial Showcase offers hands-on access to powerful tools for
            Road Planning and Accessibility, empowering users to effortlessly
            chart optimized routes and enhance inclusivity in navigation.
          </p>
        </div>
        {dummyData.map((val, index) => {
          return (
            <CardItem
              key={index}
              disable={val.disable}
              onClick={() => handleClick(val.location)}
            >
              <div className="header-card">
                <div>
                  <Image
                    src={val?.logo}
                    alt={val?.logo}
                    width={58}
                    height={58}
                  />
                </div>
                <CustomTooltip title={val.description || "oke"}>
                  <Image
                    src="/icons/info_1.svg"
                    alt="Info Icon"
                    width={24}
                    height={24}
                    className="cursor-pointer"
                  />
                </CustomTooltip>
              </div>
              <div className=" title-card ">
                <p className="t20-semibold">{val.title}</p>
                {/* <p className="t14-regular">{val.description}</p> */}
              </div>
              <div className="t12-regular">
                <button className="btn-trial">Free Trial</button>
              </div>
            </CardItem>
          );
        })}
      </ContentWrapper>
    </Wrapper>
  );
};

export default DashboardHome;
