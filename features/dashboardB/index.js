import React, { useEffect, useState } from "react"
import Image from "next/image"
import Layout from "../../components/layout"
import NavItem from "../../components/navitem"
import { Traffic } from "./traffic"
import { Congestion } from "./congestion"
import { Forecasting } from "./forecasting"
import useTranslation from "next-translate/useTranslation"
import styles from "./dashboardB.module.css"
import { FilterDashboard } from "../../components/filter/dashboard"
import { liveTraffic } from "../../api"
// Variable Constant
const imageList = [
  "/icons/traffic.svg",
  "/icons/monitor.svg",
  "/icons/forecasting.svg",
]
const imageListActive = [
  "/icons/trafficActive.svg",
  "/icons/monitorActive.svg",
  "/icons/forecastingActive.svg",
]

export const DashboardB = () => {
  const [pos, setPos] = useState(0);
  const [startDate, setStartDate] = useState();
  const [endDate, setEndDate] = useState();
  const [ComparedstartDate, setComparedStartDate] = useState();
  const [ComparedendDate, setComparedEndDate] = useState();
  const [isCompare, setIsCompare] = useState(false);
  // This fillter to filter using Layer Id using Backend API Response
  const [filter, setFilter] = useState([{ label: "", value: "" }]);
  const [allData, setAllData] = useState([]);
  const [CongestionData, setCongestionData] = useState();
  const [ComparedCongestionData, setComparedCongestionData] = useState();
  const [CongestionPos, setCongestionPos] = useState(0);
  const [speedPos, setSpeedPos] = useState(0);
  const [volumePos, setVolumePos] = useState(0);
  const [costPos, setCostPos] = useState(0);
  let { t } = useTranslation();
  // const menuList = [
  //   t("common:trafficPolicy"),
  //   t("common:congestionTrend"),
  //   t("common:forecasting"),
  // ]
  const menuList = ["Traffic Policy", "Congestion Trend", "Forecasting"];

  function formatDate(timestamp) {
    const date = new Date(timestamp);
    const options = {
      hour: "numeric",
      minute: "numeric",
      hour12: true,
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Jakarta",
    };

    return new Intl.DateTimeFormat("en-US", options).format(date);
  }

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await liveTraffic();
        setAllData(data);
      } catch (error) {
        console.log(error);
      }
    }
    fetchData();

    const interval = setInterval(fetchData, 20000);
  }, [filter]);

  return (
    <Layout>
      <div className="Container">
        <div className="d-flex border-bottom" style={{ height: "60px" }}>
          <div className={`${styles.navBox}`}>
            {menuList.map((item, index) => (
              <div
                className={`${styles.navItem}`}
                key={index}
                onClick={() => setPos(index)}
              >
                {index === pos ? (
                  <NavItem
                    item={item}
                    icon={imageListActive[index]}
                    active={true}
                  />
                ) : (
                  <NavItem item={item} icon={imageList[index]} active={false} />
                )}
              </div>
            ))}
          </div>
          <div className={`${styles.rightContent}`}>
            <div className={`${styles.btnIcon}`}>
              <Image
                alt={"/icons/menu-book.svg"}
                src={"/icons/menu-book.svg"}
                width={24}
                height={24}
              />
            </div>
            <div className={`${styles.btn}`}>Insight</div>
          </div>
        </div>
        {pos == 0 ? (
          <Traffic filter={filter} setFilter={setFilter} allRoads={allData} />
        ) : pos == 1 ? (
          <Congestion
            setFilter={setFilter}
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
            setFilter={setFilter}
            allRoads={allData}
          />
        )}
      </div>
    </Layout>
  );
}
