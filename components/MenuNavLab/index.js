import React, { useState, useEffect } from "react";
import { WrapperMenu } from "./element";
import Image from "next/image";
import NavItem from "../navitem";
import { useRouter } from "next/router";
import GlossaryComponent from "../GlossaryComponent";
import Head from "next/head";
import Cookies from "universal-cookie";

const Menu = ({ MenuList, setOpen, open }) => {
  const [roleUser, setRoleUser] = useState(null);

  useEffect(() => {
    const cookies = new Cookies();
    setRoleUser(cookies.get("role"));
  }, []);

  const isSuperAdmin = roleUser === "superadmin";

  const router = useRouter();
  const handleClick = (name) => {
    if (name === "City Twin") {
      router.push("/lab/citytwin");
    } else {
      router.push("/lab/ht_classic");
    }
  };

  const handleInsightClick = () => {
    if (isSuperAdmin) {
      router.push("/home/insight");
      return;
    }

    window.open("https://gaudt.com/", "_blank", "noopener,noreferrer");
  };

  return (
    <WrapperMenu className="d-flex border-bottom" style={{ height: "60px" }}>
      <Head>
        <title>
          {router.query.slug === "citytwin" ? "City Twin" : "H+T Classic"}
        </title>
      </Head>

      <div className={`navBox`}>
        {MenuList?.map((val, index) => {
          return (
            <div
              className="navItem"
              key={index}
              onClick={() => handleClick(val.name)}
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

      <div className={`rightContent ${!isSuperAdmin ? "extendedMargin" : ""}`}>
        <div className={`btnIcon`}>
          <Image
            alt={"/icons/icon-glossary.svg"}
            src={"/icons/icon-glossary.svg"}
            width={34}
            height={34}
            onClick={() => setOpen(true)}
          />
        </div>
        <div className={`btn`} onClick={handleInsightClick}>
          {isSuperAdmin ? "Insight" : "Insight by Nippon Koei"}
        </div>
      </div>
    </WrapperMenu>
  );
};

export default Menu;
