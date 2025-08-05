import React, { useState } from "react";
import { SDKNudge, MenuNavSDK, FeatureGuard } from "../../components";
import { Navbar } from "../../components/navbar";
import { Sidebar } from "../../components/sidebar";
import { useRouter } from "next/router";
import { useSharedState } from "../../context/SharedStateContext";

const Accessibility = () => {
  const router = useRouter();
  const { cityDetail } = useSharedState();
  const subFeatures =
    cityDetail?.section_visibility?.explore_people?.sdk_analytics_nudge
      ?.sub_features || {};
  const MenuList = [
    {
      name: "SDK Data Analytics",
      icon: "/icons/monitorActive.svg",
      slug: "main",
      isEnabled: subFeatures?.sdk_data_analytics, // Assuming this is always enabled for the SDK Nudge
    },
    // {
    //   name: "Amenities Access Simulator",
    //   icon: "/icons/monitorActive.svg",
    //   slug: "simulation",
    // },
  ];
  const filteredMenuList = MenuList.filter((item) => item.isEnabled);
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

  return (
    <>
      <Sidebar drawerOpen={drawerOpen} handleDrawerClose={handleDrawerClose} />
      <Navbar
        title="SDK Analytics & Nudge"
        handleDrawerOpen={handleDrawerOpen}
      />
      <MenuNavSDK {...menuNavProps} />
      {router.query.slug === "main" ? (
        <FeatureGuard enabled={subFeatures?.sdk_data_analytics}>
          <SDKNudge />
        </FeatureGuard>
      ) : (
        <></>
      )}
    </>
  );
};

export default Accessibility;
