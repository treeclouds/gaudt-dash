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
import { is } from "date-fns/locale";

const Lab = () => {
  const router = useRouter();
  const { sharedValue, cityDetail } = useSharedState();
  useEffect(() => {
    if (!cityDetail || !cityDetail?.section_visibility) return;

    if (sharedValue === city.GLOBAL) {
      router.push("/lab/citytwin");
      return;
    }

    const cityTwin = MenuList.find((item) => item.slug === "citytwin");
    const htClassic = MenuList.find((item) => item.slug === "ht_classic");

    if (cityTwin?.isEnabled) {
      router.push("/lab/citytwin");
    } else if (htClassic?.isEnabled) {
      router.push("/lab/ht_classic");
    } else {
      router.push("/lab/notsupport");
    }
  }, [sharedValue, cityDetail]);

  const MenuList = [
    {
      name: "City Twin",
      icon: "/icons/multi-icon.svg",
      slug: "citytwin",
      isEnabled:
        cityDetail?.section_visibility?.explore_people?.lab?.sub_features
          ?.citytwin,
    },
    {
      name: "H+T Classic",
      icon: "/icons/multi-icon.svg",
      slug: "ht_classic",
      isEnabled:
        cityDetail?.section_visibility?.explore_people?.lab?.sub_features
          ?.h_t_classic,
    },
  ];
  const filteredMenuList = MenuList.filter((item) => item.isEnabled);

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
