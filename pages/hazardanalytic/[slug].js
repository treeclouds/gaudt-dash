import React, { useState, useEffect } from "react";
import {
  FeatureGuard,
  CityDataComponent,
  MenuNavHazard,
  NotSupportedPage,
  AmenitiesLossSimulator,
  Reachability,
  RoadDiversionComponent,
  RouteDiversionAnalyzer,
} from "../../components";
import { Navbar } from "../../components/navbar";
import { Sidebar } from "../../components/sidebar";
import { useRouter } from "next/router";
import { useSharedState } from "../../context/SharedStateContext";
import { sl } from "date-fns/locale";

const Accessibility = () => {
  const router = useRouter();
  const { cityDetail } = useSharedState();
  const subFeatures =
    cityDetail?.section_visibility?.explore_infrastructure?.hazard_analytics
      ?.sub_features || {};

  const MenuList = [
    {
      name: "Reachability Analyzer",
      icon: "/icons/monitorActive.svg",
      slug: "reachability",
      isEnabled: subFeatures?.reachabilityanalyzer,
    },
    {
      name: "Route Diversion Analyzer",
      icon: "/icons/monitorActive.svg",
      slug: "routediversion",
      isEnabled: subFeatures?.routediversion,
    },
    {
      name: "Amenities Loss Analyzer",
      icon: "/icons/monitorActive.svg",
      slug: "amenitiesloss",
      isEnabled: subFeatures?.amenitieslossanalyzer,
    },
    {
      name: "NK x CityData",
      icon: "/icons/monitorActive.svg",
      slug: "citydata",
      isEnabled: subFeatures?.nkxcitydata,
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
    const {
      nkxcitydata,
      amenitieslossanalyzer,
      reachabilityanalyzer,
      routediversion,
    } =
      cityDetail?.section_visibility?.explore_infrastructure?.hazard_analytics
        ?.sub_features || {};
    if (slug === "citydata") {
      return (
        <FeatureGuard enabled={nkxcitydata}>
          <CityDataComponent />
        </FeatureGuard>
      );
    } else if (slug === "amenitiesloss") {
      return (
        <FeatureGuard enabled={amenitieslossanalyzer}>
          <AmenitiesLossSimulator />
        </FeatureGuard>
      );
    } else if (slug === "reachability") {
      return (
        <FeatureGuard enabled={reachabilityanalyzer}>
          <Reachability />
        </FeatureGuard>
      );
    } else if (slug === "routediversion") {
      return (
        <FeatureGuard enabled={routediversion}>
          {/* <RoadDiversionComponent /> */}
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
      <Navbar title="Hazard Analytics" handleDrawerOpen={handleDrawerOpen} />
      <MenuNavHazard {...menuNavProps} />

      {renderComponent(router.query.slug)}
    </>
  );
};

export default Accessibility;
