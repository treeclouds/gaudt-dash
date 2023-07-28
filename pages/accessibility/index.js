import React, { useState, useEffect } from "react";
import { AccessibilityComponents, MenuNav } from "../../components";
import Layout from "../../components/layout";

import { getIsochroneJsonFunction } from "../../api/saga";

const Accessibility = () => {
  const MenuList = [
    { name: "Accessiblity", icon: "/icons/monitorActive.svg" },
    { name: "Road Planner ", icon: "/icons/monitorActive.svg" },
  ];
  const [open, setOpen] = useState(true); //klo false div pas klik tombol icon glossary akan hilang


  return (
    <Layout>
      <MenuNav MenuList={MenuList} setOpen={setOpen} />
      <AccessibilityComponents />
   
    </Layout>
  );
};

export default Accessibility;
