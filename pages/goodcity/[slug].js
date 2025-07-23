import React, { useState, useEffect } from "react";
import {
  SimulationAccessibility,
  AmenityGap,
  MenuNavGoodCity,
  AmenitiesAccessComponents,
  NotSupportedPage,
  MultiModalAccess,
  AmenityDemandComponents,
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
      amenities_access_simulator,
      multimodal_access,
      amenity_demand,
      amenity_gap,
    } = cityDetail?.section_visibility?.explore_infrastructure || {};

    switch (menuItem.name) {
      case "Amenities Access":
        return amenities_access ?? true; // if undefined, default to true
      case "Amenities Gap Simulator":
        return amenities_access_simulator ?? true;
      case "Multimodal Access":
        return multimodal_access ?? true;
      case "Amenities Demand":
        return amenity_demand ?? true;
      case "Amenities Gap":
        return amenity_gap ?? true;
      default:
        return true;
    }
  });

  const [open, setOpen] = useState(false); //klo false div pas klik tombol icon glossary akan hilang
  const [section, setSection] = useState(1);
  const [sidebarState, setSidebarState] = useState(false);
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

  // useEffect(() => {
  //   if (sharedValue === city.GLOBAL) {
  //     router.push("/goodcity/amenities-access");
  //   } else if (sharedValue && cityDetail && cityDetail.section_visibility) {
  //     const { amenities_access, amenities_access_simulator } =
  //       cityDetail.section_visibility.explore_infrastructure;

  //     if (amenities_access && amenities_access_simulator) {
  //       router.push("/goodcity/amenities-access");
  //     } else if (amenities_access) {
  //       router.push("/goodcity/amenities-access");
  //     } else if (amenities_access_simulator) {
  //       router.push("/goodcity/simulation");
  //     } else {
  //       router.push("/goodcity/notsupport");
  //     }
  //   }
  // }, [sharedValue, cityDetail]);

  const renderComponent = (slug) => {
    if (slug === "amenities-access") {
      return <AmenitiesAccessComponents />;
    } else if (slug === "simulation") {
      return <SimulationAccessibility />;
    } else if (slug === "multimodal-access") {
      return <MultiModalAccess />;
    } else if (slug === "amenity-demand") {
      return <AmenityDemandComponents />;
    } else if (slug === "amenity-gap") {
      return <AmenityGap />;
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
