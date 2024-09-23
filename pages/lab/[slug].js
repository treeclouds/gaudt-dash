import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import {
  CesiumMap,
  HTClassic,
  MenuNavLab,
  NotSupportedPage,
} from "../../components";
import { Navbar } from "../../components/navbar";
import { Sidebar } from "../../components/sidebar";
import { useSharedState } from "../../context/SharedStateContext";
import { city } from "../../utils/config";

const Lab = () => {
  const router = useRouter();
  const { sharedValue } = useSharedState();
  useEffect(() => {
    if (sharedValue) {
      // Check sharedValue and redirect accordingly
      if (
        sharedValue === city.NEW_YORK ||
        sharedValue === city.CHIYODA ||
        sharedValue === city.GLOBAL
      ) {
        router.push("/lab/twincity");
      } else if (sharedValue === city.JAKARTA || sharedValue === city.GLOBAL) {
        router.push("/lab/ht_classic");
      } else {
        router.push("/lab/notsupport");
      }
    }
  }, [sharedValue, router]);
  const MenuList = [
    {
      name: "Twin City",
      icon: "/icons/multi-icon.svg",
      slug: "twincity",
    },
    {
      name: "H+T Classic",
      icon: "/icons/multi-icon.svg",
      slug: "ht_classic",
    },
  ];

  const filteredMenuList = MenuList.filter((menuItem) => {
    if (sharedValue === city.GLOBAL) {
      return true;
    }

    if (menuItem.name === "Twin City") {
      return sharedValue === city.NEW_YORK || sharedValue === city.CHIYODA;
    }
    if (menuItem.name === "H+T Classic") {
      return sharedValue === city.JAKARTA;
    }

    return true;
  });

  const [open, setOpen] = useState(false); //klo false div pas klik tombol icon glossary akan hilang
  const [section, setSection] = useState(0);
  const [sidebarState, setSidebarState] = useState(false);
  const menuNavProps = {
    MenuList: filteredMenuList,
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
      <Navbar title="Lab" handleDrawerOpen={handleDrawerOpen} />
      <MenuNavLab {...menuNavProps} />

      <div>
        {router.query.slug === "twincity" ? (
          <CesiumMap />
        ) : router.query.slug === "ht_classic" ? (
          <HTClassic />
        ) : (
          <NotSupportedPage />
        )}
      </div>
    </>
  );
};

export default Lab;
