import React, { useState } from "react";
import {
  ProptechAnalyticSimulation,
  MenuNavPropTech,
  ProptechAnalytic,
  Heatmap,
} from "../../components";
import { Navbar } from "../../components/navbar";
import { Sidebar } from "../../components/sidebar";
import { useRouter } from "next/router";

const Accessibility = () => {
  const router = useRouter();

  const MenuList = [
    {
      name: "Proptech  Analytics",
      icon: "/icons/monitorActive.svg",
      slug: "main",
    },
    {
      name: "Amenities Access Simulator",
      icon: "/icons/monitorActive.svg",
      slug: "simulation",
    },
    {
      name: "Activity Density",
      icon: "/icons/monitorActive.svg",
      slug: "heatmap",
    },
  ];
  const [open, setOpen] = useState(false); //klo false div pas klik tombol icon glossary akan hilang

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
      <Navbar title="Proptech Analytics" handleDrawerOpen={handleDrawerOpen} />
      <MenuNavPropTech {...menuNavProps} />
      {router.query.slug === "main" ? (
        <ProptechAnalytic />
      ) : router.query.slug === "simulation" ? (
        <ProptechAnalyticSimulation />
      ) : (
        <Heatmap />
      )}
    </>
  );
};

export default Accessibility;
