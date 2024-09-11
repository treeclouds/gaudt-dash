import { CustomTooltip } from "../../utils/formatter";

import Image from "next/image";
import { Router, useRouter } from "next/router";
import React from "react";
import { LoadingScreen } from "..";
import { CardItem, ContentWrapper, Wrapper } from "./element";
import { useSharedState } from "../../context/SharedStateContext";
import { itemsToDisplay, menuList } from "../../utils/config";
const DashboardHome = () => {
  const [loading, setLoading] = React.useState(false);
  const router = useRouter();
  const { sharedValue } = useSharedState();

  const handleClick = (link) => {
    router.push(link);
    setLoading(true);
  };
  if (loading) {
    return <LoadingScreen />;
  }

  const filtereddDummyData = itemsToDisplay(menuList.showcase, sharedValue);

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
        {filtereddDummyData.map((val, index) => {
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
