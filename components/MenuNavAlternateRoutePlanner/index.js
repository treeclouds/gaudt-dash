import React, { useState, useEffect } from "react";
import { WrapperMenu } from "./element";
import Image from "next/image";
import NavItem from "../navitem";
import { useRouter } from "next/router";

import Head from "next/head";
import Cookies from "universal-cookie";
const Menu = ({ MenuList, setOpen, open }) => {
  // ✅ State untuk semua data dari cookies
  const [mounted, setMounted] = useState(false);
  const [storedDisplay, setStoredDisplay] = useState(null);
  const [roleUser, setRoleUser] = useState(null);
  const [userLogin, setUserLogin] = useState(null);
  const [names, setNames] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("");

  // ✅ Load cookies hanya di client side
  useEffect(() => {
    setMounted(true);
    const cookies = new Cookies();
    setStoredDisplay(cookies.get("getUserCountry"));
    setRoleUser(cookies.get("role"));
    setUserLogin(cookies.get("getUserInfo"));

    // Set selected country setelah cookies loaded
    const stored = cookies.get("getUserCountry");
    if (stored?.city) {
      setSelectedCountry(stored.city);
    }
  }, []);

  // ✅ Helper untuk check apakah user logged in
  const isLoggedIn = !!userLogin;
  const isSuperAdmin = roleUser === "superadmin";
  const handleInsightClick = () => {
    if (isSuperAdmin) {
      router.push("/home/insight");
      return;
    }

    window.open("https://gaudt.com/", "_blank", "noopener,noreferrer");
  };
  const router = useRouter();
  const handleClick = (slug) => {
    const routes = {
      "route-planner": "/alternate-route-planner/route-planner",
      "route-diversion-analyzer":
        "/alternate-route-planner/route-diversion-analyzer",
    };

    if (routes[slug]) {
      router.push(routes[slug]);
    }
  };

  const titles = {
    "route-planner": "Route Planner",
    "route-diversion-analyzer": "Route Diversion Analyzer",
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
        {/* <div className={`btnIcon`}>
          <Image
            alt={"/icons/icon-glossary.svg"}
            src={"/icons/icon-glossary.svg"}
            width={34}
            height={34}
            onClick={() => setOpen(true)}
          />
        </div> */}
        <div className="btn" onClick={handleInsightClick}>
          {isSuperAdmin ? "Insight" : "Insight by Nippon Koei"}
        </div>
      </div>
    </WrapperMenu>
  );
};

export default Menu;
