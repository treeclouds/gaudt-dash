import React from 'react'
import { WelcomeWrapper } from './element'
import { useRouter } from 'next/router'
import Head from "next/head";

const WelcomeHeader = ({name, onClick, activeMenu, setActiveMenu}) => {
  const router = useRouter()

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
      <p className="h48-medium">Welcome</p>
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
        {/* <div className={menu==="demo"?"active":""} onClick={()=>router.push("/home/demo")}>Showcase</div>
        <div className={menu==="explore"?"active":""} onClick={()=>router.push("/home/explore")}>Explore</div>
        <div className={menu==="insight"?"active":""} onClick={()=>router.push("/home/insight")}>Insight</div> */}
      </div>
    </WelcomeWrapper>
  );
}

export default WelcomeHeader