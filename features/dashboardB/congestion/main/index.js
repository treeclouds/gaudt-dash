import Image from "next/image";
import React, { useState } from "react";
import { FilterDashboardB } from "../../../../components/filter/dashboardB";
import styles from "./main.module.css";
import { SwithButtonUnderline } from "../../../../components/inputs/swithButtonUnderline";
import { Speed } from "./speed";
import { Volume } from "./volume";
import { Cost } from "./cost";

const filterFeature = ["Speed", "Volume", "Cost"];

export const CongestionMain = ({ filter, setFilter }) => {
  const [pos, setPos] = useState(0);
  return (
    <div className={`${styles.container} my-2`}>
      <FilterDashboardB filter={filter} setFilter={setFilter} />
      <div className={`${styles.summaryContainer}`}>
        <div className={`${styles.header}`}>
          <div className={`${styles.title}`}>Summary</div>
          <div className={`${styles.icon}`}>
            <Image
              alt="/icons/options.svg"
              src={"/icons/options.svg"}
              width={20}
              height={20}
              style={{cursor: "pointer"}}
            />
          </div>
        </div>
        <div className={`${styles.update}`}>
          Last Update 11:53 AM, 24 Apr 2023
        </div>
      </div>
      <div className={`${styles.swithButtonUnderline}`}>
        <SwithButtonUnderline items={filterFeature} pos={pos} setPos={setPos} />
      </div>
      <div className={`${styles.divider}`} />
      {pos == 0 ? <Speed /> : pos == 1 ? <Volume /> : <Cost />}
    </div>
  );
};
