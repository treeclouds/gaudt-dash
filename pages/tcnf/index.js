import { useEffect, useState } from "react";
import Layout from "../../components/layout";
import Head from "next/head";
import { useRouter } from "next/router";
import Cookies from "universal-cookie";
import { useSharedState } from "../../context/SharedStateContext";
import { DashboardA } from "../../features/dashboardA";
import { DashboardB } from "../../features/dashboardB";

const Dashboard = () => {
  const router = useRouter();
  const cookies = new Cookies();
  const role = cookies.get("role");
  const { sharedValue, setSharedValue } = useSharedState();

  useEffect(() => {
    if (role === "putrajaya") {
      const prev = sharedValue;
      setSharedValue("jakarta");
      return () => setSharedValue(prev);
    }
  }, [role]);

  return (
    <>
      {router.query.user ? (
        <Head>
          <title>TCNF</title>
        </Head>
      ) : (
        <Head>
          <title> No </title>
        </Head>
      )}
      {router.query.user == "A" ? (
        <DashboardA />
      ) : router.query.user == "B" ? (
        <DashboardB />
      ) : null}
    </>
  );
};

export default Dashboard;
