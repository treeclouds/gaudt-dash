import React, { useState } from "react"
import { CongestionMain } from "./main"
import { CongestionSecondary } from "./secondary"
import styles from "./congestion.module.css"

export const Congestion = ({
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
  return (
    <div className="d-flex">
      <div className={`${styles.main}`}>
        <CongestionMain
          setFilter={setFilter}
          filter={filter}
          menu={menu}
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
      </div>
      <CongestionSecondary />
    </div>
  )
}
