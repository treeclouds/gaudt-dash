import React, { useState, useEffect } from "react";
import {
  AccessibilityComponents,
  GoodCityComponent,
  MenuNav,
  MenuNavGoodCity,
  RoadPlanner,
} from "../../components";
import { Navbar } from "../../components/navbar";
import { Sidebar } from "../../components/sidebar";
import { useRouter } from "next/router";

const Accessibility = () => {
  const router = useRouter();

  const MenuList = [
    {
      name: "New Version Good City",
      icon: "/icons/monitorActive.svg",
      slug: "goodcity",
    },
    { name: "Good City", icon: "/icons/monitorActive.svg", slug: "goodcity" },
  ];
  const [open, setOpen] = useState(false); //klo false div pas klik tombol icon glossary akan hilang
  const [section, setSection] = useState(0);
  const [sidebarState, setSidebarState] = useState(false);
  const menuNavProps = {
    MenuList,
    setOpen,
    section,
    setSection,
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

      {section === 0 ? <div></div> : <GoodCityComponent />}
    </>
  );
};

export default Accessibility;
