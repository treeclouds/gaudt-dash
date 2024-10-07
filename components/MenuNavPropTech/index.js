import React, { useState } from "react";
import { WrapperMenu } from "./element";
import Image from "next/image";
import NavItem from "../navitem";
import { useRouter } from "next/router";
import GlossaryComponent from "../GlossaryComponent";
import Head from "next/head";

const Menu = ({ MenuList, setOpen, open }) => {
  const router = useRouter();
  const handleClick = (index) => {
    if (index === 0) {
      router.push("/proptech-analytics/main");
    } else if (index === 1) {
      router.push("/proptech-analytics/simulation");
    } else {
      router.push("/proptech-analytics/heatmap");
    }
  };

  return (
    <WrapperMenu className="d-flex border-bottom" style={{ height: "60px" }}>
      <Head>
        <title>
          {router.query.slug === "main"
            ? "Proptech Analytics"
            : router.query.slug === "simulation"
            ? "Amenities Access Simulator"
            : "Activity Density"}
        </title>
      </Head>

      <div className={`navBox`}>
        {MenuList?.map((val, index) => {
          return (
            <div
              className="navItem"
              key={index}
              onClick={() => handleClick(index)}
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
        <div className={`btn`} onClick={() => router.push("/home/insight")}>
          Insight
        </div>
      </div>
    </WrapperMenu>
  );
};

export default Menu;
