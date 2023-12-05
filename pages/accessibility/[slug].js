import React, { useState, useEffect } from "react";
import { AccessibilityComponents, MenuNav, RoadPlanner } from "../../components";
import { Navbar } from "../../components/navbar";
import { Sidebar } from "../../components/sidebar";
import { useRouter } from 'next/router'

const Accessibility = () => {
  const router = useRouter()

  const MenuList = [
    { name: "Accessiblity", icon: "/icons/monitorActive.svg", slug:"main"},
    { name: "Route Planner ", icon: "/icons/monitorActive.svg", slug:"route-planner"},
  ];
  const [open, setOpen] = useState(false); //klo false div pas klik tombol icon glossary akan hilang
  const [section, setSection] = useState(1);
  const [ sidebarState, setSidebarState ] = useState(false);
  const menuNavProps = {
    MenuList,
    setOpen,
    open
  };
  return (
    <>
    <Sidebar sidebarState={sidebarState} setSidebarState={setSidebarState}/>
    <Navbar title="Showcase" setSidebarState={setSidebarState}/>
      <MenuNav {...menuNavProps} />
      {router.query.slug === "main" ? <AccessibilityComponents /> : <RoadPlanner/>}
    </>

  );
};

export default Accessibility;
