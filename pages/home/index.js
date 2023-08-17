import React, { useState } from "react";
import { DashboardHome, Insight, Showcase, WelcomeHeader } from "../../components";
import Layout from "../../components/layout";
import Cookies from "universal-cookie";

const Home = () => {
  const cookies = new Cookies();

  const [menu, setMenu] = useState("demo");
  const token = cookies.get("getUserInfo");
  const handleMenu = (menu) => {
    setMenu(menu);
  };

  const renderContent = () => {
    if (menu === "explore") {
      return <DashboardHome token={token}/>;
    } else if (menu === "demo") {
      return <Showcase />
    } else {
      return <Insight/>
    }
  };
  return (
    <Layout>
      <WelcomeHeader name="Danela" onClick={handleMenu} menu={menu} />
      {renderContent()}
    </Layout>
  );
};

export default Home;
