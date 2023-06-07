import Image from "next/image"
import React, { useState } from "react"
import ReactEcharts from "echarts-for-react"
import { FilterDashboardB } from "../../../../components/filter/dashboardB"
import styles from "./main.module.css"
import { SwitchButton } from "../../../../components/inputs/switchButton"
import { DateRangePicker } from "rsuite"
import { DropDown } from "../../../../components/inputs/dropdown"
import { SwithButtonUnderline } from "../../../../components/inputs/swithButtonUnderline"
import { Speed } from "./Speed"
import { Volume } from "./volume"
import { Cost } from "./cost"

const filterTime = ["Hourly", "Weekly", "Monthly"]
const filterFeature = ["Speed", "Volume", "Cost"]

export const CongestionMain = ({ filter, setFilter }) => {
  const [pos, setPos] = useState(0)
  const [pos2, setPos2] = useState(0)
  const [datetime, setDatetime] = useState([])
  const [speedFilter, setSpeedFilter] = useState("Compare")
  const option = {
    radius: [20, 10],
    xAxis: {
      type: "category",
      data: ["2 AM", "6 AM", "10 AM", "2 PM", "6 PM", "12 AM"],
    },
    yAxis: {
      type: "value",
    },
    legend: {
      data: ["Line 1", "Line 2", "Line 3", "Line 4", "Line 5"],
    },
    series: [
      {
        data: [30, 200, 250, 290, 390, 400, 380],
        type: "line",
      },
      {
        data: [30, 200, 250, 290, 390, 400, 380],
        type: "line",
      },
      {
        data: [130, 200, 210, 250, 300, 320, 290],
        type: "line",
        lineStyle: {
          color: "#5470C6",
          width: 4,
          type: "dashed",
        },
      },
    ],
  }
  return (
    <div className="Container">
      <div className="">
        <FilterDashboardB filter={filter} setFilter={setFilter} />
      </div>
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
          />
        </div>
      </div>
      <div className="px-4">
        <span style={{ color: "#475467" }}>
          Last Update 11:53 AM, 24 Apr 2023
        </span>
      </div>
      <div
        className={`d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder`}
      >
        <SwithButtonUnderline items={filterFeature} pos={pos} setPos={setPos} />
      </div>
      {pos == 0 ? <Speed /> : pos == 1 ? <Volume /> : <Cost />}
      <div className={`${styles.filterContainer}`}>
        <div className={`${styles.filterContain}`}>
          <div className={`${styles.timeBox}`}>
            <SwitchButton items={filterTime} pos={pos2} setPos={setPos2} />
          </div>
          <div className={`${styles.inputFieldDate}`}>
            <DateRangePicker
              className={`${styles.dateRange}`}
              value={datetime}
              onChange={(data) => setDatetime(data)}
              style={{ width: "100%", height: "100%" }}
              showOneCalendar
              format="dd-MM-yyyy"
              placeholder="select date"
            />
            
          </div>
          <div className={`${styles.inputField}`}>
            <DropDown
              name={speedFilter}
              items={["Compare", "Inbound", "Outbound"]}
              setValue={setSpeedFilter}
            />
          </div>
        </div>
        <div class={`${styles.endFilter}`}>
          <DropDown
            name={speedFilter}
            items={["Compare", "Inbound", "Outbound"]}
            setValue={setSpeedFilter}
          />
        </div>
      </div>
      {/* TODO: Styling Chart, (TO: Leja) */}
      {/* <ReactEcharts option={option} /> */}
    </div>
  )
}
