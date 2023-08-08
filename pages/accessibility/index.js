import React, { useState, useEffect } from "react";
import { AccessibilityComponents, MenuNav, RoadPlanner } from "../../components";
import Layout from "../../components/layout";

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
    <Layout>
      <MenuNav {...menuNavProps} />
      {section === 0 ? <AccessibilityComponents /> : <RoadPlanner/>}
    </Layout>
  );
};

export default Accessibility;
