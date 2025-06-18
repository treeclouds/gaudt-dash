import React, { useState } from "react";
import { WrapperMenu } from "./element";
import Image from "next/image";
import NavItem from "../navitem";
import { useRouter } from "next/router";
import GlossaryComponent from "../GlossaryComponent";
import Head from "next/head";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import Tooltip from "@mui/material/Tooltip";
import axios from "axios";
import { getUserGuideFunction } from "../../api/saga";
const Menu = ({ MenuList, setOpen, open, sharedValue }) => {
  const router = useRouter();
  const handleClick = (slug) => {
    const routes = {
      "amenities-access": "/goodcity/amenities-access",
      simulation: "/goodcity/simulation",
      "multimodal-access": "/goodcity/multimodal-access",
      "amenity-demand": "/goodcity/amenity-demand",
      "amenity-gap": "/goodcity/amenity-gap",
    };

    if (routes[slug]) {
      router.push(routes[slug]);
    }
  };

  const userGuide = async () => {
    const city = sharedValue || "GLOBAL"; // Default to GLOBAL if sharedValue is not set
    const dashboard = router.query.slug;

    if (!city || !dashboard) {
      alert("City or dashboard is missing.");
      return;
    }

    try {
      const response = await getUserGuideFunction(city, dashboard);
      const url = response.data;

      if (url && url !== "user guide is under preparation") {
        window.open(url, "_blank");
      } else {
        alert("User guide is under preparation");
      }
    } catch (err) {
      console.info("Error fetching user guide:", err);
      alert(err?.response?.data?.message || "Failed to fetch user guide.");
    }
  };
  return (
    <WrapperMenu className="d-flex border-bottom" style={{ height: "60px" }}>
      <Head>
        <title>
          {MenuList.find((item) => item.slug === router.query.slug)?.name ||
            "Default Title"}
        </title>
      </Head>

      <div className={`navBox`}>
        {MenuList?.map((val, index) => {
          return (
            <div
              className="navItem"
              key={index}
              onClick={() => handleClick(val.slug)}
            >
              <NavItem
                item={val.name}
                icon={val.icon}
                active={router.query.slug === val.slug}
              />
            </div>
          );
        })}
      </div>

      <div className={`rightContent`}>
        <div className={`btnIcon`}>
          <Tooltip title="User Guide" arrow>
            <MenuBookIcon onClick={userGuide} sx={{ color: "#625adf" }} />
          </Tooltip>
        </div>
        <div className={`btnIcon`}>
          <Image
            alt={"/icons/icon-glossary.svg"}
            src={"/icons/icon-glossary.svg"}
            width={34}
            height={34}
            onClick={() => setOpen(true)}
          />
        </div>
        <div className={`btn`} onClick={() => router.push("/home/insight")}>
          Insight
        </div>
      </div>
    </WrapperMenu>
  );
};

export default Menu;
