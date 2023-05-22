import { useState } from "react"
import Layout from "../../components/layout"
import { DashboardFeature } from "../../features/dashboard"
import Head from "next/head"
import { useRouter } from "next/router"

const Dashboard = () => {
  const [chooseMenu, setChooseMenu] = useState("traffic-policy")
  const router = useRouter()
  console.log(router.query)
  return (
    <>
      {router.query.user ? (
        <Head>
          <title> {router.query.user}</title>
        </Head>
      ) : (
        <Head>
          <title> no user</title>
        </Head>
      )}
      <Layout>
        <DashboardFeature user={router.query.user} />
      </Layout>
    </>
  )
}

export default Dashboard
