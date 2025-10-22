import React, { useState } from "react";
import {
  ProptechAnalyticSimulation,
  MenuNavPropTech,
  ProptechAnalytic,
  Heatmap,
  FeatureGuard,
} from "../../components";
import { Navbar } from "../../components/navbar";
import { Sidebar } from "../../components/sidebar";
import { useRouter } from "next/router";
import { useSharedState } from "../../context/SharedStateContext";

const Accessibility = () => {
  const router = useRouter();
  const { cityDetail } = useSharedState();
  const subFeatures =
    cityDetail?.section_visibility?.explore_infrastructure?.proptech_analytics
      ?.sub_features || {};
  const MenuList = [
    {
      name: "Proptech  Analytics",
      icon: "/icons/monitorActive.svg",
      slug: "main",
      isEnabled: subFeatures?.proptech_analytics,
    },
    {
      name: "Amenities Access Simulator",
      icon: "/icons/monitorActive.svg",
      slug: "simulation",
      isEnabled: subFeatures?.amenities_access_simulator,
    },
    {
      name: "Activity Density",
      icon: "/icons/monitorActive.svg",
      slug: "heatmap",
      isEnabled: subFeatures?.activity_density,
    },
  ];
  const filteredMenuList = MenuList.filter((item) => item.isEnabled);

  const [open, setOpen] = useState(false); //klo false div pas klik tombol icon glossary akan hilang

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

  return (
    <>
      <Sidebar drawerOpen={drawerOpen} handleDrawerClose={handleDrawerClose} />
      <Navbar title="Proptech Analytics" handleDrawerOpen={handleDrawerOpen} />
      <MenuNavPropTech {...menuNavProps} />
      {router.query.slug === "main" ? (
        <FeatureGuard enabled={subFeatures?.proptech_analytics}>
          <ProptechAnalytic />
        </FeatureGuard>
      ) : router.query.slug === "simulation" ? (
        <FeatureGuard enabled={subFeatures?.amenities_access_simulator}>
          <ProptechAnalyticSimulation />
        </FeatureGuard>
      ) : (
        <FeatureGuard enabled={subFeatures?.activity_density}>
          <Heatmap />
        </FeatureGuard>
      )}
    </>
  );
};

export default Accessibility;
