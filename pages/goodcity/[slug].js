import React, { useState, useEffect } from "react";
import {
  SimulationAccessibility,
  AmenityGap,
  MenuNavGoodCity,
  AmenitiesAccessComponents,
  NotSupportedPage,
  MultiModalAccess,
  AmenityDemandComponents,
  FeatureGuard,
  SimulationAccessibilityVaranasi,
} from "../../components";
import { Navbar } from "../../components/navbar";
import { Sidebar } from "../../components/sidebar";
import { useRouter } from "next/router";
import { useSharedState } from "../../context/SharedStateContext";
import { city } from "../../utils/config";

const Accessibility = () => {
  const { sharedValue, cityDetail } = useSharedState();

  const MenuList = [
    {
      name: "Multimodal Access",
      icon: "/icons/monitorActive.svg",
      slug: "multimodal-access",
    },
    {
      name: "Amenities Access",
      icon: "/icons/monitorActive.svg",
      slug: "amenities-access",
    },

    {
      name: "Amenities Demand",
      icon: "/icons/monitorActive.svg",
      slug: "amenity-demand",
    },
    {
      name: "Amenities Gap",
      icon: "/icons/monitorActive.svg",
      slug: "amenity-gap",
    },
    {
      name: "Amenities Gap Simulator",
      icon: "/icons/monitorActive.svg",
      slug: "simulation",
    },
  ];

  const filteredMenuList = MenuList.filter((menuItem) => {
    if (sharedValue === city.GLOBAL) return true;

    const {
      amenities_access,
      amenities_gap_simulator,
      multimodal_access,
      amenities_demand,
      amenities_gap,
    } =
      cityDetail?.section_visibility?.explore_infrastructure
        ?.access_to_amenities?.sub_features || {};

    switch (menuItem.name) {
      case "Amenities Access":
        return amenities_access;
      case "Amenities Gap Simulator":
        return amenities_gap_simulator;
      case "Multimodal Access":
        return multimodal_access;
      case "Amenities Demand":
        return amenities_demand;
      case "Amenities Gap":
        return amenities_gap;
      default:
        return true;
    }
  });

  const [open, setOpen] = useState(false); //klo false div pas klik tombol icon glossary akan hilang

  const menuNavProps = {
    MenuList: filteredMenuList,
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

  const renderComponent = (slug) => {
    const {
      amenities_access,
      amenities_gap_simulator,
      multimodal_access,
      amenities_demand,
      amenities_gap,
    } =
      cityDetail?.section_visibility?.explore_infrastructure
        ?.access_to_amenities?.sub_features || {};

    if (slug === "amenities-access") {
      return (
        <FeatureGuard enabled={amenities_access}>
          <AmenitiesAccessComponents />
        </FeatureGuard>
      );
    } else if (slug === "simulation") {
      return (
        <FeatureGuard enabled={amenities_gap_simulator}>
          {sharedValue === "ind-varanasi" ? (
            <iframe
              src="https://lookerstudio.google.com/embed/reporting/c3ac82ce-ef13-4928-9f50-5f1f9e9d658d"
              style={{
                width: "100%",
                height: "calc(100vh - 120px)",
                border: "none",
              }}
              allowFullScreen
              sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
            />
          ) : (
            <SimulationAccessibility />
          )}

          {/* <SimulationAccessibilityVaranasi /> */}
        </FeatureGuard>
      );
    } else if (slug === "multimodal-access") {
      return (
        <FeatureGuard enabled={multimodal_access}>
          <MultiModalAccess />
        </FeatureGuard>
      );
    } else if (slug === "amenity-demand") {
      return (
        <FeatureGuard enabled={amenities_demand}>
          <AmenityDemandComponents />
        </FeatureGuard>
      );
    } else if (slug === "amenity-gap") {
      return (
        <FeatureGuard enabled={amenities_gap}>
          <AmenityGap />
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
      <Navbar title="Access to Amenities" handleDrawerOpen={handleDrawerOpen} />
      <MenuNavGoodCity {...menuNavProps} />

      {renderComponent(router.query.slug)}
    </>
  );
};

export default Accessibility;
