import React, { useState, useEffect } from "react";
import {
  FeatureGuard,
  CityDataComponent,
  MenuNavCrowd,
  NotSupportedPage,
  AmenitiesLossSimulator,
  Reachability,
  RoadDiversionComponent,
} from "../../components";
import { Navbar } from "../../components/navbar";
import { Sidebar } from "../../components/sidebar";
import { useRouter } from "next/router";
import { useSharedState } from "../../context/SharedStateContext";
import { WrapperIframe } from "../../components/DRTSitesAnalytics/element";

const Accessibility = () => {
  const router = useRouter();
  const { cityDetail } = useSharedState();
  const subFeatures =
    cityDetail?.section_visibility?.explore_infrastructure?.hazard_analytics
      ?.sub_features || {};

  const MenuList = [
    {
      name: "Crowd Management",
      icon: "/icons/monitorActive.svg",
      slug: "main",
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
          <RoadDiversionComponent />
        </FeatureGuard>
      );
    } else {
      return <NotSupportedPage />;
    }
  };
  return (
    <>
      <Sidebar drawerOpen={drawerOpen} handleDrawerClose={handleDrawerClose} />
      <Navbar title="Crowd Management" handleDrawerOpen={handleDrawerOpen} />
      <MenuNavCrowd {...menuNavProps} />

      <WrapperIframe style={{ top: "120px" }}>
        <iframe
          src="https://lookerstudio.google.com/embed/reporting/498a3503-aca0-4caf-8699-1591622cd8ba/page/ERAaF"
          allowFullScreen
          sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        ></iframe>
      </WrapperIframe>
    </>
  );
};

export default Accessibility;
