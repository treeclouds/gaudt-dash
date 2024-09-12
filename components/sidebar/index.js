import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Drawer } from '@mui/material';
import styles from "./sidebar.module.css";
import { useRouter } from "next/router"
import { itemsToDisplay, menuList } from "../../utils/config";
import { useSharedState } from "../../context/SharedStateContext";

export const Sidebar = ({ drawerOpen, handleDrawerClose }) => {
  const drawerWidth = 320;
  const router = useRouter();
  const handleLink = (e, url) => {
    e.preventDefault();
    router.push(url);
    handleDrawerClose();
  };

  const { sharedValue } = useSharedState();

  const filteredInfraDummy = itemsToDisplay(menuList.infra, sharedValue);
  const filteredEconomyDummy = itemsToDisplay(menuList.economy, sharedValue);
  const filteredPeopleDummy = itemsToDisplay(menuList.people, sharedValue);
  const filteredShowCaseDummy = itemsToDisplay(menuList.showcase, sharedValue);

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
                  <div key={index}>
                    <img src={val.logo} alt={val.name} />
                    <img src={val.logo} alt={val.name} />
                    <span onClick={(e) => handleLink(e, val.location)}>
                      {val.title}
                    </span>
                  </div>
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
                  <div key={index}>
                    <img src={val.logo} alt={val.name} />
                    <img src={val.logo} alt={val.name} />
                    <span onClick={(e) => handleLink(e, val.location)}>
                      {val.title}
                    </span>
                  </div>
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
                  <div key={index}>
                    <img src={val.logo} alt={val.name} />
                    <img src={val.logo} alt={val.name} />
                    <span onClick={(e) => handleLink(e, val.location)}>
                      {val.title}
                    </span>
                  </div>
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
                  <div key={index}>
                    <img src={val.logo} alt={val.name} />
                    <img src={val.logo} alt={val.name} />
                    <span onClick={(e) => handleLink(e, val.location)}>
                      {val.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}
      </Drawer>
    </div>
  );
};
