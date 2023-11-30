import React, { useState } from "react";
import {
  DashboardHome,
  Insight,
  Showcase,
  WelcomeHeader,
} from "../../components";
import Layout from "../../components/layout";
import Cookies from "universal-cookie";
import { useRouter } from "next/router";
import styled from 'styled-components'

export const Wrapper = styled.div`
  .hide{
    display: none;
  }
  .appear{
    display: block;
  }
`

const Home = () => {
  const cookies = new Cookies();
  const router = useRouter();
  const token = cookies.get("getUserInfo");
  const menu = router.query.slug;

  
  return (
    <Layout>
      <WelcomeHeader name="Danelas" menu={menu} />
      <Wrapper>
        <div className={menu === "explore" ? "appear" : "hide"}>
          <DashboardHome token={token} />;
        </div>
        <div className={menu === "demo" ? "appear" : "hide"}>
          <Showcase />
        </div>
        <div className={menu === "insight" ? "appear" : "hide"}>
          <Insight />
        </div>

      </Wrapper>
    </Layout>
  );
};

export default Home;
