import { use, useState } from "react"
import SwitchButton from "../../../components/inputs/switchButton"
import styles from "./trendCarbonEmission.module.css"
import ReactEcharts from "echarts-for-react"
import DailyDatePicker from "../../../components/daterange/daily"
import { height } from "@mui/system"
import WeeklyDatePicker from "../../../components/daterange/weekly"
import YearlyDatePicker from "../../../components/daterange/yearly"
import { useEffect } from "react"

const option = (day1, getData, compared, day2) => {
  const data = {
    tooltip: {
      trigger: "axis",
    },
    legend: {
      data: compared ? [day1, day2] : [day1],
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
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      axisLabel: {
        showMinLabel: false,
        fontWeight: "bolder",
      },
      type: "category",
      boundaryGap: false,
      data: getData ? getData.xAxis : ["null"],
    },
    yAxis: {
      type: "value",
    },
    series: compared
      ? [
          {
            name: day1,
            type: "line",
            stack: "Total",
            data: getData ? getData.yAxis1 : ["null"],
            showSymbol: false,

            smooth: true,
            lineStyle: {
              normal: {
                color: "#625ADF",
              },
            },
          },
          {
            name: day2,
            type: "line",
            stack: "Totl",
            data: getData ? getData.yAxis1 : ["null"],
            showSymbol: false,

            smooth: true,
            lineStyle: {
              normal: {
                type: "dashed",

                color: "#625ADF",
              },
            },
          },
        ]
      : [
          {
            name: day1,
            type: "line",
            stack: "Total",
            data: getData ? getData.yAxis1 : ["null"],
            showSymbol: false,

            smooth: true,
            lineStyle: {
              normal: {
                color: "#625ADF",
              },
            },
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
  const [day1, setDay1] = useState()
  const [day2, setDay2] = useState()
  const [selectedWeekly, setSelectedWeekly] = useState()
  const [selectYear, setSelectedYear] = useState()
  const [totalData, setTotalData] = useState()
  const [getoption, setgetoption] = useState()

  function handleDailyPicker() {}

  function handleYear() {
    console.log("tes")
  }

  function convertToAMPM(time) {
    const hour = parseInt(time, 10)

    const formattedHour = hour < 10 ? `0${hour}` : hour.toString()

    if (hour === 0) {
      return "12 AM"
    } else if (hour < 12) {
      return formattedHour + " AM"
    } else if (hour === 12) {
      return "12 PM"
    } else {
      return hour - 12 < 10
        ? `0${hour - 12} PM`
        : (hour - 12).toString() + " PM"
    }
  }

  async function getData(layer1, time, compared) {
    try {
      const data = await fetch(
        `https://api-dev.gaudt.com/tcnf/getdata?location=${layer1.replace(
          " ",
          "%20"
        )}&direction=all&starttime=2023-01-01%2000:00:00%2B07:00&endtime=2023-01-31%2023:59:59%2B07:00&type=co2e&period=hour`
      )
      // const data = await fetch(
      //   `https://api-dev.gaudt.com/tcnf/getdata?location=${layer1.replace(
      //     " ",
      //     "%20"
      //   )}&direction=all&starttime=${time.starttime}&endtime=${
      //     time.endtime
      //   }&type=co2e&period=hour`
      // )
      const res = await data.json()
      setTotalData({
        xAxis: res.dataset.source.map((a) =>
          a[0].slice(11, 13) ? convertToAMPM(a[0].slice(11, 13)) : "null"
        ),
        yAxis1: res.dataset.source.map((a) => a[3]).slice(1),
      })
    } catch (error) {
      console.log("error di trend carbon emission", error)
    }
  }
  useEffect(() => {
    getData(layer1)
    // getData(layer1, {
    //   starttime: "2023-01-01 00:00:00 07:00",
    //   endtime: "2023-01-31 23:59:59 07:00",
    // })
  }, [layer1])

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
        {filterHour === 0 ? (
          <>
            <div className={`${styles.dateRangeBox}`}>
              <DailyDatePicker
                value={day1}
                setValue={setDay1}
                handleApply={handleDailyPicker}
              />
            </div>
            <div className={`${styles.dateRangeBox}`}>
              <DailyDatePicker
                value={day2}
                setValue={setDay2}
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
        )}
      </div>

      <div className={`${styles.chartBox}`}>
        {totalData ? (
          <ReactEcharts
            option={
              getoption
                ? getoption
                : option(day1 ? day1.format("DD MM YYYY") : "", totalData)
            }
            style={{ height: "100%" }}
          />
        ) : (
          <></>
        )}
      </div>
    </div>
  )
}

export default TrendCarbonEmission
