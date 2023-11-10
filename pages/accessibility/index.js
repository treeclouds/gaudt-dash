import React, { useState, useEffect } from "react";
import { AccessibilityComponents, MenuNav, RoadPlanner } from "../../components";
import Layout from "../../components/layout";
import { Navbar } from "../../components/navbar";
import Head from "next/head";

const Accessibility = () => {
  const MenuList = [
    { name: "Accessiblity", icon: "/icons/monitorActive.svg" },
    { name: "Route Planner ", icon: "/icons/monitorActive.svg" },
  ];
  const [open, setOpen] = useState(true); //klo false div pas klik tombol icon glossary akan hilang
  const [section, setSection] = useState(1);

  const menuNavProps = {
    MenuList,
    setOpen,
    section,
    setSection,
  };
  return (
    <>
    <Head><title>Accessibility</title></Head>
    <Navbar/>
      <MenuNav {...menuNavProps} />
      {section === 0 ? <AccessibilityComponents /> : <RoadPlanner/>}
    </>

  );
};

export default Accessibility;
