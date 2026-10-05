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
import styled from "styled-components";

export const Wrapper = styled.div`
  .hide {
    display: none;
  }
  .appear {
    display: block;
  }
`;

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
  const menu = router.query.slug;

  return (
    <Layout>
      <WelcomeHeader name="Danelas" menu={menu} role={role} />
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
