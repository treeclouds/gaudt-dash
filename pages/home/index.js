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

export async function getServerSideProps(ctx) {
  const cookies = new Cookies(ctx.req.headers.cookie || "");

  return {
    props: {
      role: cookies.get("role") ?? null,
      token: cookies.get("getUserInfo") ?? null,
    },
  };
}

const Home = ({ role, token }) => {
  const router = useRouter();

  const [activeMenu, setActiveMenu] = useState("explore");
  const [menu, setMenu] = useState("demo");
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
        role={role}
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
