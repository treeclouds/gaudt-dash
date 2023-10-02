import { use, useState } from "react"
import SwitchButton from "../../../components/inputs/switchButton"
import styles from "./trendCarbonEmission.module.css"
import ReactEcharts from "echarts-for-react"
import DailyDatePicker from "../../../components/daterange/daily"
import { height } from "@mui/system"
import WeeklyDatePicker from "../../../components/daterange/weekly"
import YearlyDatePicker from "../../../components/daterange/yearly"
import { useEffect } from "react"
import DateObject from "react-date-object"
import Image from "next/image"
import moment from "moment"

const ForecastingCarbonEmission = ({ layer1, layer2, isCompareSummary }) => {
  const listFilter = ["Hourly", "Daily", "Monthly"]
  // const [comparison, setComparison] = useState()
  const [filter, setfilter] = useState(0)
  const [comparison, setComparison] = useState()

  // Use this state to change and get Date Range!
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndate] = useState("")
  const [day1, setDay1] = useState()
  const [day2, setDay2] = useState()
  const [selectedWeekly, setSelectedWeekly] = useState()
  const [selectYear, setSelectedYear] = useState()
  const [totalData1, setTotalData1] = useState()
  const [totalData2, setTotalData2] = useState()
  const [getoption, setgetoption] = useState()
  const [isCompare, setIsCompare] = useState({
    compare: true,
    showCompareDate: false,
  })
  const [line1, setLine1] = useState(true)
  const [line2, setLine2] = useState(true)
  const [line3, setLine3] = useState(true)
  const [line4, setLine4] = useState(true)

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

  function handleDailyPicker1() {
    console.log(day1)
  }

  function handleDailyPicker2() {
    setIsCompare({ compare: true, showCompareDate: true })
  }

  function handleYear() {
    console.log("tes")
  }

  useEffect(() => {
    async function getData3(layer) {
      try {
        const data = await fetch(
          listFilter[filter] === "Hourly"
            ? `https://api.gaudt.com/tcnf/livetraffic_forecast?city=Jakarta&location=${layer}&direction=all&type=speed&period=hour`
            : listFilter[filter] === "Daily"
            ? `https://api.gaudt.com/tcnf/livetraffic_forecast?city=Jakarta&location=${layer}&direction=all&type=speed&period=day`
            : `https://api.gaudt.com/tcnf/livetraffic_forecast?city=Jakarta&location=${layer}&direction=all&type=speed&period=month`
        )

        const res = await data.json()
        console.log(res)
        const layer1History = res.dataset.source
          .map((a) => a[3])
          .slice(1)
          .filter((a) => a !== "-")
        setTotalData1({
          xAxis: res.dataset.source.map((a) => a[1]).slice(1),
          yAxis1: res.dataset.source
            .map((a) => a[3])
            .slice(1)
            .filter((a) => a !== "-"),
          yAxis2: [
            ...layer1History.map((a, i) => {
              if (i < layer1History.length - 1) {
                return ""
              } else {
                return a
              }
            }),
            ...res.dataset.source
              .map((a) => a[6])
              .slice(1)
              .filter((a) => a !== "-"),
          ],
        })
      } catch (error) {
        console.log("error di forecast", error)
      }
    }
    async function getData4(layer) {
      try {
        const data = await fetch(
          listFilter[filter] === "Hourly"
            ? `https://api.gaudt.com/tcnf/livetraffic_forecast?city=Jakarta&location=${layer}&direction=all&type=speed&period=hour`
            : listFilter[filter] === "Daily"
            ? `https://api.gaudt.com/tcnf/livetraffic_forecast?city=Jakarta&location=${layer}&direction=all&type=speed&period=day`
            : `https://api.gaudt.com/tcnf/livetraffic_forecast?city=Jakarta&location=${layer}&direction=all&type=speed&period=month`
        )

        const res = await data.json()
        console.log(res)
        const layer1History = res.dataset.source
          .map((a) => a[3])
          .slice(1)
          .filter((a) => a !== "-")
        setTotalData2({
          xAxis: res.dataset.source
            .map((a) => res.dataset.source.map((a) => a[1]).slice(1))
            .slice(1),
          yAxis1: res.dataset.source
            .map((a) => a[3])
            .slice(1)
            .filter((a) => a !== "-"),
          yAxis2: [
            ...layer1History.map((a, i) => {
              if (i < layer1History.length - 1) {
                return ""
              } else {
                return a
              }
            }),
            ...res.dataset.source
              .map((a) => a[6])
              .slice(1)
              .filter((a) => a !== "-"),
          ],
        })
      } catch (error) {
        console.log("error di forecast", error)
      }
    }
    if (layer1) {
      getData3(layer1)
    }
    if (layer2) {
      getData4(layer2)
    } else {
      setTotalData2()
    }
  }, [layer1, layer2, filter])

  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.filterBox}`}>
        <div className={`${styles.filter}`}>
          <SwitchButton items={listFilter} pos={filter} setPos={setfilter} />
        </div>
      </div>

      <div className={`${styles.chartBox}`}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          {layer1 ? (
            totalData2 ? (
              <>
                <span style={{ fontWeight: "bolder" }}> {layer1}:</span>
                <div style={{ width: "10px" }} />
                <Legend
                  svg={`purpleline`}
                  line={line1}
                  setLine={setLine1}
                  label={"History"}
                />
                <div style={{ width: "10px" }} />{" "}
                <Legend
                  svg={`purplelinedashed`}
                  line={line2}
                  setLine={setLine2}
                  label={"Forecast"}
                />
                <div style={{ width: "30px" }} />|
                <div style={{ width: "30px" }} />
                <span style={{ fontWeight: "bolder" }}> {layer2}:</span>
                <div style={{ width: "10px" }} />
                <Legend
                  svg={`blueline`}
                  line={line3}
                  setLine={setLine3}
                  label={"History"}
                />
                <div style={{ width: "10px" }} />
                <Legend
                  svg={`bluelinedashed`}
                  line={line4}
                  setLine={setLine4}
                  label={"Forecast"}
                />
              </>
            ) : (
              <>
                <div style={{ width: "10px" }} />
                <Legend
                  svg={`circlepurple`}
                  line={line1}
                  setLine={setLine1}
                  // label={moment(day1).format("dddd, DD MMMM YYYY ")}
                  label={"History"}
                />
                <div style={{ width: "10px" }} />

                <Legend
                  svg={`circlepurpledashed`}
                  line={line2}
                  setLine={setLine2}
                  label={"Forecast"}
                />
              </>
            )
          ) : (
            <></>
          )}
        </div>
        <>
          {layer1 ? (
            <ReactEcharts
              notMerge={true}
              option={
                totalData2
                  ? option(
                      "tes 1",
                      totalData1,
                      "tes2",
                      totalData2,
                      { layer1: layer1, layer2: layer2 },
                      line1,
                      line2,
                      line3,
                      line4
                    )
                  : option(
                      "tes 1",
                      totalData1,
                      "tes2",
                      totalData2,
                      { layer1: layer1, layer2: layer2 },
                      line1,
                      line2,
                      line3,
                      line4
                    )
              }
              style={{ height: "100%" }}
            />
          ) : (
            <></>
          )}
        </>
      </div>
    </div>
  )
}

export default ForecastingCarbonEmission

function Legend({ line, setLine, label, svg }) {
  return (
    <div
      onClick={() => {
        setLine(!line)
      }}
      style={{ display: "flex", alignItems: "center" }}
    >
      <Image
        src={`/icons/${svg}.svg`}
        alt={`/icons/${svg}.svg`}
        width={15}
        height={15}
        style={{ marginRight: "5px" }}
      />
      {label}
    </div>
  )
}

const option = (
  day1,
  getData1,
  day2,
  getData2,
  layer,
  line1,
  line2,
  line3,
  line4
) => {
  const getSeries = [
    layer?.layer2 !== undefined
      ? [
          {
            name: layer?.layer1,
            type: "line",
            data: getData1 ? getData1.yAxis1 : ["null"],
            showSymbol: false,
            markLine: {
              symbol: "none",
              silent: true,
              label: { show: false },
              data: [
                {
                  type: "max",
                  name: "Line Marker",
                  valueIndex: 0,
                  lineStyle: {
                    color: "red",
                  },
                },
              ],
            },
            smooth: true,
            lineStyle: {
              color: "#625ADF",
            },
          },
          {
            name: layer?.layer1 + " dashed",
            type: "line",
            data: getData1 ? getData1.yAxis2 : ["null"],
            showSymbol: false,

            smooth: true,
            lineStyle: {
              type: "dashed",
              color: "#625ADF",
            },
          },
          {
            name: layer?.layer2,
            type: "line",
            data: getData2 ? getData2.yAxis1 : ["null"],
            showSymbol: false,
            markLine: {
              symbol: "none",
              silent: true,
              label: { show: false },
              data: [
                {
                  type: "max",
                  name: "Line Marker",
                  valueIndex: 0,
                  lineStyle: {
                    color: "red",
                  },
                },
              ],
            },
            smooth: true,
            lineStyle: {
              color: "#64B6E1",
            },
          },
          {
            name: layer?.layer2 + " dashed",
            type: "line",
            data: getData2 ? getData2.yAxis2 : ["null"],
            showSymbol: false,

            smooth: true,
            lineStyle: {
              type: "dashed",
              color: "#64B6E1",
            },
          },
        ]
      : [
          {
            name: moment(day1).format("dddd, DD MMMM YYYY ") + " History",
            type: "line",
            data: getData1 ? getData1.yAxis1 : ["null"],
            showSymbol: false,
            markLine: {
              symbol: "none",
              silent: true,
              label: { show: false },
              data: [
                {
                  type: "max",
                  name: "Line Marker",
                  valueIndex: 0,
                  lineStyle: {
                    color: "red",
                  },
                },
              ],
            },
            smooth: true,
            lineStyle: {
              color: "#625ADF",
            },
          },
          {
            name: moment(day1).format("dddd, DD MMMM YYYY ") + " Forecasting",
            type: "line",
            data: getData1 ? getData1.yAxis2 : ["null"],
            showSymbol: false,

            smooth: true,
            lineStyle: {
              type: "dashed",
              color: "#625ADF",
            },
          },
        ],
  ]

  const getLegend = [
    layer?.layer2
      ? [
          layer?.layer1,
          layer?.layer1 + " dashed",
          layer?.layer2,
          layer?.layer2 + " dashed",
        ]
      : [
          moment(day1).format("dddd, DD MMMM YYYY ") + " History",
          moment(day1).format("dddd, DD MMMM YYYY ") + " Forecasting",
        ],
  ]

  const getLegendSelected = [
    layer?.layer2
      ? {
          [layer?.layer1]: line1,
          [layer?.layer1 + " dashed"]: line2,
          [layer?.layer2]: line3,
          [layer?.layer2 + " dashed"]: line4,
        }
      : {
          [moment(day1).format("dddd, DD MMMM YYYY ") + " History"]: line1,
          [moment(day1).format("dddd, DD MMMM YYYY ") + " Forecasting"]: line2,
        },
  ]

  const data = {
    tooltip: {
      trigger: "axis",
      formatter: (a) => {
        const array1 = a[1]?.seriesName.split(" ")
        const array2 = a[3]?.seriesName.split(" ")
        if (array2) {
          if (array2[array2.length - 1] === "dashed") {
            return `<b>${a[0].seriesName
              .replace(" History", "")
              .replace(
                " Forecasting",
                ""
              )}</b><br/>(*g per passenger per trip)<br/><br/><b>Selected:<br/><Image
              src="/icons/circlepurple.svg"
                alt="/icons/circlepurple.svg"
                width={15}
                height={15}
                style="margin-right: 5px;"
                />${layer?.layer1}: CO&#178; ${a[0].value}g
                <br/><Image
              src="/icons/circleblue.svg"
                alt="/icons/circlepurple.svg"
                width={15}
                height={15}
                style="margin-right: 5px;"
                />${layer?.layer2}: CO&#178; ${a[2].value}g</b>`
          }
        } else if (array1) {
          if (array1[array1.length - 1] === "dashed") {
            return `<b>${a[0].seriesName
              .replace(" History", "")
              .replace(
                " Forecasting",
                ""
              )}</b><br/>(*g per passenger per trip)<br/><br/><b>Selected:<br/><Image
              src="/icons/circlepurpledashed.svg"
                alt="/icons/circlepurple.svg"
                width={15}
                height={15}
                style="margin-right: 5px;"
                />${layer?.layer1}: CO&#178; ${a[0].value}g
                <br/><Image
              src="/icons/circlebluedashed.svg"
                alt="/icons/circlepurple.svg"
                width={15}
                height={15}
                style="margin-right: 5px;"
                />${layer?.layer2}: CO&#178; ${a[1].value}g</b>`
          } else {
            return `<b>${a[0].seriesName
              .replace(" History", "")
              .replace(
                " Forecasting",
                ""
              )}</b><br/>(*g per passenger per trip)<br/><br/><b>Selected:<br/><Image
              src="/icons/circlepurple.svg"
                alt="/icons/circlepurple.svg"
                width={15}
                height={15}
                style="margin-right: 5px;"
                />CO&#178; ${a[0].value}g</b>`
          }
        } else {
          return `<b>${a[0].seriesName
            .replace(" History", "")
            .replace(
              " Forecasting",
              ""
            )}</b><br/>(*g per passenger per trip)<br/><br/><b>Selected:<br/><Image
            src="/icons/circlepurple.svg"
              alt="/icons/circlepurple.svg"
              width={15}
              height={15}
              style="margin-right: 5px;"
              />CO&#178; ${a[0].value}g</b>`
        }
      },
    },
    legend: {
      data: getLegend[0],
      show: false,
      icon: "circle",
      selected: getLegendSelected[0],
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
      data: getData1 ? getData1.xAxis : ["null"],
    },
    yAxis: {
      type: "value",
    },
    series: getSeries[0],
  }

  return data
}
