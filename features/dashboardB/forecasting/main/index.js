import Image from "next/image"
import React, { useState } from "react"
import styles from "./main.module.css"
import { SwithButtonUnderline } from "../../../../components/inputs/swithButtonUnderline"
import { Volume } from "./volume"
import { Speed } from "./speed"
import { FilterDashboard } from "../../../../components/filter/dashboard"

const filterFeature = ["Speed", "Volume"]

export const ForecastingMain = ({
  filter,
  setFilter,
  allRoads,
  inbound,
  outbound,
  total,
  time,
  pos,
  setPos,
  startForecast,
  historical,
  forecasting,
}) => {
  return (
    <div className={`${styles.container} my-2`}>
      <FilterDashboard filter={filter} setFilter={setFilter} />
      <div className={`${styles.summaryContainer}`}>
        <div className={`${styles.header}`}>
          <div className={`${styles.title}`}>Summary</div>
          <div className={`${styles.icon}`}>
            <Image
              alt="/icons/options.svg"
              src={"/icons/options.svg"}
              width={20}
              height={20}
              style={{ cursor: "pointer" }}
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
      {pos == 0 ? (
        <Speed
          inbound={inbound}
          outbound={outbound}
          total={total}
          historical={historical}
          forecasting={forecasting}
          time={time}
          pos={pos}
          startForecast={startForecast}
        />
      ) : (
        <Volume
          inbound={inbound}
          outbound={outbound}
          total={total}
          historical={historical}
          forecasting={forecasting}
          time={time}
          pos={pos}
          startForecast={startForecast}
        />
      )}
    </div>
  )
}
