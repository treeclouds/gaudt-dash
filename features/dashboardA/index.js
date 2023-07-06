// This file is Parent of Dashboar A
// Initialize all required variables, state or components into this file

import React, { useState } from "react"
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
// Variable Constant
const imageList = [
  "/icons/monitor.svg",
  "/icons/monitor.svg",
  "/icons/monitor.svg",
]
const imageListActive = [
  "/icons/monitorActive.svg",
  "/icons/monitorActive.svg",
  "/icons/monitorActive.svg",
]

export const DashboardA = () => {
  const [pos, setPos] = useState(0)

  // This fillter to filter using Layer Id using Backend API Response
  const [filter, setFilter] = useState([])
  const [allRoads, setAllRoads] = useState([])
  let { t } = useTranslation()
  const menuList = [
    t("common:trafficPolicy"),
    t("common:congestionTrend"),
    t("common:forecasting"),
  ]

  function changePos(index) {
    setPos(index)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <Layout>
      <div className={`${styles.container}`}>
        <div className="d-flex border-bottom" style={{ height: "60px" }}>
          <div className={`${styles.navBox}`}>
            {menuList.map((item, index) => (
              <div
                className={`${styles.navItem}`}
                key={index}
                onClick={() => changePos(index)}
              >
                {index === pos ? (
                  <NavItem
                    item={item}
                    icon={imageListActive[pos]}
                    active={true}
                  />
                ) : (
                  <NavItem item={item} icon={imageList[pos]} active={false} />
                )}
              </div>
            ))}
          </div>
          <div className={`${styles.rightContent}`}>
            <div className={`${styles.btnIcon}`}>
              <Image
                alt={"icons/menu-book.svg"}
                src={"icons/menu-book.svg"}
                width={24}
                height={24}
              />
            </div>
            <div className={`${styles.btn}`}>Insight</div>
          </div>
        </div>
        <FilterDashboard
          filter={filter}
          setFilter={setFilter}
          allRoads={allRoads}
          setAllRoads={setAllRoads}
        />
      </div>
      {pos == 0 ? (
        <Traffic filter={filter} menu={menuList[pos]} allRoads={allRoads} />
      ) : pos == 1 ? (
        <Congestion filter={filter} menu={menuList[pos]} />
      ) : (
        <Forecasting filter={filter} menu={menuList[pos]} />
      )}
    </Layout>
  )
}
