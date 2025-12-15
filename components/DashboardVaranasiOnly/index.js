import React from "react";
import {
  Wrapper,
  ContentWrapper,
  CardItem,
  CardSectionWrapper,
} from "./element";
import Image from "next/image";
import { useRouter } from "next/router";
import { LoadingScreen } from "..";
import { CustomTooltip } from "../../utils/formatter";
import { useSharedState } from "../../context/SharedStateContext";
import { menuList } from "../../utils/config";

const DashboardHome = ({ token }) => {
  const [loading, setLoading] = React.useState(false);
  const { sharedValue, cityDetail } = useSharedState();
  const router = useRouter();

  // Gabungin semua menu items
  const allMenuItems = [
    ...menuList.economy.map((item) => {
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
            !cityDetail?.section_visibility?.explore_economic
              ?.drt_sites_analytics?.enabled,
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
    }),
    ...menuList.infra.map((item) => {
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
      } else if (item.id === 12) {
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
              ?.hazard_analytics?.enabled,
        };
      }
      return item;
    }),
    ...menuList.people.map((item) => {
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
          disable:
            !cityDetail?.section_visibility?.explore_people?.lab?.enabled,
        };
      } else if (item.id === 14) {
        return {
          ...item,
          disable:
            !cityDetail?.section_visibility?.explore_people?.crowd_management
              ?.enabled,
        };
      } else if (item.id === 15) {
        return {
          ...item,
          disable:
            !cityDetail?.section_visibility?.explore_people
              ?.alternate_route_planner?.enabled,
        };
      }
      return item;
    }),
  ];

  // Filter cuma yang enabled aja
  const enabledItems = allMenuItems.filter((item) => !item.disable);

  const handleClick = (link) => {
    router.push(link);
    setLoading(true);
  };

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <Wrapper>
      <h2>Explore {cityDetail?.name}</h2>
      <CardSectionWrapper>
        {enabledItems.map((val, index) => {
          return (
            <CardItem
              key={index}
              disable={false}
              onClick={() => handleClick(val.location)}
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
                  <CustomTooltip title={val.description || "oke"}>
                    <Image
                      src="/icons/info_1.svg"
                      alt="Info Icon"
                      width={24}
                      height={24}
                    />
                  </CustomTooltip>
                </div>
              </div>
              <div className="t18-bold title-card">{val.title}</div>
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
      </CardSectionWrapper>
    </Wrapper>
  );
};

export default DashboardHome;
