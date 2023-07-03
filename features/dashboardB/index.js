import React, { useState } from "react";
import Image from "next/image";
import Layout from "../../components/layout";
import NavItem from "../../components/navitem";
import { Traffic } from "./traffic";
import { Congestion } from "./congestion";
import { Forecasting } from "./forecasting";
import useTranslation from "next-translate/useTranslation";
import styles from "./dashboardB.module.css";
// Variable Constant
const imageList = [
  "/icons/monitor.svg",
  "/icons/monitor.svg",
  "/icons/monitor.svg",
];
const imageListActive = [
  "/icons/monitorActive.svg",
  "/icons/monitorActive.svg",
  "/icons/monitorActive.svg",
];
export const DashboardB = () => {
  const [pos, setPos] = useState(0);
  // This fillter to filter using Layer Id using Backend API Response
  const [filter, setFilter] = useState([]);
  let { t } = useTranslation();
  const menuList = [
    t("common:trafficPolicy"),
    t("common:congestionTrend"),
    t("common:forecasting"),
  ];

  return (
    <Layout>
      <div className="Container">
        <div className="d-flex border-bottom" style={{height: '60px'}}>
          <div className={`${styles.navBox}`}>
            {menuList.map((item, index) => (
              <div className={`${styles.navItem}`} key={index} onClick={() => setPos(index)}>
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
              <Image alt={"icons/menu-book.svg"} src={"icons/menu-book.svg"} width={24} height={24} />
            </div>
            <div className={`${styles.btn}`}>
              Insight
            </div>
          </div>
        </div>
        {pos == 0 ? <Traffic /> : pos == 1 ? <Congestion /> : <Forecasting />}
      </div>
    </Layout>
  );
};
