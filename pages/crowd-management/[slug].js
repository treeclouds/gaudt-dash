import React, { useState, useEffect } from "react";
import {
  FeatureGuard,
  MenuNavCrowd,
  NotSupportedPage,
  CrowdFlowRate,
  CrowdVelocity,
  CrowdDensity,
  CrowdPressure,
  UnderConstruction,
  CrowdShockwave,
  CrowdThroughputEfficiency,
} from "../../components";
import { Navbar } from "../../components/navbar";
import { Sidebar } from "../../components/sidebar";
import { useRouter } from "next/router";
import { useSharedState } from "../../context/SharedStateContext";
import { getUserFilterParameter } from "../../api/saga";

const Accessibility = () => {
  const router = useRouter();
  const { cityDetail } = useSharedState();
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    async function fetchData() {
      let parameter = "";
      if (router.query.slug === "main") {
        parameter = "crowd_flow_rate";
      } else if (router.query.slug === "crowd-velocity") {
        parameter = "crowd_velocity";
      } else if (router.query.slug === "crowd-density-analysis") {
        parameter = "crowd_density";
      } else if (router.query.slug === "crowd-pressure-analysis") {
        parameter = "crowd_pressure";
      } else if (router.query.slug === "crowd-shockwave-detection") {
        parameter = "crowd_shockwave";
      } else if (router.query.slug === "throughput-efficiency") {
        parameter = "crowd_throughput_efficiency";
      }

      const result = await getUserFilterParameter(parameter);

      // Cek juga result.data untuk lihat response-nya
      if (result.data) {
        setUserId(result.data.user_id);
      }
    }

    fetchData();
  }, [router.query.slug]);

  const MenuList = [
    {
      name: "Crowd Flow Rate",
      icon: "/icons/people-movement-icon.svg",
      slug: "main",
      isEnabled: true,
    },
    {
      name: "Crowd Velocity",
      icon: "/icons/afford-icon.svg",
      slug: "crowd-velocity",
      isEnabled: true,
    },
    {
      name: "Crowd Density Analysis",
      icon: "/icons/policy-icon.svg",
      slug: "crowd-density-analysis",
      isEnabled: true,
    },
    {
      name: "Crowd Pressure Analysis",
      icon: "/icons/chartMedian.svg",
      slug: "crowd-pressure-analysis",
      isEnabled: true,
    },
    {
      name: "Crowd Shockwave Detection",
      icon: "/icons/forecastingActive.svg",
      slug: "crowd-shockwave-detection",
      isEnabled: true,
    },
    {
      name: "Throughput Efficiency",
      icon: "/icons/housingPrice.svg",
      slug: "throughput-efficiency",
      isEnabled: true,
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

  const renderComponent = (slug) => {
    const { crowd_management } =
      cityDetail?.section_visibility?.explore_people?.crowd_management
        ?.sub_features || {};

    if (slug === "main") {
      return (
        <FeatureGuard enabled={crowd_management}>
          <CrowdFlowRate userId={userId} />
        </FeatureGuard>
      );
    } else if (slug === "crowd-velocity") {
      return (
        <FeatureGuard enabled={crowd_management}>
          <CrowdVelocity userId={userId} />
        </FeatureGuard>
      );
    } else if (slug === "crowd-density-analysis") {
      return (
        <FeatureGuard enabled={crowd_management}>
          <CrowdDensity userId={userId} />
        </FeatureGuard>
      );
    } else if (slug === "crowd-pressure-analysis") {
      return (
        <FeatureGuard enabled={crowd_management}>
          <CrowdPressure userId={userId} />
        </FeatureGuard>
      );
    } else if (slug === "crowd-shockwave-detection") {
      return (
        <FeatureGuard enabled={crowd_management}>
          <CrowdShockwave userId={userId} />
        </FeatureGuard>
      );
    } else if (slug === "throughput-efficiency") {
      return (
        <FeatureGuard enabled={crowd_management}>
          <CrowdThroughputEfficiency userId={userId} />
        </FeatureGuard>
      );
    } else {
      return <NotSupportedPage />;
    }
  };

  return (
    <>
      <Sidebar drawerOpen={drawerOpen} handleDrawerClose={handleDrawerClose} />
      <Navbar title="Crowd Management" handleDrawerOpen={handleDrawerOpen} />
      <MenuNavCrowd {...menuNavProps} />
      {renderComponent(router.query.slug)}
    </>
  );
};

export default Accessibility;
