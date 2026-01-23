import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Drawer } from "@mui/material";
import styles from "./sidebar.module.css";
import { useRouter } from "next/router";
import { itemsToDisplay, menuList } from "../../utils/config";
import Cookies from "universal-cookie";

import { useSharedState } from "../../context/SharedStateContext";
import styled from "styled-components";
const Container = styled.div`
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  opacity: ${(props) =>
    props.disabled ? "0.5" : "1"}; // Optional for visual indication
  pointer-events: ${(props) =>
    props.disabled ? "none" : "auto"}; // Optional to disable all interactions
`;

export const Sidebar = ({ drawerOpen, handleDrawerClose }) => {
  // ✅ State untuk semua data dari cookies
  const [mounted, setMounted] = useState(false);
  const [storedDisplay, setStoredDisplay] = useState(null);
  const [roleUser, setRoleUser] = useState(null);
  const [userLogin, setUserLogin] = useState(null);
  const [names, setNames] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("");

  // ✅ Load cookies hanya di client side
  useEffect(() => {
    setMounted(true);
    const cookies = new Cookies();
    setStoredDisplay(cookies.get("getUserCountry"));
    setRoleUser(cookies.get("role"));
    setUserLogin(cookies.get("getUserInfo"));

    // Set selected country setelah cookies loaded
    const stored = cookies.get("getUserCountry");
    if (stored?.city) {
      setSelectedCountry(stored.city);
    }
  }, []);
  const drawerWidth = 320;
  const isSuperAdmin = roleUser === "superadmin";
  const router = useRouter();
  const handleLink = (e, url) => {
    e.preventDefault();
    router.push(url);
    handleDrawerClose();
  };

  const { cityDetail } = useSharedState();

  const filteredShowCaseDummy = menuList.showcase.map((item) => {
    if (item.id === 10) {
      return {
        ...item,
        disable:
          !cityDetail?.section_visibility?.showcase?.accessibility.enabled,
      };
    } else if (item.id === 11) {
      return {
        ...item,
        disable:
          !cityDetail?.section_visibility?.showcase?.route_planner.enabled,
      };
    }
    return item;
  });
  const filteredEconomyDummy = menuList.economy.map((item) => {
    if (item.id === 2) {
      return {
        ...item,
        disable:
          !cityDetail?.section_visibility?.explore_economic?.affordability
            .enabled,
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
            ?.environment_impact?.enabled,
      };
    } else if (item.id === 5) {
      return {
        ...item,
        disable:
          !cityDetail?.section_visibility?.explore_infrastructure
            ?.access_to_amenities?.enabled,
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

  return (
    <div className={styles.sidebarWrapper}>
      <Drawer
        className={styles.sidebarBox}
        anchor="left"
        open={drawerOpen}
        onClose={handleDrawerClose}
        sx={{
          display: { xs: "none", sm: "block" },
          "& .MuiDrawer-paper": {
            rowGap: "2.75rem",
            boxSizing: "border-box",
            width: drawerWidth,
            padding: "1rem 1.25rem",
            scrollbarWidth: "none",
          },
          "& .MuiDrawer-paper::-webkit-scrollbar": { display: "none" },
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0 1.25rem",
          }}
        >
          <img src={"/icons/gaudt-black.svg"} />
        </div>

        {filteredShowCaseDummy?.length > 0 ? (
          <div className={styles.sidebarItemWrapper}>
            <h2>SHOWCASE</h2>
            <div className={styles.sidebarLinkWrapper}>
              {filteredShowCaseDummy?.map((val, index) => {
                return (
                  <Container
                    disabled={val.disable || !isSuperAdmin}
                    key={index}
                  >
                    <img
                      src={val.disable ? val.logoDisable : val.logo}
                      alt={val.name}
                    />
                    <img
                      src={val.disable ? val.logoDisable : val.logo}
                      alt={val.name}
                    />
                    <span
                      onClick={(e) =>
                        val.disable ? null : handleLink(e, val.location)
                      }
                    >
                      {val.title}
                    </span>
                  </Container>
                );
              })}
            </div>
          </div>
        ) : null}

        {filteredEconomyDummy?.length > 0 ? (
          <div className={styles.sidebarItemWrapper}>
            <h2>ECONOMY</h2>
            <div className={styles.sidebarLinkWrapper}>
              {filteredEconomyDummy?.map((val, index) => {
                return (
                  <Container disabled={val.disable} key={index}>
                    <img
                      src={val.disable ? val.logoDisable : val.logo}
                      alt={val.name}
                    />
                    <img
                      src={val.disable ? val.logoDisable : val.logo}
                      alt={val.name}
                    />
                    <span
                      onClick={(e) =>
                        val.disable ? null : handleLink(e, val.location)
                      }
                    >
                      {val.title}
                    </span>
                  </Container>
                );
              })}
            </div>
          </div>
        ) : null}

        {filteredInfraDummy?.length > 0 ? (
          <div className={styles.sidebarItemWrapper}>
            <h2>INFRASTUCTURE</h2>
            <div className={styles.sidebarLinkWrapper}>
              {filteredInfraDummy?.map((val, index) => {
                return (
                  <Container disabled={val.disable} key={index}>
                    <img
                      src={val.disable ? val.logoDisable : val.logo}
                      alt={val.name}
                    />
                    <img
                      src={val.disable ? val.logoDisable : val.logo}
                      alt={val.name}
                    />
                    <span
                      onClick={(e) =>
                        val.disable ? null : handleLink(e, val.location)
                      }
                    >
                      {val.title}
                    </span>
                  </Container>
                );
              })}
            </div>
          </div>
        ) : null}

        {filteredPeopleDummy?.length > 0 ? (
          <div className={styles.sidebarItemWrapper}>
            <h2>PEOPLE</h2>
            <div className={styles.sidebarLinkWrapper}>
              {filteredPeopleDummy?.map((val, index) => {
                return (
                  <Container disabled={val.disable} key={index}>
                    <img
                      src={val.disable ? val.logoDisable : val.logo}
                      alt={val.name}
                    />
                    <img
                      src={val.disable ? val.logoDisable : val.logo}
                      alt={val.name}
                    />
                    <span
                      onClick={(e) =>
                        val.disable ? null : handleLink(e, val.location)
                      }
                    >
                      {val.title}
                    </span>
                  </Container>
                );
              })}
            </div>
          </div>
        ) : null}
      </Drawer>
    </div>
  );
};
