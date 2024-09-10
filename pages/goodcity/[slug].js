import React, { useState, useEffect } from "react";
import {
  SimulationAccessibility,
  GoodCityComponent,
  MenuNavGoodCity,
  AmenitiesAccessComponents,
} from "../../components";
import { Navbar } from "../../components/navbar";
import { Sidebar } from "../../components/sidebar";
import { useRouter } from "next/router";

const Accessibility = () => {
  const router = useRouter();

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
    // {
    //   name: "Good City ",
    //   icon: "/icons/monitorActive.svg",
    //   slug: "default",
    // },
  ];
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
      <Navbar title="Access to Amenities" handleDrawerOpen={handleDrawerOpen} />
      <MenuNavGoodCity {...menuNavProps} />
      {router.query.slug === "amenities-access" ? (
        <AmenitiesAccessComponents />
      ) : router.query.slug === "simulation" ? (
        <SimulationAccessibility />
      ) : (
        <GoodCityComponent />
      )}
    </>
  );
};

export default Accessibility;
