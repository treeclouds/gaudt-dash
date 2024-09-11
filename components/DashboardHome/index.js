import React from "react";
import { Wrapper, ContentWrapper, CardItem, DisableWrapper } from "./element";
import Image from "next/image";
import moment from "moment";
import { useRouter } from "next/router";
import { LoadingScreen } from "..";
import { CustomTooltip } from "../../utils/formatter";
import { useSharedState } from "../../context/SharedStateContext";
import { menuList, itemsToDisplay } from "../../utils/config";

const DashboardHome = ({ token }) => {
  const [loading, setLoading] = React.useState(false);
  const { sharedValue } = useSharedState();

  const router = useRouter();

  const filteredInfraDummy = itemsToDisplay(menuList.infra, sharedValue);
  const filteredEconomyDummy = itemsToDisplay(menuList.economy, sharedValue);
  const filteredPeopleDummy = itemsToDisplay(menuList.people, sharedValue);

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
        {filteredEconomyDummy?.length > 0 ? (
          <div>
            <h3 className="t18-bold">Economy</h3>
            <p className="t14-regular">
              Economic Insights transform complex data into clear metrics on
              Traffic Congestion and Forecasting, Transportation
              Affordability, and Market Segments
            </p>
          </div>
        ) : null}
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
        {filteredInfraDummy?.length > 0 ? (
          <div>
            <h3 className="t18-bold">Infrastructure</h3>
            <p className="t14-regular">
              Infrastructure Insights reveal Multimodal Scoring, Transport
              Demand & Capacity, and Environmental Impacts for holistic urban
              planning.
            </p>
          </div>
        ) : null}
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
        {filteredPeopleDummy?.length > 0 ? (
          <div>
            <h3 className="t18-bold">People</h3>
            <p className="t14-regular">
              People Insights delve into People Movement and Policy Analysis.
            </p>
          </div>
        ) : null}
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
