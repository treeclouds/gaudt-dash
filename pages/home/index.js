import React, { useState } from "react";
import { DashboardHome, Insight, Showcase, WelcomeHeader } from "../../components";
import Layout from "../../components/layout";
import Cookies from "universal-cookie";

const Home = () => {
  const cookies = new Cookies();

  const [activeMenu, setActiveMenu] = useState("showcase");
  const [menu, setMenu] = useState("demo");
  const token = cookies.get("getUserInfo");
  const handleMenu = (menu) => {
    setMenu(menu);
  };

  const renderContent = () => {
    if (activeMenu === "explore") {
      return <DashboardHome token={token}/>;
    } else if (activeMenu === "showcase") {
      return <Showcase />
    } else {
      return <Insight/>
    }
  };
  return (
    <Layout>
      <WelcomeHeader name="" onClick={handleMenu} activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
      <div className={activeMenu === "showcase" ? "" : "d-none"}><Showcase/></div>
      <div className={activeMenu === "explore" ? "" : "d-none"}><DashboardHome token={token}/></div>
      <div className={activeMenu === "insight" ? "" : "d-none"}><Insight/></div>
    </Layout>
  );
};

export default Home;
