import React, { useState, useEffect } from "react";
import {
  AccessibilityComponents,
  MenuNav,
  RoadPlanner,
} from "../../components";
import { Navbar } from "../../components/navbar";
import { Sidebar } from "../../components/sidebar";
import { useRouter } from "next/router";
import { city } from "../../utils/config";
import { useSharedState } from "../../context/SharedStateContext";

const Accessibility = () => {
  const router = useRouter();
  const { cityDetail } = useSharedState();

  const MenuListRaw = [
    {
      name: "Accessibility",
      icon: "/icons/monitorActive.svg",
      slug: "main",
    },
    {
      name: "Route Planner ",
      icon: "/icons/monitorActive.svg",
      slug: "route-planner",
    },
  ];

  const { route_planner, accessibility } =
    cityDetail?.section_visibility?.showcase?.accessibility?.sub_features || {};

  const MenuList = MenuListRaw.filter((menuItem) => {
    if (menuItem.slug === "main") {
      return accessibility === true;
    } else if (menuItem.slug === "route-planner") {
      return route_planner === true;
    }
    return true;
  });

  const [open, setOpen] = useState(false); //klo false div pas klik tombol icon glossary akan hilang
  const [section, setSection] = useState(1);
  const [sidebarState, setSidebarState] = useState(false);
  const menuNavProps = {
    MenuList,
    setOpen,
    open,
  };

  const [stateDrawer, setStateDrawer] = useState({
    mobileView: false,
    drawerOpen: false,
  });

  const drawerOpen = stateDrawer.drawerOpen;

  const handleDrawerOpen = () =>
    setStateDrawer((prevState) => ({ ...prevState, drawerOpen: !drawerOpen }));
  const handleDrawerClose = () =>
    setStateDrawer((prevState) => ({ ...prevState, drawerOpen: false }));

  return (
    <>
      <Sidebar drawerOpen={drawerOpen} handleDrawerClose={handleDrawerClose} />
      <Navbar title="Showcase" handleDrawerOpen={handleDrawerOpen} />
      <MenuNav {...menuNavProps} />
      {router.query.slug === "main" ? (
        <AccessibilityComponents />
      ) : (
        <RoadPlanner />
      )}
    </>
  );
};

export default Accessibility;
