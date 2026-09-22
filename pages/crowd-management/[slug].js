import React, { useState, useEffect } from "react";
import {
  FeatureGuard,
  MenuNavCrowd,
  NotSupportedPage,
  CrowdFlowRate,
  CrowdVelocity,
  CrowdDensity,
  CrowdPressure,
  CrowdShockwave,
  CrowdThroughputEfficiency,
  CrowdReport,
} from "@/components";
import { Navbar } from "@/components/navbar";
import { Sidebar } from "@/components/sidebar";
import { useRouter } from "next/router";
import { useSharedState } from "@/context/SharedStateContext";
import { getUserIDFunction } from "@/api/saga";

// ✅ Set userId as plain string + separate expiry
const setUserIdWithExpiry = (userId, ttlHours = 6) => {
  localStorage.setItem("userId", userId); // Plain string
  const expiry = new Date().getTime() + ttlHours * 60 * 60 * 1000;
  localStorage.setItem("userId_expiry", expiry.toString());
};

// ✅ Get userId with expiry check
const getUserIdWithExpiry = () => {
  const userId = localStorage.getItem("userId");
  if (!userId) return null;

  // Check if expired
  const expiry = localStorage.getItem("userId_expiry");
  if (expiry && new Date().getTime() > parseInt(expiry)) {
    localStorage.removeItem("userId");
    localStorage.removeItem("userId_expiry");
    return null;
  }

  return userId; // Return plain string
};

const parameterMap = {
  main: "crowd_flow_rate",
  "crowd-velocity": "crowd_velocity",
  "crowd-density-analysis": "crowd_density",
  "crowd-pressure-analysis": "crowd_pressure",
  "crowd-shockwave-detection": "crowd_shockwave",
  "throughput-efficiency": "crowd_throughput_efficiency",
  report: "flow_report",
};
const Accessibility = () => {
  const router = useRouter();
  const { cityDetail } = useSharedState();
  const parameterPage = parameterMap[router.query.slug];

  useEffect(() => {
    if (typeof window === "undefined") return;

    async function getID() {
      const existingId = getUserIdWithExpiry();
      if (existingId) {
        return;
      }

      try {
        const result = await getUserIDFunction();
        if (result?.data) {
          setUserIdWithExpiry(result.data, 6); // 6 hours expiry
        }
      } catch (error) {
        console.error("Failed to fetch user ID:", error);
      }
    }

    getID();
  }, []);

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
    {
      name: "Flow Report",
      icon: "/icons/housingPrice.svg",
      slug: "report",
      isEnabled: true,
    },
  ];

  const filteredMenuList = MenuList.filter((item) => item.isEnabled);
  const [open, setOpen] = useState(false);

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

    const componentMap = {
      main: <CrowdFlowRate parameterPage={parameterPage} />,
      "crowd-velocity": <CrowdVelocity parameterPage={parameterPage} />,
      "crowd-density-analysis": <CrowdDensity parameterPage={parameterPage} />,
      "crowd-pressure-analysis": (
        <CrowdPressure parameterPage={parameterPage} />
      ),
      "crowd-shockwave-detection": (
        <CrowdShockwave parameterPage={parameterPage} />
      ),
      "throughput-efficiency": (
        <CrowdThroughputEfficiency parameterPage={parameterPage} />
      ),
      report: <CrowdReport parameterPage={parameterPage} />,
    };

    const component = componentMap[slug] || <NotSupportedPage />;

    return <FeatureGuard enabled={crowd_management}>{component}</FeatureGuard>;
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
