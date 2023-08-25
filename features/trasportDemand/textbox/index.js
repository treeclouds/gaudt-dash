import Image from "next/image"
import React, { useState } from "react"
import styles from "./main.module.css"

import { SwithButtonUnderline } from "../../../components/inputs/swithButtonUnderline"
import { Speed } from "./Trend"
import { Volume } from "./Demand Forecasting"
import { ForecastTraffic } from "../../../api"

import { useEffect } from "react"
import { getEchartsDummy, volumeData } from "../../../api"
import { Margin } from "@mui/icons-material"

const filterFeature = ["Trend", "Demand Forecasting"]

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
  const [time, setTime] = useState([])
  const [pos, setPos] = useState(0)
  const [inbound, setInbound] = useState([])
  const [outbound, setOutbound] = useState([])
  const [total, setTotal] = useState([])
  const [startForecast, setStartForecast] = useState(0)
  const [historical, setHistorical] = useState()
  const [forecasting, setForecasting] = useState()
async function getDataforcast() {
    const data = await ForecastTraffic(pos, "hour")
    console.log(data)
    const newData = data.slice(1)
    const time = newData.map((a) => a[0]).filter((a) => a !== "-")
    console.log(time)
    setTime(time)
    let getForecast = 0
    newData.map((a, i) => {
      if (a[1] !== "-") {
        getForecast = i
      }
    })
    // console.log("getForecast", getForecast)
    setStartForecast(getForecast)
    const inbound = newData.map((a) => a[1]).filter((a) => a !== "-")
    const outbound = newData.map((a) => a[2]).filter((a) => a !== "-")
    const total = newData.map((a) => a[3]).filter((a) => a !== "-")
    const inbound_forecast = newData.map((a) => a[4]).filter((a) => a !== "-")
    const outbound_forecast = newData
      .map((a) => a[5])
      .filter((a) => a !== "-")
    const total_forecast = newData.map((a) => a[6]).filter((a) => a !== "-")
    const newInbound = [...inbound, ...inbound_forecast]
    const newOutbound = [...outbound, ...outbound_forecast]
    const newTotal = [...total, ...total_forecast]
    setInbound(newInbound)
    setOutbound(newOutbound)
    setTotal(newTotal)
    setHistorical({ inbound: inbound, outbound: outbound, combine: total })
    setForecasting({
      inbound: inbound_forecast,
      outbound: outbound_forecast,
      combine: total_forecast,
    })
    // console.log("time", time, inbound, inbound_forecast, newInbound)
  }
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
    getDataforcast()
    // }
  }, [speedPos])
  return (
    <div className={`${styles.container} my-2`}>
      {/* <FilterDashboard filter={filter} setFilter={setFilter} /> */}
      <div className={`${styles.summaryContainer}`}>
        <div className={`${styles.header} `}>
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
        <div className={`${styles.update} d-flex flex-column p-3`}>
          <div className="fw-bolder fs-6">
          <Image
              className=""
              alt="/icons/TransDem.svg"
              src={"/icons/TransDem.svg"}
              width={20}
              height={20}
              style={{ cursor: "pointer",paddingRight:"5px"}}
              
            />
            {volumePos.object.properties.Station}</div>
          <div>Last Update 11:53 AM, 24 Apr 2023</div>
        </div>
      </div>
      <div className={`${styles.swithButtonUnderline} `}>
        <SwithButtonUnderline style={{ width: "100px"}} items={filterFeature} pos={pos} setPos={setPos} />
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
        <Cost />
      )}
    </div>
  )
}
