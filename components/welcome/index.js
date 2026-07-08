import React from "react";
import { WelcomeWrapper } from "./element";
import { useRouter } from "next/router";
import Head from "next/head";
import Cookies from "universal-cookie";

const WelcomeHeader = ({ name, onClick, activeMenu, setActiveMenu }) => {
  const router = useRouter();
  const cookie = new Cookies();
  const role = cookie.get("role");

  return (
    <WelcomeWrapper>
      <Head>
        <title>
          {activeMenu === "showcase"
            ? "GauDt - Showcase"
            : activeMenu === "explore"
              ? "GauDt - Explore"
              : "GauDt - Insight"}
        </title>
      </Head>
      <div className="h48-medium">Welcome</div>
      {role === "superadmin" && (
        <div className="welcome-button-wrapper">
          <div
            className={activeMenu === "showcase" ? "active" : ""}
            onClick={() => setActiveMenu("showcase")}
          >
            Showcase
          </div>
          <div
            className={activeMenu === "explore" ? "active" : ""}
            onClick={() => setActiveMenu("explore")}
          >
            Explore
          </div>
          <div
            className={activeMenu === "insight" ? "active" : ""}
            onClick={() => setActiveMenu("insight")}
          >
            Insight
          </div>
        </div>
      )}
    </WelcomeWrapper>
  );
};

export default WelcomeHeader;
