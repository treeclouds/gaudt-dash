import React, { useState, useEffect } from "react";
import { H3Test, MenuNav, RoadPlanner } from "../../components";
import Layout from "../../components/layout";
import { Navbar } from "../../components/navbar";
import { Sidebar } from "../../components/sidebar";
import Head from "next/head";

const Accessibility = () => {
  const MenuList = [
    { name: "Accessibility", icon: "/icons/monitorActive.svg" },
    { name: "Route Planner ", icon: "/icons/monitorActive.svg" },
  ];
  const [open, setOpen] = useState(true); //klo false div pas klik tombol icon glossary akan hilang
  const [section, setSection] = useState(1);
  const [sidebarState, setSidebarState] = useState(false);

  const menuNavProps = {
    MenuList,
    setOpen,
    section,
    setSection,
  };
  return (
    <>
      <Head>
        <title>Test</title>
      </Head>
      <Sidebar sidebarState={sidebarState} setSidebarState={setSidebarState} />
      <Navbar setSidebarState={setSidebarState} />
      <H3Test />
    </>
  );
};

export default Accessibility;
