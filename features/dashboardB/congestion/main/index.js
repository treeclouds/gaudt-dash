import Image from "next/image"
import React, { useState } from "react"
import styles from "./main.module.css"
import { SwithButtonUnderline } from "../../../../components/inputs/swithButtonUnderline"
import { Speed } from "./speed"
import { Volume } from "./volume"
import { Cost } from "./cost"
import { FilterDashboard } from "../../../../components/filter/dashboard"
import { useEffect } from "react"
import { getEchartsDummy, volumeData } from "../../../../api"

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

  function handleSpeedMenu() {
    try {
      const filter = ["Hourly", "Weekly", "Monthly"]

      const con = filter[speedPos].split("ly")[0].toLowerCase()
      async function getData() {
        const data = await Promise.all([
          getEchartsDummy("vol", con),
          getEchartsDummy("speed", con),
          getEchartsDummy("cost", con),
          volumeData("vol", con),
        ])
        if (data) {
          const cobaData = data[3].dataset.source[0].map((a, i) => {
            return { [a]: data[3].dataset.source.map((a) => a[i]).slice(1) }
          })

          setCongestionData({
            volume: [
              data[0].dataset.source.map((a) => a[0]).slice(1),
              {
                Inbound: data[0].dataset.source.map((a) => a[1]).slice(1),
                Outbound: data[0].dataset.source.map((a) => a[2]).slice(1),
                Combine: data[0].dataset.source.map((a) => a[3]).slice(1),
              },
            ],
            speed: [
              data[1].dataset.source.map((a) => a[0]).slice(1),
              {
                Inbound: data[1].dataset.source.map((a) => a[1]).slice(1),
                Outbound: data[1].dataset.source.map((a) => a[2]).slice(1),
                Combine: data[1].dataset.source.map((a) => a[3]).slice(1),
              },
            ],
            cost: [
              data[2].dataset.source.map((a) => a[0]).slice(1),
              {
                Inbound: data[2].dataset.source.map((a) => a[1]).slice(1),
                Outbound: data[2].dataset.source.map((a) => a[2]).slice(1),
                Combine: data[2].dataset.source.map((a) => a[3]).slice(1),
              },
            ],
            volumeTest: [
              cobaData[0].Time,
              {
                ...cobaData[1],
                ...cobaData[2],
                ...cobaData[3],
                ...cobaData[4],
                ...cobaData[5],
                ...cobaData[6],
                ...cobaData[7],
                ...cobaData[8],
                ...cobaData[9],
              },
            ],
          })
        }
      }
      getData()
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    // if (!CongestionData) {
    handleSpeedMenu()
    // }
  }, [speedPos])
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
