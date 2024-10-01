import React, { useState, useEffect } from "react";
import {
  SimulationAccessibility,
  GoodCityComponent,
  MenuNavGoodCity,
  AmenitiesAccessComponents,
  NotSupportedPage,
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
      name: "Amenities Access",
      icon: "/icons/monitorActive.svg",
      slug: "amenities-access",
    },
    {
      name: "Amenities Access Simulator",
      icon: "/icons/monitorActive.svg",
      slug: "simulation",
    },
  ];

  const filteredMenuList = MenuList.filter((menuItem) => {
    if (sharedValue === city.GLOBAL) return true;

    const { amenities_access, amenities_access_simulator } =
      cityDetail?.section_visibility?.explore_infrastructure || {};

    switch (menuItem.name) {
      case "Amenities Access":
        return amenities_access;
      case "Amenities Access Simulator":
        return amenities_access_simulator;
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

  useEffect(() => {
    if (sharedValue === city.GLOBAL) {
      router.push("/goodcity/amenities-access");
    } else if (sharedValue && cityDetail && cityDetail.section_visibility) {
      const { amenities_access, amenities_access_simulator } =
        cityDetail.section_visibility.explore_infrastructure;

      if (amenities_access && amenities_access_simulator) {
        router.push("/goodcity/amenities-access");
      } else if (amenities_access) {
        router.push("/goodcity/amenities-access");
      } else if (amenities_access_simulator) {
        router.push("/goodcity/simulation");
      } else {
        router.push("/goodcity/notsupport");
      }
    }
  }, [sharedValue, cityDetail]);
  return (
    <>
      <Sidebar drawerOpen={drawerOpen} handleDrawerClose={handleDrawerClose} />
      <Navbar title="Access to Amenities" handleDrawerOpen={handleDrawerOpen} />
      <MenuNavGoodCity {...menuNavProps} />
      {router.query.slug === "amenities-access" ? (
        <AmenitiesAccessComponents />
      ) : router.query.slug === "simulation" ? (
        <SimulationAccessibility />
      ) : (
        <NotSupportedPage />
      )}
    </>
  );
};

export default Accessibility;
