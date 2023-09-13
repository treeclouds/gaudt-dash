import React, { useState } from "react";
import {
  GlossaryComponent, MenuNav
} from "../../components";
import { Container } from "../../components/GlossaryPageDataList/element";
import Layout from "../../components/layout";

const Calender = () => {
  const MenuList = [
    { name: "Transportation", icon: "/icons/monitorActive.svg" },
    { name: "Menu 2 ", icon: "/icons/monitorActive.svg" },
  ];
  const [open, setOpen] = useState(false); //klo false div pas klik tombol icon glossary akan hilang 
  return (
    <Layout>
      {/* ini klo mau MenuNav di taro di global component  */}
      <MenuNav MenuList={MenuList} setOpen={setOpen} />
      {open ? <GlossaryComponent setOpen={setOpen} /> : null}
      <Container>
        <div>KONTEN MAP</div>
        <div>KONTEN MAP 2</div>
      </Container>
    </Layout>
  );
};

export default Calender;
