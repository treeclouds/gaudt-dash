import React, { useState } from "react";
import {
  MenuNavFloodRisk,
  NotSupportedPage,
  FeatureGuard,
  FloodHazardAnalysis,
  FloodExposureAnalysis,
  FloodVulnerabilityAnalysis,
  FloodIntegratedRiskAnalysis,
} from "@/components";
import { Navbar } from "@/components/navbar";
import { Sidebar } from "@/components/sidebar";
import { useRouter } from "next/router";
import { useSharedState } from "@/context/SharedStateContext";

const Accessibility = () => {
  const { sharedValue, cityDetail } = useSharedState();

  const MenuList = [
    {
      name: "Hazard Analysis",
      icon: "/icons/monitorActive.svg",
      slug: "hazard-analysis",
    },
    {
      name: "Exposure Analysis",
      icon: "/icons/monitorActive.svg",
      slug: "exposure-analysis",
    },
    {
      name: "Vulnerability Analysis",
      icon: "/icons/monitorActive.svg",
      slug: "vulnerability-analysis",
    },
    {
      name: "Integrated Flood Risk",
      icon: "/icons/monitorActive.svg",
      slug: "integrated-flood-risk",
    },
  ];

  const [open, setOpen] = useState(false); //klo false div pas klik tombol icon glossary akan hilang
  const {
    exposure_analysis,
    hazard_analysis,
    integrated_flood_risk,
    vulnerability_analysis,
  } =
    cityDetail?.section_visibility?.explore_infrastructure
      ?.urban_metro_flood_risk?.sub_features || {};
  const menuNavProps = {
    MenuList,
    setOpen,
    open,
    sharedValue: sharedValue,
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

  const router = useRouter();

  const renderComponentNew = (slug) => {
    if (slug === "hazard-analysis") {
      return (
        <FeatureGuard enabled={hazard_analysis}>
          <FloodHazardAnalysis />
        </FeatureGuard>
      );
    } else if (slug === "exposure-analysis") {
      return (
        <FeatureGuard enabled={exposure_analysis}>
          <FloodExposureAnalysis />
        </FeatureGuard>
      );
    } else if (slug === "vulnerability-analysis") {
      return (
        <FeatureGuard enabled={vulnerability_analysis}>
          <FloodVulnerabilityAnalysis />
        </FeatureGuard>
      );
    } else if (slug === "integrated-flood-risk") {
      return (
        <FeatureGuard enabled={integrated_flood_risk}>
          <FloodIntegratedRiskAnalysis />
        </FeatureGuard>
      );
    } else {
      return <NotSupportedPage />;
    }
  };

  if (!router.isReady) return null;
  return (
    <>
      <Sidebar drawerOpen={drawerOpen} handleDrawerClose={handleDrawerClose} />
      <Navbar title="Flood Risk" handleDrawerOpen={handleDrawerOpen} />
      <MenuNavFloodRisk {...menuNavProps} />

      {renderComponentNew(router.query.slug)}
    </>
  );
};

export default Accessibility;
