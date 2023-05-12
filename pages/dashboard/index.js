import { useState } from "react";
import Layout from "../../components/layout";
import { DashboardFeature } from "../../features/dashboard";
import Head from "next/head";
import { useRouter } from "next/router";

const Dashboard = () => {
  const [chooseMenu, setChooseMenu] = useState("traffic-policy");
  const router = useRouter();
  return (
    <>
      <Head>
        <title>User {router.query.user}</title>
      </Head>
      <Layout>
        <DashboardFeature />
      </Layout>
    </>
  );
};

export default Dashboard;
