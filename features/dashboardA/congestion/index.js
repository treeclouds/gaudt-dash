import React, { useEffect, useState } from "react"
import Image from "next/image"
import styles from "./congestion.module.css"
import { SwitchContent1 } from "../../../components/inputs/switchContent1"
import { Speed } from "./speed"
import { Volume } from "./volume"
import { Cost } from "./cost"
import MapAlternative from "../../../components/mapAlternative"
import { formatDate } from "../formatDate"
export const Congestion = ({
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
  const submenu = ["Speed", "Volume", "Cost"]

  const [date, setDate] = useState("")

  useEffect(() => {
    try {
      if (allData.features) {
        const date = formatDate(allData.features[0].properties.ts_unix * 1000)
        setDate(
          `${date.toString().split(", ")[2]}, ${
            date.toString().split(", ")[0]
          } ${date.toString().split(", ")[1]}`
        )
      }
    } catch (error) {
      console.log(error)
    }
  }, [allData])

  return (
    <div className={`${styles.body}`}>
      <div className={`${styles.leftContent}`}>
        <MapAlternative
          menu={menu}
          submenu={submenu[CongestionPos]}
          filter={filter.length > 1 ? [filter[1]] : filter}
        />
      </div>
      <div className={`${styles.rightContent}`}>
        <div className={`${styles.summary}`}>
          <div
            className={`d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder`}
          >
            <div className={`${styles.title}`}>Summary</div>
            <div>
              <Image
                alt="/icons/options.svg"
                src={"/icons/options.svg"}
                width={20}
                height={20}
                style={{ cursor: "pointer" }}
              />
            </div>
          </div>
          <div className="px-4">
            <span style={{ color: "#475467" }}>
              {date ? `Last Update ${date}` : ""}
            </span>
          </div>
          <div className={`d-flex fw-bolder mt-4`}>
            <SwitchContent1
              items={submenu}
              pos={CongestionPos}
              setPos={setCongestionPos}
            />
          </div>

          {CongestionPos === 0 ? (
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
          ) : CongestionPos === 1 ? (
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
            <Cost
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
              costPos={costPos}
              setCostPos={setCostPos}
            />
          )}

          {/* <SwitchButton items={submenu} CongestionPos={CongestionPos} setCongestionPos={setCongestionPos} /> */}
        </div>
      </div>
    </div>
  )
}
