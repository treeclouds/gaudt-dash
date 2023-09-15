import React, { useState } from "react";
import { DashboardHome, Insight, Showcase, WelcomeHeader } from "../../components";
import Layout from "../../components/layout";
import Cookies from "universal-cookie";
import { useRouter } from 'next/router'

const Home = () => {
  const cookies = new Cookies();
  const router = useRouter()
  const token = cookies.get("getUserInfo");
  const menu = router.query.slug

  const renderContent = () => {
    if ( menu ==="explore") {
      return <DashboardHome token={token}/>;
    } else if (menu ==="demo") {
      return <Showcase />
    } else {
      return <Insight/>
    }
  };
  return (
    <Layout>
      <WelcomeHeader name="Danela" menu={menu} />
      {renderContent()}
    </Layout>
  );
};

export default Home;
