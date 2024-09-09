import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Drawer } from '@mui/material';
import styles from "./sidebar.module.css";
import { useRouter } from "next/router"

export const Sidebar = ({ drawerOpen, handleDrawerClose }) => {
  const drawerWidth = 320;
  const router = useRouter()
  const handleLink = (e, url) => {
    e.preventDefault();
    router.push(url);
    handleDrawerClose()
  };
  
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
        <div className={styles.sidebarItemWrapper}>
          <h2>SHOWCASE</h2>
          <div className={styles.sidebarLinkWrapper}>
            <div>
              <img
                src={"/icons/road-planner-icon.svg"}
                alt="route-planner-icon"
              />
              <img
                src={"/icons/road-planner-black-icon.svg"}
                alt="route-planner-icon"
              />
              <span
                onClick={(e) => handleLink(e, "/accessibility/route-planner")}
              >
                Route Planner
              </span>
            </div>
            <div>
              <img
                src={"/icons/accessibility-icon.svg"}
                alt="accessibility-icon"
              />
              <img
                src={"/icons/accessibility-black-icon.svg"}
                alt="accessibility-icon"
              />
              <span onClick={(e) => handleLink(e, "/accessibility/main")}>
                Accessibility
              </span>
            </div>
          </div>
        </div>
        <div className={styles.sidebarItemWrapper}>
          <h2>ECONOMY</h2>
          <div className={styles.sidebarLinkWrapper}>
            <div>
              <img src={"/icons/tcnf-icon.svg"} alt="tcnf-icon" />
              <img src={"/icons/tcnf-black-icon.svg"} alt="tcnf-icon" />
              <span onClick={(e) => handleLink(e, "/tcnf?user=A")}>
                Traffic Congestion & Forecasting
              </span>
            </div>
            <div>
              <img
                src={"/icons/affordability-icon.svg"}
                alt="affordability-icon"
              />
              <img
                src={"/icons/affordability-black-icon.svg"}
                alt="affordability-icon"
              />
              <span onClick={(e) => handleLink(e, "/affordability")}>
                Affordability
              </span>
            </div>
            <div>
              <img
                src={"/icons/accessibility-icon.svg"}
                alt="accessibility-icon"
              />
              <img
                src={"/icons/accessibility-black-icon.svg"}
                alt="accessibility-icon"
              />
              <span onClick={(e) => handleLink(e, "/drt-analytics/main")}>
                DRT Sites Analytics
              </span>
            </div>
          </div>
        </div>
        <div className={styles.sidebarItemWrapper}>
          <h2>INFRASTUCTURE</h2>
          <div className={styles.sidebarLinkWrapper}>
            <div>
              <img
                src={"/icons/environmental-icon.svg"}
                alt="environmental-icon"
              />
              <img
                src={"/icons/environmental-black-icon.svg"}
                alt="environmental-icon"
              />
              <span onClick={(e) => handleLink(e, "/environment")}>
                Environmental Impact
              </span>
            </div>
            <div>
              <img
                src={"/icons/people-movement-icon.svg"}
                alt="people-movement-icon"
              />
              <img
                src={"/icons/people-movement-black-icon.svg"}
                alt="people-movement-icon"
              />
              <span
                onClick={(e) => handleLink(e, "/goodcity/amenities-access")}
              >
                Good City Score
              </span>
            </div>
            <div>
              <img
                src={"/icons/environmental-icon.svg"}
                alt="environmental-icon"
              />
              <img
                src={"/icons/environmental-black-icon.svg"}
                alt="environmental-icon"
              />
              <span onClick={(e) => handleLink(e, "/proptech-analytics/main")}>
                Proptech Analytics
              </span>
            </div>
          </div>
        </div>
        <div className={styles.sidebarItemWrapper}>
          <h2>PEOPLE</h2>
          <div className={styles.sidebarLinkWrapper}>
            <div>
              <img
                src={"/icons/people-movement-icon.svg"}
                alt="people-movement-icon"
              />
              <img
                src={"/icons/people-movement-black-icon.svg"}
                alt="people-movement-icon"
              />
              <span onClick={(e) => handleLink(e, "/peoplemovement")}>
                People Movement
              </span>
            </div>
            <div>
              <img
                src={"/icons/road-planner-icon.svg"}
                alt="route-planner-icon"
              />
              <img
                src={"/icons/road-planner-black-icon.svg"}
                alt="route-planner-icon"
              />
              <span onClick={(e) => handleLink(e, "/sdk-analytics-nudge/main")}>
                SDK Analytics & Nudge
              </span>
            </div>
          </div>
        </div>
      </Drawer>
    </div>
  );
}
