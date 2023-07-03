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
import MapAlternative from "../../components/mapAlternative"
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
  const [submenu, setSubmenu] = useState([])
  let { t } = useTranslation()
  const menuList = [
    t("common:trafficPolicy"),
    t("common:congestionTrend"),
    t("common:forecasting"),
  ]
  return (
    <Layout>
      <div className="Container ">
        <div className="d-flex border-bottom" style={{}}>
          {menuList.map((item, index) => (
            <div className="mx-3" key={index} onClick={() => setPos(index)}>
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
        <div className="">
          <FilterDashboard filter={filter} setFilter={setFilter} />
        </div>
      </div>

      <div className="d-flex mx-0 px-0 ">
        {/* <div className={`${styles.map} flex-fill`}> */}
        <div
          className="w-75 flex-fill"
          style={{ height: 720, position: "relative" }}
        >
          {/* <Map filter={filter} setFilter={setFilter} /> */}
          <MapAlternative
            menu={menuList[pos]}
            filter={filter}
            setFilter={setFilter}
            submenu={submenu}
            setSubmenu={setSubmenu}
          />
        </div>
        <div>
          {pos == 0 ? (
            <Traffic />
          ) : pos == 1 ? (
            <Congestion submenu={submenu} setSubmenu={setSubmenu} />
          ) : (
            <Forecasting />
          )}
        </div>
      </div>
      {/* Passing Data Layer and Category Filter */}
    </Layout>
  )
}
