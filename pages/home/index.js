import React, { useState } from "react";
import Layout from "../../components/layout";
import { DashboardHome, WelcomeHeader,DemoHome } from "../../components";

const Home = () => {
  const [menu, setMenu] = useState("demo");
  const handleMenu = (menu) => {
    setMenu(menu);
  };

  const renderContent = () => {
    if (menu === "explore") {
      return <DashboardHome />;
    } else if (menu === "demo") {
      return <DemoHome/>
    } else {
      return <p>Still on Progress</p>;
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
