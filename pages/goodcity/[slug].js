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
  const { sharedValue } = useSharedState();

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
    if (sharedValue === city.GLOBAL) {
      return true; // Keep all items if the city is GLOBAL
    }
    // Show "Amenities Access" only if the sharedValue is "New York"
    if (menuItem.name === "Amenities Access") {
      return sharedValue === city.NEW_YORK;
    }

    // Show "Amenities Access Simulator" only if sharedValue is "London" or "New York"
    if (menuItem.name === "Amenities Access Simulator") {
      return (
        sharedValue === city.LONDON ||
        sharedValue === city.NEW_YORK ||
        sharedValue === city.JAKARTA ||
        sharedValue === city.KUALA_LUMPUR
      );
    }

    return true; // Keep other menu items regardless of city/country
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
    if (sharedValue) {
      // Check sharedValue and redirect accordingly
      if (sharedValue === city.NEW_YORK || sharedValue === city.GLOBAL) {
        router.push("/goodcity/amenities-access");
      } else if (
        sharedValue === city.LONDON ||
        sharedValue === city.NEW_YORK ||
        sharedValue === city.JAKARTA ||
        sharedValue === city.KUALA_LUMPUR
      ) {
        router.push("/goodcity/simulation");
      } else {
        router.push("/goodcity/notsupport");
      }
    }
  }, [sharedValue]);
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
