import React, { useState, useEffect } from "react";
import { AccessibilityComponents, MenuNav, RoadPlanner } from "../../components";
import { Navbar } from "../../components/navbar";
import { useRouter } from 'next/router'

const Accessibility = () => {
  const router = useRouter()

  const MenuList = [
    { name: "Accessiblity", icon: "/icons/monitorActive.svg", slug:"main"},
    { name: "Route Planner ", icon: "/icons/monitorActive.svg", slug:"route-planner"},
  ];
  const [open, setOpen] = useState(false); //klo false div pas klik tombol icon glossary akan hilang
  const [section, setSection] = useState(1);
  const menuNavProps = {
    MenuList,
    setOpen,
    open
  };
  return (
    <>
    <Navbar title="Accessibility and Route Planner" />
      <MenuNav {...menuNavProps} />
      {router.query.slug === "main" ? <AccessibilityComponents /> : <RoadPlanner/>}
    </>

  );
};

export default Accessibility;
