import React, { useState, useEffect } from "react";
import {
  FeatureGuard,
  CityDataComponent,
  MenuNavAlternateRoutePlanner,
  NotSupportedPage,
  AmenitiesLossSimulator,
  Reachability,
  RoadDiversionComponent,
  AlternateRoutePlanner,
  RouteDiversionAnalyzer,
} from "../../components";
import { Navbar } from "../../components/navbar";
import { Sidebar } from "../../components/sidebar";
import { useRouter } from "next/router";
import { useSharedState } from "../../context/SharedStateContext";

const Accessibility = () => {
  const router = useRouter();
  const { cityDetail } = useSharedState();
  const subFeatures =
    cityDetail?.section_visibility?.explore_infrastructure?.hazard_analytics
      ?.sub_features || {};

  const MenuList = [
    {
      name: "Route Planner",
      icon: "/icons/monitorActive.svg",
      slug: "route-planner",
      isEnabled: true,
    },
    {
      name: "Route Diversion Analyzer",
      icon: "/icons/distance.svg",
      slug: "route-diversion-analyzer",
      isEnabled: true,
    },
  ];

  const filteredMenuList = MenuList.filter((item) => item.isEnabled);
  const [open, setOpen] = useState(false); //klo false div pas klik tombol icon glossary akan hilang
  const [section, setSection] = useState(1);
  const [sidebarState, setSidebarState] = useState(false);
  const menuNavProps = {
    MenuList: filteredMenuList,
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
  const renderComponent = (slug) => {
    const { route_planner, route_diversion_analyzer } =
      cityDetail?.section_visibility?.explore_people?.alternate_route_planner
        ?.sub_features || {};

    console.log("cityDetail", cityDetail);
    if (slug === "route-planner") {
      return (
        <FeatureGuard enabled={route_planner}>
          <AlternateRoutePlanner />
        </FeatureGuard>
      );
    } else if (slug === "route-diversion-analyzer") {
      return (
        <FeatureGuard enabled={route_diversion_analyzer}>
          <RouteDiversionAnalyzer />
        </FeatureGuard>
      );
    } else {
      return <NotSupportedPage />;
    }
  };
  return (
    <>
      <Sidebar drawerOpen={drawerOpen} handleDrawerClose={handleDrawerClose} />
      <Navbar
        title="Alternate Route Planner"
        handleDrawerOpen={handleDrawerOpen}
      />
      <MenuNavAlternateRoutePlanner {...menuNavProps} />
      {renderComponent(router.query.slug)}
    </>
  );
};

export default Accessibility;
