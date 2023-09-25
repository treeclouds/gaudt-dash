import React, { useEffect, useState } from "react"
import Image from "next/image"
import styles from "./congestion.module.css"
import { SwitchContent1 } from "../../../components/inputs/switchContent1"
import { Speed } from "./speed"
import { Volume } from "./volume"
import { Cost } from "./cost"
import MapAlternative from "../../../components/mapAlternative"
import { formatDate } from "../formatDate"
import { getEchartsDummy, volumeData } from "../../../api"
export const Congestion = ({
  count,
  setCount,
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
  const [timespeed1, setTimespeed1] = useState()
  const [timespeed2, setTimespeed2] = useState()
  function handleSpeedMenu() {
    try {
      const filter = ["Hourly", "Weekly", "Monthly"]

      const con = filter[speedPos].split("ly")[0].toLowerCase()
      async function getData() {
        try {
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
        } catch (error) {
          console.log(error)
        }
      }
      getData()
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    handleSpeedMenu()
    // }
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
  }, [allData, speedPos, filter])

  return (
    <div className={`${styles.body}`}>
      <div className={`${styles.leftContent}`}>
        <MapAlternative
          count={count}
          setCount={setCount}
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
          <div className={`px-4 ${styles.lastUpdate}`}>
            <span>{date ? `Last Update ${date}` : ""}</span>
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
              time1={timespeed1}
              time2={timespeed2}
              setTime1={setTimespeed1}
              setTime2={setTimespeed2}
              filters={filter}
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
