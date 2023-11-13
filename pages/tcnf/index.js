import { useState } from "react";
import Layout from "../../components/layout";
// import { DashboardFeature } from "../../features/dashboard"
import Head from "next/head";
import { useRouter } from "next/router";
import { DashboardA } from "../../features/dashboardA";
import { DashboardB } from "../../features/dashboardB";

const Dashboard = () => {
  const router = useRouter();
  return (
    <>
      {router.query.user ? (
        <Head>
        <title>TCNF</title>
          {/* <title> {router.query.user}</title> */}
        </Head>
      ) : (
        <Head>
          <title> No </title>
        </Head>
      )}
      {/* <Layout> */}
        {/* 
            We need to filter the user on this File
            Because we need read the roles for the users and filter by roles 
        */}
        {router.query.user == "A" ? (
           <DashboardA/>
        ) : router.query.user == "B" ? (
            <DashboardB/>
        ) : null}
        {/* <DashboardFeature user={router.query.user} /> */}
      {/* </Layout> */}
    </>
  );
};

export default Dashboard;
