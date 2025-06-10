import React, { useState, useEffect } from "react";
import {
  DashboardHome,
  Insight,
  Showcase,
  WelcomeHeader,
} from "../../components";
import Layout from "../../components/layout";
import Cookies from "universal-cookie";
import { useRouter } from "next/router";

const Home = () => {
  const cookies = new Cookies();
  const router = useRouter();

  const [activeMenu, setActiveMenu] = useState("showcase");
  const [menu, setMenu] = useState("demo");
  const token = cookies.get("getUserInfo");
  const handleMenu = (menu) => {
    setMenu(menu);
  };

  useEffect(() => {
    if (!token) {
      router.push("/");
    }
  }, [token, router]);
  return (
    <Layout>
      <WelcomeHeader
        name=""
        onClick={handleMenu}
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
      />
      <div className={activeMenu === "showcase" ? "" : "d-none"}>
        <Showcase />
      </div>
      <div className={activeMenu === "explore" ? "" : "d-none"}>
        <DashboardHome token={token} />
      </div>
      <div className={activeMenu === "insight" ? "" : "d-none"}>
        <Insight />
      </div>

      {/* Uncomment the ProgressBar component below to use it */}
      {/* <ProgressBar type="percentage" valueRed={11} valueBlue={22} showLabel /> */}
      {/* <ProgressBar type="value" valueRed={1222} valueBlue={3123} showLabel /> */}
    </Layout>
  );
};

export default Home;
