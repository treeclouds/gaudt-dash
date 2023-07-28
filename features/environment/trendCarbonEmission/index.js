import { use, useState } from "react"
import SwitchButton from "../../../components/inputs/switchButton"
import styles from "./trendCarbonEmission.module.css"
import ReactEcharts from "echarts-for-react"
import DailyDatePicker from "../../../components/daterange/daily"
import { height } from "@mui/system"
import WeeklyDatePicker from "../../../components/daterange/weekly"
import YearlyDatePicker from "../../../components/daterange/yearly"
import { useEffect } from "react"

const option = (name) => {
  const data = {
    tooltip: {
      trigger: "axis",
    },
    legend: {
      data: [name],
      // show: false,
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    toolbox: {
      feature: {
        saveAsImage: {},
      },
    },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    },
    yAxis: {
      type: "value",
    },
    series: [
      {
        name: name,
        type: "line",
        stack: "Total",
        data: [120, 132, 101, 134, 90, 230, 210],
        smooth: true,
      },
    ],
  }
  return data
}

const TrendCarbonEmission = ({ layer1 }) => {
  const listFilter = ["Hourly", "Daily", "Monthly"]
  // const [comparison, setComparison] = useState()
  const [filterHour, setFilterHour] = useState(0)
  const [comparison, setComparison] = useState()

  // Use this state to change and get Date Range!
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndate] = useState("")
  const [day, setDay] = useState()
  const [selectedWeekly, setSelectedWeekly] = useState()
  const [selectYear, setSelectedYear] = useState()

  function handleDailyPicker() {
    console.log("tes")
  }

  function handleYear() {
    console.log("tes")
  }

  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.filterBox}`}>
        <div className={`${styles.filterHour}`}>
          <SwitchButton
            items={listFilter}
            pos={filterHour}
            setPos={setFilterHour}
          />
        </div>
        {/* {filterHour === 0 ? (
          <>
            <div className={`${styles.dateRangeBox}`}>
              <DailyDatePicker
                value={day}
                setValue={setDay}
                handleApply={handleDailyPicker}
              />
            </div>
            <div className={`${styles.dateRangeBox}`}>
              <DailyDatePicker
                value={day}
                setValue={setDay}
                handleApply={handleDailyPicker}
                isCompare={true}
              />
            </div>
          </>
        ) : filterHour === 1 ? (
          <>
            <div className={`${styles.dateRangeBox}`}>
              <WeeklyDatePicker
                value={selectedWeekly}
                setValue={setSelectedWeekly}
              />
            </div>
            <div className={`${styles.dateRangeBox}`}>
              <WeeklyDatePicker
                value={selectedWeekly}
                setValue={setSelectedWeekly}
                isCompare={true}
              />
            </div>
          </>
        ) : (
          <>
            <div className={`${styles.dateRangeBox}`}>
              <YearlyDatePicker
                value={selectYear}
                setValue={setSelectedYear}
                handleApply={handleYear}
              />
            </div>
            <div className={`${styles.dateRangeBox}`}>
              <YearlyDatePicker
                value={selectYear}
                setValue={setSelectedYear}
                handleApply={handleYear}
                isCompare={true}
              />
            </div>
          </>
        )} */}
      </div>

      <div className={`${styles.chartBox}`}>
        <ReactEcharts
          option={option(layer1 ? layer1 : "")}
          style={{ height: "100%" }}
        />
      </div>
    </div>
  )
}

export default TrendCarbonEmission
