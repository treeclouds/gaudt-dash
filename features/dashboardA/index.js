// This file is Parent of Dashboar A
// Initialize all required variables, state or components into this file

import React, { useEffect, useState } from "react"
import styles from "./dashboardA.module.css"
import NavItem from "../../components/navitem"
import { FilterDashboard } from "../../components/filter/dashboard"
import Layout from "../../components/layout"
import { Traffic } from "./traffic"
import { Congestion } from "./congestion"
import { Forecasting } from "./forecasting"
import { Map } from "../../components/map/"
import useTranslation from "next-translate/useTranslation"
import Image from "next/image"
import { liveTraffic } from "../../api"
import { GlossaryComponent } from "../../components"
import { useRouter } from "next/router"
import MapAlternative from "../../components/mapAlternative"

// Variable Constant
const imageList = [
  "/icons/traffic.svg",
  "/icons/congestion-trend.svg",
  "/icons/forecasting.svg",
]
const imageListActive = [
  "/icons/trafficActive.svg",
  "/icons/monitorActive.svg",
  "/icons/forecastingActive.svg",
]

export const DashboardA = () => {
  const router = useRouter()
  const [pos, setPos] = useState(0)
  const [count, setCount] = useState(0)
  const [startDate, setStartDate] = useState()
  const [endDate, setEndDate] = useState()
  const [ComparedstartDate, setComparedStartDate] = useState()
  const [ComparedendDate, setComparedEndDate] = useState()
  const [isCompare, setIsCompare] = useState(false)
  // This fillter to filter using Layer Id using Backend API Response
  const [filter, setFilter] = useState([{ label: "", value: "" }])
  const [allData, setAllData] = useState([])
  const [CongestionData, setCongestionData] = useState()
  const [ComparedCongestionData, setComparedCongestionData] = useState()
  const [CongestionPos, setCongestionPos] = useState(0)
  const [speedPos, setSpeedPos] = useState(0)
  const [volumePos, setVolumePos] = useState(0)
  const [costPos, setCostPos] = useState(0)
  const [active, setActive] = useState()
  let { t } = useTranslation()
  const menuList = [
    t("common:trafficPolicy"),
    t("common:congestionTrend"),
    t("common:forecasting"),
  ]

  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await liveTraffic()
        setAllData(data)
      } catch (error) {
        console.log(error)
      }
    }
    fetchData()
    const interval = setInterval(fetchData, 20000)
    return () => clearInterval(interval)
  }, [filter])

  function changePos(index) {
    setPos(index)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  function handleMouseEnter(item) {
    setActive({ ...active, [item]: true })
  }
  function handleMouseLeave(item) {
    setActive({ ...active, [item]: false })
  }
  return (
    <Layout title="Traffic Congestion & Forecasting">
      {open ? (
        <GlossaryComponent
          mode="tcnf"
          title="Traffic Congestion & Forecasting"
          setOpen={setOpen}
        />
      ) : null}
      <div className={`${styles.container}`}>
        <div className="d-flex border-bottom" style={{ height: "60px" }}>
          <div className={`${styles.navBox}`}>
            {menuList.map((item, index) => (
              <div
                className={`${styles.navItem}`}
                key={index}
                onClick={() => changePos(index)}
                onMouseEnter={() => handleMouseEnter(item)}
                onMouseLeave={() => handleMouseLeave(item)}
              >
                {index === pos ? (
                  <NavItem
                    item={item}
                    icon={imageListActive[index]}
                    active={true}
                  />
                ) : (
                  <NavItem
                    item={item}
                    icon={
                      active
                        ? active[item] === true
                          ? imageListActive[index]
                          : imageList[index]
                        : imageList[index]
                    }
                    active={false}
                  />
                )}
              </div>
            ))}
          </div>
          <div className={`${styles.rightContent}`}>
            <div className={`${styles.btnIcon}`} onClick={() => setOpen(true)}>
              <Image
                alt={"/icons/glossary-icon.svg"}
                src={"/icons/glossary-icon.svg"}
                width={24}
                height={24}
              />
            </div>
            <div
              className={`${styles.btn}`}
              onClick={() => router.push("/home/insight")}
            >
              Insight
            </div>
          </div>
        </div>
        <FilterDashboard
          filter={filter}
          setFilter={setFilter}
          Dashboard={"A"}
          setCount={setCount}
          count={count}
        />
      </div>
      {pos == 0 ? (
        <Traffic
          filter={filter}
          menu={menuList[pos]}
          allData={allData}
          count={count}
          setCount={setCount}
        />
      ) : pos == 1 ? (
        <Congestion
          count={count}
          setCount={setCount}
          filter={filter}
          menu={menuList[pos]}
          allData={allData}
          startDate={startDate}
          endDate={endDate}
          setStartDate={setStartDate}
          setEndDate={setEndDate}
          ComparedstartDate={ComparedstartDate}
          ComparedendDate={ComparedendDate}
          setComparedStartDate={setComparedStartDate}
          setComparedEndDate={setComparedEndDate}
          CongestionData={CongestionData}
          setCongestionData={setCongestionData}
          ComparedCongestionData={ComparedCongestionData}
          setComparedCongestionData={setComparedCongestionData}
          isCompare={isCompare}
          setIsCompare={setIsCompare}
          CongestionPos={CongestionPos}
          setCongestionPos={setCongestionPos}
          speedPos={speedPos}
          setSpeedPos={setSpeedPos}
          volumePos={volumePos}
          setVolumePos={setVolumePos}
          costPos={costPos}
          setCostPos={setCostPos}
        />
      ) : (
        <Forecasting
          filter={filter}
          menu={menuList[pos]}
          allData={allData}
          count={count}
          setCount={setCount}
        />
      )}
    </Layout>
  )
}
