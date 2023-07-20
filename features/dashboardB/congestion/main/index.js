import Image from "next/image"
import React, { useState } from "react"
import { FilterDashboardB } from "../../../../components/filter/dashboardB"
import styles from "./main.module.css"
import { SwithButtonUnderline } from "../../../../components/inputs/swithButtonUnderline"
import { Speed } from "./speed"
import { Volume } from "./volume"
import { Cost } from "./cost"

const filterFeature = ["Speed", "Volume", "Cost"]

export const CongestionMain = ({
  setFilter,
  filter,
  menu,
  allData,
  CongestionData,
  setCongestionData,
  ComparedCongestionData,
  setComparedCongestionData,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  ComparedstartDate,
  setComparedStartDate,
  ComparedendDate,
  setComparedEndDate,
  isCompare,
  setIsCompare,
  CongestionPos,
  setCongestionPos,
  speedPos,
  setSpeedPos,
  volumePos,
  setVolumePos,
  costPos,
  setCostPos,
}) => {
  const [pos, setPos] = useState(0)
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
          ComparedstartDate={ComparedstartDate}
          ComparedendDate={ComparedendDate}
          setComparedStartDate={setComparedStartDate}
          setComparedEndDate={setComparedEndDate}
          startDate={startDate}
          setStartDate={setStartDate}
          endDate={endDate}
          setEndDate={setEndDate}
          CongestionData={CongestionData}
          setCongestionData={setCongestionData}
          ComparedCongestionData={ComparedCongestionData}
          setComparedCongestionData={setComparedCongestionData}
          isCompare={isCompare}
          setIsCompare={setIsCompare}
          speedPos={speedPos}
          setSpeedPos={setSpeedPos}
        />
      ) : pos == 1 ? (
        <Volume
          ComparedstartDate={ComparedstartDate}
          ComparedendDate={ComparedendDate}
          setComparedStartDate={setComparedStartDate}
          setComparedEndDate={setComparedEndDate}
          startDate={startDate}
          setStartDate={setStartDate}
          endDate={endDate}
          setEndDate={setEndDate}
          CongestionData={CongestionData}
          setCongestionData={setCongestionData}
          ComparedCongestionData={ComparedCongestionData}
          setComparedCongestionData={setComparedCongestionData}
          isCompare={isCompare}
          setIsCompare={setIsCompare}
          volumePos={volumePos}
          setVolumePos={setVolumePos}
        />
      ) : (
        <Cost />
      )}
    </div>
  )
}
