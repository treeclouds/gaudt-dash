import React from "react";
import {
  Wrapper,
  ContentWrapper,
  CardItem,
  DisableWrapper,
  ContentWrapperAdditional,
} from "./element";
import Image from "next/image";
import moment from "moment";
import { useRouter } from "next/router";
import { LoadingScreen } from "..";
import { CustomTooltip } from "../../utils/formatter";
import { useSharedState } from "../../context/SharedStateContext";
import { menuList, itemsToDisplay } from "../../utils/config";

const DashboardHome = ({ token }) => {
  const [loading, setLoading] = React.useState(false);
  const { sharedValue, cityDetail } = useSharedState();

  const router = useRouter();

  const filteredEconomyDummy = menuList.economy.map((item) => {
    if (item.id === 2) {
      return {
        ...item,
        disable:
          !cityDetail?.section_visibility?.explore_economic?.affordability
            ?.enabled,
      };
    } else if (item.id === 3) {
      return {
        ...item,
        disable:
          !cityDetail?.section_visibility?.explore_economic?.drt_sites_analytics
            ?.enabled,
      };
    } else if (item.id === 1) {
      return {
        ...item,
        disable:
          !cityDetail?.section_visibility?.explore_economic
            ?.traffic_congestion_forecasting?.enabled,
      };
    }
    return item;
  });

  const filteredInfraDummy = menuList.infra.map((item) => {
    if (item.id === 6) {
      return {
        ...item,
        disable:
          !cityDetail?.section_visibility?.explore_infrastructure
            ?.proptech_analytics?.enabled,
      };
    } else if (item.id === 4) {
      return {
        ...item,
        disable:
          !cityDetail?.section_visibility?.explore_infrastructure
            ?.environment_impact.enabled,
      };
    } else if (item.id === 5) {
      return {
        ...item,
        disable:
          !cityDetail?.section_visibility?.explore_infrastructure
            ?.access_to_amenities.enabled,
      };
    }

    return item;
  });

  const filteredInfra2Dummy = menuList.infra2.map((item) => {
    if (item.id === 12) {
      return {
        ...item,
        disable:
          !cityDetail?.section_visibility?.explore_infrastructure
            ?.urban_heat_island?.enabled,
      };
    } else if (item.id === 13) {
      return {
        ...item,
        disable:
          !cityDetail?.section_visibility?.explore_infrastructure
            ?.hazard_analysis?.enabled,
      };
    }
    return item;
  });

  const filteredPeopleDummy = menuList.people.map((item) => {
    if (item.id === 8) {
      return {
        ...item,
        disable:
          !cityDetail?.section_visibility?.explore_people?.sdk_analytics_nudge
            ?.enabled,
      };
    } else if (item.id === 7) {
      return {
        ...item,
        disable:
          !cityDetail?.section_visibility?.explore_people?.people_movement
            ?.enabled,
      };
    } else if (item.id === 9) {
      return {
        ...item,
        disable: !cityDetail?.section_visibility?.explore_people?.lab?.enabled,
      };
    }
    return item;
  });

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
        {filteredEconomyDummy?.map((val, index) => {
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
        {filteredInfraDummy?.map((val, index) => {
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

      <ContentWrapperAdditional>
        <div></div>
        {filteredInfra2Dummy?.map((val, index) => {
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
      </ContentWrapperAdditional>

      <ContentWrapper>
        {filteredPeopleDummy?.length > 0 ? (
          <div>
            <h3 className="t18-bold">People</h3>
            <p className="t14-regular">
              People Insights delve into People Movement and Policy Analysis.
            </p>
          </div>
        ) : null}
        {filteredPeopleDummy?.map((val, index) => {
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
