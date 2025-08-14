import React, { useState, useEffect } from "react";
import {
  AccessibilityComponents,
  FeatureGuard,
  HazardAnalysisComponent,
  MenuNav,
  RoadPlanner,
} from "../../components";
import { Navbar } from "../../components/navbar";
import { Sidebar } from "../../components/sidebar";
import { useSharedState } from "../../context/SharedStateContext";

const HazardAnalysis = () => {
  const { cityDetail } = useSharedState();

  const initialMenu = [
    {
      name: "Hazard Analysis",
      icon: "/icons/monitorActive.svg",
      slug: "hazardanalysis",
    },
  ];

  const { route_planner, accessibility } =
    cityDetail?.section_visibility?.showcase?.accessibility?.sub_features || {};

  const [open, setOpen] = useState(false); //klo false div pas klik tombol icon glossary akan hilang

  const menuNavProps = {
    MenuList: initialMenu,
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
      <Navbar title="Hazard Analysis" handleDrawerOpen={handleDrawerOpen} />

      <HazardAnalysisComponent />
    </>
  );
};

export default HazardAnalysis;
