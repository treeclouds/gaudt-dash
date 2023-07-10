import React, { useState } from "react";
import { DashboardHome, Insight, Showcase, WelcomeHeader } from "../../components";
import Layout from "../../components/layout";

const Home = () => {
  const [menu, setMenu] = useState("demo");
  const handleMenu = (menu) => {
    setMenu(menu);
  };

  const renderContent = () => {
    if (menu === "explore") {
      return <DashboardHome />;
    } else if (menu === "demo") {
      return <Showcase/>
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
