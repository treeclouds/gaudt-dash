import React, { useState } from "react";
import {
  SimulationAccessibility,
  AmenityGap,
  MenuNavFloodRisk,
  AmenitiesAccessComponents,
  NotSupportedPage,
  MultiModalAccess,
  AmenityDemandComponents,
  FeatureGuard,
  SimulationAccessibilityVaranasi,
  FloodHazardAnalysis,
} from "@/components";
import { Navbar } from "@/components/navbar";
import { Sidebar } from "@/components/sidebar";
import { useRouter } from "next/router";
import { useSharedState } from "@/context/SharedStateContext";
import { city } from "@utils/config";

const Accessibility = () => {
  const { sharedValue, cityDetail } = useSharedState();

  const MenuList = [
    {
      name: "Hazard Analysis",
      icon: "/icons/monitorActive.svg",
      slug: "hazard-analysis",
    },
    {
      name: "Exposure Analysis",
      icon: "/icons/monitorActive.svg",
      slug: "exposure-analysis",
    },
    {
      name: "Vulnerability Analysis",
      icon: "/icons/monitorActive.svg",
      slug: "vulnerability-analysis",
    },
    {
      name: "Integrated Flood Risk",
      icon: "/icons/monitorActive.svg",
      slug: "integrated-flood-risk",
    },
  ];

  // const filteredMenuList = MenuList.filter((menuItem) => {
  //   if (sharedValue === city.GLOBAL) return true;

  //   const {
  //     amenities_access,
  //     amenities_gap_simulator,
  //     multimodal_access,
  //     amenities_demand,
  //     amenities_gap,
  //   } =
  //     cityDetail?.section_visibility?.explore_infrastructure
  //       ?.access_to_amenities?.sub_features || {};

  //   switch (menuItem.name) {
  //     case "Amenities Access":
  //       return amenities_access;
  //     case "Amenities Gap Simulator":
  //       return amenities_gap_simulator;
  //     case "Multimodal Access":
  //       return multimodal_access;
  //     case "Amenities Demand":
  //       return amenities_demand;
  //     case "Amenities Gap":
  //       return amenities_gap;
  //     default:
  //       return true;
  //   }
  // });

  const [open, setOpen] = useState(false); //klo false div pas klik tombol icon glossary akan hilang

  const menuNavProps = {
    // MenuList: filteredMenuList,
    MenuList,
    setOpen,
    open,
    sharedValue: sharedValue,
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

  const router = useRouter();
  const renderComponent = (slug) => {
    const {
      amenities_access,
      amenities_gap_simulator,
      multimodal_access,
      amenities_demand,
      amenities_gap,
    } =
      cityDetail?.section_visibility?.explore_infrastructure
        ?.access_to_amenities?.sub_features || {};

    if (slug === "amenities-access") {
      return (
        <FeatureGuard enabled={amenities_access}>
          <AmenitiesAccessComponents />
        </FeatureGuard>
      );
    } else if (slug === "simulation") {
      return (
        <FeatureGuard enabled={amenities_gap_simulator}>
          {sharedValue === city.INDIA_VARANASI ? (
            <SimulationAccessibilityVaranasi />
          ) : (
            <SimulationAccessibility />
          )}
        </FeatureGuard>
      );
    } else if (slug === "multimodal-access") {
      return (
        <FeatureGuard enabled={multimodal_access}>
          <MultiModalAccess />
        </FeatureGuard>
      );
    } else if (slug === "amenity-demand") {
      return (
        <FeatureGuard enabled={amenities_demand}>
          <AmenityDemandComponents />
        </FeatureGuard>
      );
    } else if (slug === "amenity-gap") {
      return (
        <FeatureGuard enabled={amenities_gap}>
          <AmenityGap />
        </FeatureGuard>
      );
    } else {
      return <NotSupportedPage />;
    }
  };

  // data/floodRiskConfigs.js

  const renderComponentNew = (slug) => {
    const HAZARD_CONFIG = {
      key: "hazard",
      tabLabel: "Hazard analysis",
      title: "Hazard Index",
      introText: "Hazard Index, consists of 2 factors :",
      introList: [
        {
          label: "Disaster causing factor:",
          subItems: [
            "Annual Average Rainfall",
            "Annual Rainstorm Days",
            "Maximum Daily Precipitation",
          ],
        },
        {
          label: "Disaster pregnant environment:",
          subItems: ["Elevation", "Slope", "River Density", "River Proximity"],
        },
      ],
      weightsText:
        "To generate this hazard index, weights need to be assigned on each of the criteria. The weights is based on how important or how big the impact of each criteria to the flood.",
      raster: {
        url: "gs://titiler-ni/hazardindex_cog_3857.tif",
        band: 1,
        min: 0.004524,
        max: 0.47097,
        colormap: "turbo",
      },
      criteria: [
        {
          label: "Maximum daily precipitation",
          weight: 0.25,
          reason: "Strongest trigger of flash flood",
        },
        {
          label: "Annual rainstorm days",
          weight: 0.2,
          reason: "Frequency effect",
        },
        {
          label: "Annual average rainfall",
          weight: 0.15,
          reason: "Background wetness",
        },
        {
          label: "River proximity",
          weight: 0.15,
          reason: "Direct flooding influence",
        },
        {
          label: "River density",
          weight: 0.1,
          reason: "Drainage concentration",
        },
        { label: "Elevation", weight: 0.1, reason: "Lower areas flood easier" },
        { label: "Slope", weight: 0.05, reason: "Secondary influence" },
      ],
    };

    const EXPOSURE_CONFIG = {
      key: "exposure",
      tabLabel: "Exposure analysis",
      title: "Exposure Index",
      introText: "Exposure Index consists of :",
      // flat list -> subItems kosong, cukup 1 level
      introList: [
        { label: "Subway density" },
        { label: "Subway proximity" },
        { label: "Number of transfer station" },
      ],
      weightsText:
        "To generate this exposure index, weights need to be assigned on each of the criteria. The weights is based on how important or how big the impact of each criteria to the flood.",
      raster: {
        url: "gs://titiler-ni/exposureindex_cog_3857.tif",
        band: 1,
        min: 0.005714,
        max: 0.23238,
        colormap: "rdylgn_r",
      },
      criteria: [
        {
          label: "Subway proximity",
          weight: 0.4,
          reason: "Flood impact strongest near station",
        },
        {
          label: "Subway density",
          weight: 0.33,
          reason: "Concentration of assets",
        },
        { label: "Number of transfer", weight: 0.27, reason: "Critical nodes" },
      ],
    };

    const VULNERABILITY_CONFIG = {
      key: "vulnerability",
      tabLabel: "Vulnerability analysis",
      title: "Vulnerability index",
      introText: "Vulnerability Index consists of :",
      introList: [
        { label: "Passenger flow intensity" },
        { label: "Population density" },
        { label: "Road network density" },
        { label: "Road network proximity" },
        { label: "Station intensity" },
      ],
      weightsText:
        "To generate this vulnerability index, weights need to be assigned on each of the criteria. The weights is based on how important or how big the impact of each criteria to the flood.",
      raster: {
        url: "gs://titiler-ni/vulnerabilityindex_cog_3857.tif",
        band: 1,
        min: 0.09661,
        max: 0.199991,
        colormap: "reds",
      },
      criteria: [
        {
          label: "Road network proximity",
          weight: 0.12,
          reason: "Multi-modal disruption",
        },
        {
          label: "Road network density",
          weight: 0.08,
          reason: "Secondary exposure",
        },
        {
          label: "Passenger flow intensity",
          weight: 0.36,
          reason: "Human risk dominates",
        },
        {
          label: "Population density",
          weight: 0.28,
          reason: "Surrounding population",
        },
        {
          label: "Station intensity",
          weight: 0.16,
          reason: "Station clustering",
        },
      ],
    };

    const INTEGRATED_CONFIG = {
      key: "integrated",
      tabLabel: "Integrated flood risk",
      title: "Integrated Flood Risk",
      introText:
        "It combines all 3 indices, Hazard, Exposure and Vulnerability",
      introList: null, // gak ada list buat integrated
      weightsText:
        "To generate this integrated flood risk, weights need to be assigned on each of the criteria. The weights is based on how important or how big the impact of each criteria to the flood.",
      raster: {
        url: "gs://titiler-ni/mcahpreal_cog_3857.tif",
        band: 1,
        min: 0.0168,
        max: 0.4371,
        colormap: "turbo",
      },
      criteria: [
        {
          label: "Hazard",
          weight: 0.5,
          reason: "Flood occurrence is hazard-driven",
        },
        {
          label: "Exposure",
          weight: 0.3,
          reason: "Infrastructure presence increase impact",
        },
        {
          label: "Vulnerability",
          weight: 0.2,
          reason: "Human intensity amplifies damage",
        },
      ],
    };
    if (slug === "hazard-analysis") {
      return (
        <>
          <FloodHazardAnalysis parameter={HAZARD_CONFIG} />
        </>
      );
    } else if (slug === "exposure-analysis") {
      return (
        <>
          <FloodHazardAnalysis parameter={EXPOSURE_CONFIG} />
        </>
      );
    } else if (slug === "vulnerability-analysis") {
      return <FloodHazardAnalysis parameter={VULNERABILITY_CONFIG} />;
    } else if (slug === "integrated-flood-risk") {
      return <FloodHazardAnalysis parameter={INTEGRATED_CONFIG} />;
    } else {
      return <NotSupportedPage />;
    }
  };

  if (!router.isReady) return null;
  return (
    <>
      <Sidebar drawerOpen={drawerOpen} handleDrawerClose={handleDrawerClose} />
      <Navbar title="Flood Risk" handleDrawerOpen={handleDrawerOpen} />
      <MenuNavFloodRisk {...menuNavProps} />

      {renderComponentNew(router.query.slug)}
    </>
  );
};

export default Accessibility;
