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
  const { sharedValue, cityDetail } = useSharedState();
  useEffect(() => {
    if (sharedValue === city.GLOBAL) {
      router.push("/lab/citytwin");
    } else if (sharedValue && cityDetail && cityDetail?.section_visibility) {
      const { city_twin, h_t_classic } =
        cityDetail?.section_visibility?.explore_people || {};

      if (city_twin && h_t_classic) {
        router.push("/lab/citytwin");
      } else if (city_twin) {
        router.push("/lab/citytwin");
      } else if (h_t_classic) {
        router.push("/lab/ht_classic");
      } else {
        router.push("/lab/notsupport");
      }
    }
  }, [sharedValue, cityDetail]);

  const MenuList = [
    {
      name: "City Twin",
      icon: "/icons/multi-icon.svg",
      slug: "citytwin",
    },
    {
      name: "H+T Classic",
      icon: "/icons/multi-icon.svg",
      slug: "ht_classic",
    },
  ];
  const filteredMenuList = MenuList.filter((menuItem) => {
    if (sharedValue === city.GLOBAL) return true;

    const { city_twin, h_t_classic } =
      cityDetail?.section_visibility?.explore_people || {};

    switch (menuItem.name) {
      case "City Twin":
        return city_twin;
      case "H+T Classic":
        return h_t_classic;
      default:
        return true;
    }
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
        {router.query.slug === "citytwin" ? (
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
