import React, { useState, useEffect } from "react";
import {
  DashboardHome,
  DashboardVaranasiOnly,
  Insight,
  Showcase,
  WelcomeHeader,
} from "../../components";
import Layout from "../../components/layout";
import Cookies from "universal-cookie";
import { useRouter } from "next/router";
import { useSharedState } from "../../context/SharedStateContext";

const Home = () => {
  const cookies = new Cookies();
  const router = useRouter();

  const [activeMenu, setActiveMenu] = useState("showcase");
  const [menu, setMenu] = useState("demo");
  const token = cookies.get("getUserInfo");
  const role = cookies.get("role");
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
        {role === "superadmin" ? (
          <DashboardHome token={token} />
        ) : (
          <DashboardVaranasiOnly token={token} />
        )}
      </div>
      <div className={activeMenu === "insight" ? "" : "d-none"}>
        <Insight />
      </div>
    </Layout>
  );
};

export default Home;
