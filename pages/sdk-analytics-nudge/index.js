import React, { useState, useEffect } from "react";
import {
  ProptechAnalyticSimulation,
  GoodCityComponent,
  AmenitiesAccessComponents,
  MenuNavPropTech,
} from "../../components";
import { Navbar } from "../../components/navbar";
import { Sidebar } from "../../components/sidebar";
import { useRouter } from "next/router";

const Accessibility = () => {
  const router = useRouter();

  const MenuList = [
    {
      name: "Prospect Analytics",
      icon: "/icons/monitorActive.svg",
      slug: "main",
    },
    {
      name: "Amenities Access Simulator",
      icon: "/icons/monitorActive.svg",
      slug: "amenities-access-simulation",
    },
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
      <Navbar
        title="SDK Analytic & Nudges"
        handleDrawerOpen={handleDrawerOpen}
      />
      <MenuNavPropTech {...menuNavProps} />

      {router.query.slug === "main" ? (
        <AmenitiesAccessComponents />
      ) : router.query.slug === "amenities-access-simulation" ? (
        <ProptechAnalyticSimulation />
      ) : (
        <GoodCityComponent />
      )}
    </>
  );
};

export default Accessibility;
