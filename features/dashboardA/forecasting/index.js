import React, { useEffect, useState } from "react"
import Image from "next/image"
import { SwitchContent1 } from "../../../components/inputs/switchContent1"
import styles from "./forecasting.module.css"
import { Speed } from "./speed"
import { Volume } from "./volume"
import MapAlternative from "../../../components/mapAlternative"
import { ForecastTraffic } from "../../../api"
import { formatDate } from "../formatDate"

export const Forecasting = ({ filter, count, setCount, allData }) => {
  const [time, setTime] = useState([])
  const [pos, setPos] = useState(0)
  const submenu = ["Speed", "Volume"]

  const [date, setDate] = useState("")

  useEffect(() => {
    //get time
    if (allData?.features) {
      const date = formatDate(allData.features[0].properties.ts_unix * 1000)
      setDate(
        `${date.toString().split(", ")[2]}, ${date.toString().split(", ")[0]} ${
          date.toString().split(", ")[1]
        }`
      )
    }

    //get data
    async function getData() {
      const data = await ForecastTraffic(pos, "hour")
      // console.log(data)
      const newData = data.slice(1)
      const time = newData.map((a) => a[0]).filter((a) => a !== "-")
      // console.log(time)
      setTime(time)
      let getForecast = 0
      newData.map((a, i) => {
        if (a[1] !== "-") {
          getForecast = i
        }
      })
    }
    getData()
  }, [pos])

  return (
    <div className={`${styles.body}`}>
      <div className={`${styles.leftContent}`}>
        <MapAlternative
          menu={"Forecasting"}
          submenu={submenu[pos]}
          filter={filter.length > 1 ? [filter[1]] : filter}
          count={count}
        />
      </div>
      <div className={`${styles.rightContent}`}>
        <div className={`${styles.summary}`}>
          <div
            className={`${styles.body} d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder`}
          >
            <div className={`${styles.title}`}>Summary</div>
            {/* <div>
              <Image
                alt="/icons/options.svg"
                src={"/icons/options.svg"}
                width={20}
                height={20}
                style={{ cursor: "pointer" }}
              />
            </div> */}
          </div>
          <div className={`px-4 ${styles.lastUpdate}`}>
            <span>{date ? `Last Update ${date}` : ""}</span>
          </div>
          <div className={`d-flex fw-bolder mt-4`}>
            <SwitchContent1 items={submenu} pos={pos} setPos={setPos} />
          </div>
          {pos === 0 ? (
            <Speed time={time} filterName={filter} />
          ) : (
            <Volume filterName={filter} />
          )}
        </div>
      </div>
    </div>
  )
}
