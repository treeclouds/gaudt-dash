import React, { useState } from "react";
import { WrapperMenu } from "./element";
import Image from "next/image";
import NavItem from "../navitem";
import { useRouter } from "next/router";

import Head from "next/head";

const Menu = ({ MenuList, setOpen, open }) => {
  const router = useRouter();
  const handleClick = (slug) => {
    const routes = {
      citydata: "/hazardanalytic/citydata",
      reachability: "/hazardanalytic/reachability",
      amenitiesloss: "/hazardanalytic/amenitiesloss",
      routediversion: "/hazardanalytic/routediversion",
    };

    if (routes[slug]) {
      router.push(routes[slug]);
    }
  };

  const titles = {
    citydata: "Hazard Analytics - NX x CityData",
    reachability: "Hazard Analytics - Reachability Analyzer",
    routediversion: " Hazard Analytics - Road Diversion",
    amenitiesloss: " Hazard Analytics - Amenities Loss Analyzer",
  };
  return (
    <WrapperMenu className="d-flex border-bottom" style={{ height: "60px" }}>
      <Head>
        <title>{titles[router.query.slug]}</title>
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
          <Image
            alt={"/icons/icon-glossary.svg"}
            src={"/icons/icon-glossary.svg"}
            width={34}
            height={34}
            onClick={() => setOpen(true)}
          />
        </div>
        <div
          className={`btn`}
          onClick={() => window.open("https://gaudt.com/", "_blank")}
        >
          Insight
        </div>
      </div>
    </WrapperMenu>
  );
};

export default Menu;
