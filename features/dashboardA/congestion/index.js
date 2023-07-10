import React, { useEffect, useState } from "react"
import Image from "next/image"
import styles from "./congestion.module.css"
import { SwitchContent1 } from "../../../components/inputs/switchContent1"
import { Speed } from "./speed"
import { Volume } from "./volume"
import { Cost } from "./cost"
import MapAlternative from "../../../components/mapAlternative"
import { formatDate } from "../formatDate"
export const Congestion = ({ filter, menu, allData }) => {
  const [pos, setPos] = useState(0)
  const submenu = ["Speed", "Volume", "Cost"]
  const [startDate, setStartDate] = useState()
  const [endDate, setEndDate] = useState()
  const [date, setDate] = useState("")

  useEffect(() => {
    if (allData.features) {
      const date = formatDate(allData.features[0].properties.ts_unix * 1000)
      setDate(
        `${date.toString().split(", ")[2]}, ${date.toString().split(", ")[0]} ${
          date.toString().split(", ")[1]
        }`
      )
    }
  }, [allData])

  // Initial date string
  var initialDate = startDate ? startDate["$d"] : "nothing"
  function getDate(init) {
    // Step 1: Parse the initial date string
    var parsedDate = new Date(init)

    // Step 2: Format the parsed date
    var formattedDate =
      parsedDate.toISOString().split("T")[0] +
      " " +
      parsedDate.toISOString().split("T")[1].split(".")[0]

    // Step 3: Extract the timezone offset
    var timezoneOffset = parsedDate.getTimezoneOffset()

    // Step 4: Format the timezone offset
    var timezoneOffsetFormatted =
      (timezoneOffset < 0 ? "+" : "-") +
      ("0" + Math.floor(Math.abs(timezoneOffset) / 60)).slice(-2) +
      ":" +
      ("0" + (Math.abs(timezoneOffset) % 60)).slice(-2)

    // Step 5: Concatenate the formatted date and timezone offset
    var finalResult = formattedDate + " " + timezoneOffsetFormatted

    return finalResult
  }

  console.log(initialDate !== "nothing" ? getDate(initialDate) : initialDate)

  return (
    <div className={`${styles.body}`}>
      <div className={`${styles.leftContent}`}>
        <MapAlternative
          menu={menu}
          submenu={submenu[pos]}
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
            <SwitchContent1 items={submenu} pos={pos} setPos={setPos} />
          </div>

          {pos === 0 ? (
            <Speed
              startDate={startDate}
              setStartDate={setStartDate}
              endDate={endDate}
              setEndDate={setEndDate}
            />
          ) : pos === 1 ? (
            <Volume
              startDate={startDate}
              setStartDate={setStartDate}
              endDate={endDate}
              setEndDate={setEndDate}
            />
          ) : (
            <Cost
              startDate={startDate}
              setStartDate={setStartDate}
              endDate={endDate}
              setEndDate={setEndDate}
            />
          )}

          {/* <SwitchButton items={submenu} pos={pos} setPos={setPos} /> */}
        </div>
      </div>
    </div>
  )
}
