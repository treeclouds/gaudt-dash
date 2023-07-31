import { use, useState } from "react"
import SwitchButton from "../../../components/inputs/switchButton"
import styles from "./trendCarbonEmission.module.css"
import ReactEcharts from "echarts-for-react"

const option = {
  tooltip: {
    trigger: "axis",
  },
  legend: {
    data: ["Trend"],
    show: false,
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
      name: "Trend",
      type: "line",
      stack: "Total",
      data: [120, 132, 101, 134, 90, 230, 210],
      smooth: true,
    },
  ],
}

const ForecastingCarbonEmission = () => {
  const listFilter = ["Daily", "Weekly"]
  // const [comparison, setComparison] = useState()
  const [filterHour, setFilterHour] = useState(0)

  // Use this state to change and get Date Range!
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndate] = useState("")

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
        <div className={`${styles.dateRangeBox}`}></div>
      </div>

      <div className={`${styles.chartBox}`}>
        <ReactEcharts option={option} />
      </div>
    </div>
  )
}

export default ForecastingCarbonEmission
