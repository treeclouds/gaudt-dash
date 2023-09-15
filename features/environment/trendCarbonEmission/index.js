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
import { Charting } from "./charting"
import Image from "next/image"

const option = (
  day1,
  getData1,
  compared,
  day2,
  getData2,
  layer,
  line1,
  line2,
  line3,
  line4,
  setAvail
) => {
  const getSeries = [
    layer?.layer2 !== undefined
      ? compared
        ? [
            {
              name: layer?.layer1,
              type: "line",
              data: getData1 ? getData1.yAxis1 : ["null"],
              showSymbol: false,

              smooth: true,
              lineStyle: {
                color: "#625ADF",
              },
            },
            {
              name: layer?.layer1 + " dashed",
              type: "line",
              data: getData1 ? getData1.yAxis1 : ["null"],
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

              smooth: true,
              lineStyle: {
                color: "#64B6E1",
              },
            },
            {
              name: layer?.layer2 + " dashed",
              type: "line",
              data: getData2 ? getData2.yAxis1 : ["null"],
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
              name: layer?.layer1,
              type: "line",
              data: layer?.layer1
                ? getData1
                  ? getData1.yAxis1
                  : ["null"]
                : ["null"],
              showSymbol: false,

              smooth: true,
              lineStyle: {
                color: "#525ADF",
              },
            },
            {
              name: layer?.layer2,
              type: "line",
              data: layer?.layer2
                ? getData2
                  ? getData2.yAxis1
                  : ["null"]
                : ["null"],
              showSymbol: false,

              smooth: true,
              lineStyle: {
                color: "#64B6E1",
              },
            },
          ]
      : compared
      ? [
          {
            name: day1,
            type: "line",
            data: getData1 ? getData1.yAxis1 : ["null"],
            showSymbol: false,

            smooth: true,
            lineStyle: {
              color: "#625ADF",
            },
          },
          {
            name: day2 + " compared",
            type: "line",
            data: getData1 ? getData1.yAxis1 : ["null"],
            showSymbol: false,

            smooth: true,
            lineStyle: {
              type: "dashed",
              color: "#625ADF",
            },
          },
        ]
      : [
          {
            name: day1,
            type: "line",
            data: getData1 ? getData1.yAxis1 : ["null"],
            showSymbol: false,

            smooth: true,
            lineStyle: {
              normal: {
                color: "#625ADF",
              },
            },
          },
        ],
  ]
  // setAvail(getSeries)

  const getLegend = [
    layer?.layer2
      ? compared
        ? [
            layer?.layer1,
            layer?.layer1 + " dashed",
            layer?.layer2,
            layer?.layer2 + " dashed",
          ]
        : [layer?.layer1, layer?.layer2]
      : compared
      ? [day1, day2 + " compared"]
      : [day1],
  ]

  const getLegendSelected = [
    layer?.layer2
      ? compared
        ? {
            [layer?.layer1]: line1,
            [layer?.layer1 + " dashed"]: line2,
            [layer?.layer2]: line3,
            [layer?.layer2 + " dashed"]: line4,
          }
        : { [layer?.layer1]: line1, [layer?.layer2]: line3 }
      : compared
      ? { [day1]: line1, [day2 + " compared"]: line2 }
      : { [day1]: line1 },
  ]

  const data = {
    tooltip: {
      trigger: "axis",
      formatter: (a) => {
        function GetTooltip(a) {
          if (a?.length === 1) {
            return `<div style="margin-right:20px;"><b>${a[0].axisValue}</b><br/>(*g per passenger per trip)<br/><br/><b>Selected:<br/></b>
            <div style="display:flex;align-items:center;">
            <Image
            src="/icons/circlepurple.svg"
            alt="/icons/circlepurple.svg"
            width={15}
            height={15}
            style="margin-right: 5px;"
          />${a[0].seriesName}: <b> <span style="visibility: hidden;">t</span>CO&#178; ${a[0].value}g</b></div></div>`
          } else if (
            (a.length === 2) &
            (a[1].seriesName.split(" ")[
              a[1].seriesName.split(" ").length - 1
            ] ===
              "compared")
          ) {
            return `<div style="margin-right:20px;"><b>${
              a[0].axisValue
            }</b><br/>(*g per passenger per trip)<br/><br/><b>Selected:<br/></b>  <div style="display:flex;align-items:center;">
            <Image
            src="/icons/circlepurple.svg"
            alt="/icons/circlepurple.svg"
            width={15}
            height={15}
            style="margin-right: 5px;"
          />${
            a[0].seriesName
          }:  <b> <span style="visibility: hidden;">t</span>CO&#178; ${
              a[0].value
            }g</div></b><br/><b>Compared:<br/></b> <div style="display:flex;align-items:center;">
            <Image
            src="/icons/circlepurpledashed.svg"
            alt="/icons/circlepurpledashed.svg"
            width={15}
            height={15}
            style="margin-right: 5px;"
          />${a[1].seriesName.replace(
            " compared",
            ""
          )}: <span style="visibility: hidden;">t</span><b> CO&#178; ${
              a[1].value
            }g</div></b></div>`
          } else if (a.length === 2) {
            return `<div style="margin-right:20px;"><b>${
              a[0].axisValue
            }</b><br/>(*g per passenger per trip)<br/><br/><b>Selected:<br/></b>
            <div style="display:flex;align-items:center;">
            <Image
            src="/icons/circlepurple.svg"
            alt="/icons/circlepurple.svg"
            width={15}
            height={15}
            style="margin-right: 5px;"
          />${a[0].seriesName.replace(
            " dashed",
            ""
          )}:<b> <span style="visibility: hidden;">t</span>CO&#178; ${
              a[0].value
            }g</b></div><div style="display:flex;align-items:center;">
          <Image
          src="/icons/circleblue.svg"
          alt="/icons/circleblue.svg"
          width={15}
          height={15}
          style="margin-right: 5px;"
        />${a[1].seriesName.replace(
          " dashed",
          ""
        )}:<b> <span style="visibility: hidden;">t</span>CO&#178; ${
              a[1].value
            }g</b></div></div>`
          } else if (a.length === 3) {
            console.log(
              a[0].seriesName.split(" ")[a[0].seriesName.split(" ").length - 1]
            )
            if (
              a[0].seriesName.split(" ")[
                a[0].seriesName.split(" ").length - 1
              ] === "dashed"
            ) {
              console.log(a)
              return `<div style="margin-right:20px;"><b>${
                a[0].axisValue
              }</b><br/>(*g per passenger per trip)<br/><br/><b>Selected:<br/><div style="display:flex;align-items:center;">
            <Image
            src="/icons/circleblue.svg"
            alt="/icons/circleblue.svg"
            width={15}
            height={15}
            style="margin-right: 5px;"
          /></b>${a[1].seriesName.replace(
            " dashed",
            ""
          )}:<b> <span style="visibility: hidden;">t</span>CO&#178; ${
                a[1].value
              }g</b></b></div><br/><b>Compared:<br/></b>
              <div style="display:flex;align-items:center;">
              <Image
              src="/icons/circlepurpledashed.svg"
              alt="/icons/circlepurpledashed.svg"
              width={15}
              height={15}
              style="margin-right: 5px;"
            />${a[0].seriesName.replace(
              " dashed",
              ""
            )}:<b><span style="visibility: hidden;">t</span> CO&#178; ${
                a[0].value
              }g</b></div><div style="display:flex;align-items:center;">
              <Image
              src="/icons/circlebluedashed.svg"
              alt="/icons/circlebluedashed.svg"
              width={15}
              height={15}
              style="margin-right: 5px;"
            />${a[2].seriesName.replace(
              " dashed",
              ""
            )}:<b><span style="visibility: hidden;">t</span> CO&#178; ${
                a[2].value
              }g</b></div></div>`
            }
            return "tes"
          } else if (a.length === 4) {
            return `<div style="margin-right:20px;"><b>${
              a[0].axisValue
            }</b><br/>(*g per passenger per trip)<br/><br/><b>Selected:<br/><div style="display:flex;align-items:center;">
            <Image
            src="/icons/circlepurple.svg"
            alt="/icons/circlepurple.svg"
            width={15}
            height={15}
            style="margin-right: 5px;"
          /></b>${a[0].seriesName.replace(
            " dashed",
            ""
          )}:<b><span style="visibility: hidden;">t</span> CO&#178; ${
              a[0].value
            }g</div><div style="display:flex;align-items:center;">
          <Image
          src="/icons/circleblue.svg"
          alt="/icons/circleblue.svg"
          width={15}
          height={15}
          style="margin-right: 5px;"
        /></b>${a[2].seriesName.replace(
          " dashed",
          ""
        )}:<b> <span style="visibility: hidden;">t</span>CO&#178; ${
              a[2].value
            }g</b></b></div><br/><b>Compared:<br/></b>
            <div style="display:flex;align-items:center;">
            <Image
            src="/icons/circlepurpledashed.svg"
            alt="/icons/circlepurpledashed.svg"
            width={15}
            height={15}
            style="margin-right: 5px;"
          />${a[1].seriesName.replace(
            " dashed",
            ""
          )}:<b><span style="visibility: hidden;">t</span> CO&#178; ${
              a[1].value
            }g</b></div><div style="display:flex;align-items:center;">
            <Image
            src="/icons/circlebluedashed.svg"
            alt="/icons/circlebluedashed.svg"
            width={15}
            height={15}
            style="margin-right: 5px;"
          />${a[3].seriesName.replace(
            " dashed",
            ""
          )}:<b><span style="visibility: hidden;">t</span> CO&#178; ${
              a[3].value
            }g</b></div></div>`
          }
        }
        return `${GetTooltip(a)}`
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

const TrendCarbonEmission = ({ layer1, layer2, isCompareSummary }) => {
  const listFilter = ["Hourly", "Daily", "Monthly"]
  // const [comparison, setComparison] = useState()
  const [filter, setfilter] = useState(0)
  const [comparison, setComparison] = useState()

  // Use this state to change and get Date Range!
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndate] = useState("")
  const [day1, setDay1] = useState()
  const [selectedWeekly, setSelectedWeekly] = useState()
  const [selectYear, setSelectedYear] = useState()
  const [day2, setDay2] = useState()
  const [selectedWeekly2, setSelectedWeekly2] = useState()
  const [selectYear2, setSelectedYear2] = useState()
  const [totalData1, setTotalData1] = useState()
  const [totalData2, setTotalData2] = useState()
  const [getoption, setgetoption] = useState()
  const [isData1, SetisData1] = useState(true)
  const [isData2, SetisData2] = useState(true)
  const [avail, setAvail] = useState()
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

  function handleDailyPicker1() {}

  function handleDailyPicker2() {
    setIsCompare({ compare: true, showCompareDate: true })
  }

  function handleYear() {}
  function handleYear2() {
    setIsCompare({ compare: true, showCompareDate: true })
  }
  function handleWeek() {
    setIsCompare({ compare: true, showCompareDate: true })
  }

  function handleWeek2() {
    setIsCompare({ compare: true, showCompareDate: true })
  }

  async function getData1(params) {
    try {
      const data = await fetch(
        `https://api-dev.gaudt.com/tcnf/getdata?location=${params.layer.replace(
          " ",
          "%20"
        )}&direction=all&starttime=2023-01-01%2000:00:00%2B07:00&endtime=2023-01-31%2023:59:59%2B07:00&type=co2e&period=${params.period.replace(
          "i",
          "y"
        )}`
      )

      const res = await data.json()
      const data1 = {
        xAxis: res.dataset.source
          .map((a, i) =>
            a[0].slice(11, 13)
              ? listFilter[filter] === "Hourly"
                ? convertToAMPM(a[0].slice(11, 13))
                : `Day ${i}`
              : "null"
          )
          .slice(1),
        yAxis1: res.dataset.source.map((a) => a[3]).slice(1),
      }

      if (data1.yAxis1.length < 1) {
        SetisData1(false)
      } else {
        SetisData1(true)
      }
      setTotalData1(data1)
    } catch (error) {
      console.log("error di trend carbon emission", error)
    }
  }

  async function getData2(params) {
    try {
      const data = await fetch(
        `https://api-dev.gaudt.com/tcnf/getdata?location=${params.layer.replace(
          " ",
          "%20"
        )}&direction=all&starttime=2023-01-01%2000:00:00%2B07:00&endtime=2023-01-31%2023:59:59%2B07:00&type=co2e&period=${params.period.replace(
          "i",
          "y"
        )}`
      )

      const res = await data.json()
      const data2 = {
        xAxis: res.dataset.source
          .map((a, i) =>
            a[0].slice(11, 13)
              ? listFilter[filter] === "Hourly"
                ? convertToAMPM(a[0].slice(11, 13))
                : `Day ${i}`
              : "null"
          )
          .slice(1),
        yAxis1: res.dataset.source.map((a) => a[3]).slice(1),
      }

      if (data2.yAxis1.length < 1) {
        SetisData2(false)
      } else {
        SetisData2(true)
      }
      setTotalData2(data2)
    } catch (error) {
      console.log("error di trend carbon emission 2", error)
    }
  }
  useEffect(() => {
    console.log(layer2)
    if (layer1) {
      getData1({
        layer: layer1,
        period: listFilter[filter].split("ly")[0].toLowerCase(),
      })
    } else {
      setTotalData1()
    }

    if (layer2) {
      getData2({
        layer: layer2,
        period: listFilter[filter].split("ly")[0].toLowerCase(),
      })
    } else {
      setTotalData2()
    }
    // console.log(layer2)
  }, [layer1, layer2, filter, line1, line2, line3])

  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.filterBox}`}>
        <div className={`${styles.filter}`}>
          <SwitchButton items={listFilter} pos={filter} setPos={setfilter} />
        </div>
        {filter === 0 ? (
          <>
            <div className={`${styles.dateRangeBox}`}>
              <DailyDatePicker
                value={day1}
                setValue={setDay1}
                handleApply={handleDailyPicker1}
              />
            </div>
            <div className={`${styles.dateRangeBox}`}>
              <DailyDatePicker
                value={day2}
                setValue={setDay2}
                handleApply={handleDailyPicker2}
                isCompare={isCompare}
              />
            </div>
          </>
        ) : filter === 1 ? (
          <>
            <div className={`${styles.dateRangeBox}`}>
              <WeeklyDatePicker
                value={selectedWeekly}
                setValue={setSelectedWeekly}
                handleApply={handleWeek}
              />
            </div>
            <div className={`${styles.dateRangeBox}`}>
              <WeeklyDatePicker
                value={selectedWeekly2}
                setValue={setSelectedWeekly2}
                handleApply={handleWeek2}
                isCompare={isCompare}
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
                value={selectYear2}
                setValue={setSelectedYear2}
                handleApply={handleYear2}
                isCompare={isCompare}
              />
            </div>
          </>
        )}
      </div>
      <div style={{ display: "flex" }}>
        <div
          style={{
            display: !isData1 || !isData2 ? "initial" : "none",
            padding: "10px 14px 10px 14px",
            border: "1px dashed #DC6803",
            color: "#DC6803",
            borderRadius: 6,
            backgroundColor: "#FFFCF5",
          }}
        >
          Data not available for <b>selected range date</b> in this area. Please
          select another date or area.
        </div>
      </div>
      <div className={`${styles.chartBox}`}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          {layer1 ? (
            totalData2 ? (
              isCompare?.showCompareDate ? (
                <>
                  <span style={{ fontWeight: "bolder" }}> Selected:</span>
                  <div style={{ width: "10px" }} />
                  <div style={{ color: isData1 ? "" : "#DC6803" }}>
                    <Legend
                      svg={`circlepurple`}
                      line={line1}
                      setLine={setLine1}
                      label={layer1}
                    />
                  </div>
                  <div style={{ width: "10px" }} />{" "}
                  <div style={{ color: isData2 ? "" : "#DC6803" }}>
                    <Legend
                      svg={`circleblue`}
                      line={line3}
                      setLine={setLine3}
                      label={layer2}
                    />
                  </div>
                  <div style={{ width: "10px" }} />|
                  <div style={{ width: "10px" }} />
                  <span style={{ fontWeight: "bolder" }}> Compared:</span>
                  <div style={{ width: "10px" }} />
                  <Legend
                    svg={`circlepurpledashed`}
                    line={line2}
                    setLine={setLine2}
                    label={layer1}
                  />
                  <div style={{ width: "10px" }} />
                  <Legend
                    svg={`circlebluedashed`}
                    line={line4}
                    setLine={setLine4}
                    label={layer2}
                  />
                </>
              ) : (
                <>
                  <div style={{ color: isData1 ? "" : "#DC6803" }}>
                    <Legend
                      svg={`circlepurple`}
                      line={line1}
                      setLine={setLine1}
                      label={layer1}
                    />
                  </div>
                  <div style={{ width: "10px" }} />
                  <div style={{ color: isData2 ? "" : "#DC6803" }}>
                    <Legend
                      svg={`circleblue`}
                      line={line3}
                      setLine={setLine3}
                      label={layer2}
                    />
                  </div>
                </>
              )
            ) : isCompare?.showCompareDate ? (
              <>
                <span style={{ fontWeight: "bolder" }}> Selected:</span>
                <div style={{ width: "10px" }} />
                <div style={{ color: isData1 ? "" : "#DC6803" }}>
                  <Legend
                    svg={`circlepurple`}
                    line={line1}
                    setLine={setLine1}
                    label={
                      listFilter[filter] === "Hourly"
                        ? day1
                          ? day1.format("DD MM YYYY")
                          : new DateObject().format("DD MM YYYY")
                        : listFilter[filter] === "Daily"
                        ? `${
                            !selectedWeekly
                              ? "week data"
                              : selectedWeekly[0].format("DD MMM YYYY")
                          } - ${
                            !selectedWeekly
                              ? "week data"
                              : selectedWeekly[1].format("DD MMM YYYY")
                          }`
                        : selectYear
                        ? selectYear.format("YYYY")
                        : new DateObject().format("YYYY")
                    }
                  />
                </div>
                <div style={{ width: "10px" }} />|
                <div style={{ width: "10px" }} />
                <span style={{ fontWeight: "bolder" }}> Compared:</span>
                <div style={{ width: "10px" }} />
                <Legend
                  svg={`circlepurpledashed`}
                  line={line2}
                  setLine={setLine2}
                  label={
                    listFilter[filter] === "Hourly"
                      ? day2
                        ? day2.format("DD MM YYYY")
                        : new DateObject().format("DD MM YYYY")
                      : listFilter[filter] === "Daily"
                      ? `${
                          !selectedWeekly2
                            ? "week data"
                            : selectedWeekly2[0].format("DD MMM YYYY")
                        } - ${
                          !selectedWeekly2
                            ? "week data"
                            : selectedWeekly2[1].format("DD MMM YYYY")
                        }`
                      : selectYear2
                      ? selectYear2.format("YYYY")
                      : new DateObject().format("YYYY")
                  }
                />
              </>
            ) : (
              <div style={{ color: isData1 ? "" : "#DC6803" }}>
                <Legend
                  svg={`circlepurple`}
                  line={line1}
                  setLine={setLine1}
                  label={
                    listFilter[filter] === "Hourly"
                      ? day1
                        ? day1.format("DD MM YYYY")
                        : new DateObject().format("DD MM YYYY")
                      : listFilter[filter] === "Daily"
                      ? `${
                          !selectedWeekly
                            ? "week data"
                            : selectedWeekly[0].format("DD MMM YYYY")
                        } - ${
                          !selectedWeekly
                            ? "week data"
                            : selectedWeekly[1].format("DD MMM YYYY")
                        }`
                      : selectYear
                      ? selectYear.format("YYYY")
                      : new DateObject().format("YYYY")
                  }
                />
              </div>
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
                  ? isCompare?.showCompareDate
                    ? option(
                        listFilter[filter] === "Hourly"
                          ? day1
                            ? day1.format("DD MM YYYY")
                            : new DateObject().format("DD MM YYYY")
                          : `${
                              !selectedWeekly
                                ? "week data"
                                : selectedWeekly[0].format("DD MMM YYYY")
                            } - ${
                              !selectedWeekly
                                ? "week data"
                                : selectedWeekly[0].format("DD MMM YYYY")
                            }`,
                        totalData1,
                        true,
                        day2 ? day2.format("DD MM YYYY") : "",
                        totalData2,
                        { layer1: layer1, layer2: layer2 },
                        line1,
                        line2,
                        line3,
                        line4
                        // setAvail
                      )
                    : option(
                        listFilter[filter] === "Hourly"
                          ? day1
                            ? day1.format("DD MM YYYY")
                            : new DateObject().format("DD MM YYYY")
                          : `${
                              !selectedWeekly
                                ? "week data"
                                : selectedWeekly[0].format("DD MMM YYYY")
                            } - ${
                              !selectedWeekly
                                ? "week data"
                                : selectedWeekly[0].format("DD MMM YYYY")
                            }`,
                        totalData1,
                        undefined,
                        undefined,
                        totalData2,
                        { layer1: layer1, layer2: layer2 },
                        line1,
                        undefined,
                        line3,
                        undefined
                        // setAvail
                      )
                  : isCompare?.showCompareDate
                  ? option(
                      listFilter[filter] === "Hourly"
                        ? day1
                          ? day1.format("DD MM YYYY")
                          : new DateObject().format("DD MM YYYY")
                        : `${
                            !selectedWeekly
                              ? "week data"
                              : selectedWeekly[0].format("DD MMM YYYY")
                          } - ${
                            !selectedWeekly
                              ? "week data"
                              : selectedWeekly[0].format("DD MMM YYYY")
                          }`,
                      totalData1,
                      true,
                      day2 ? day2.format("DD MM YYYY") : "",
                      undefined,
                      undefined,
                      line1,
                      line2,
                      undefined,
                      undefined
                      // setAvail
                    )
                  : option(
                      listFilter[filter] === "Hourly"
                        ? day1
                          ? day1.format("DD MM YYYY")
                          : new DateObject().format("DD MM YYYY")
                        : `${
                            !selectedWeekly
                              ? "week data"
                              : selectedWeekly[0].format("DD MMM YYYY")
                          } - ${
                            !selectedWeekly
                              ? "week data"
                              : selectedWeekly[0].format("DD MMM YYYY")
                          }`,
                      totalData1,
                      undefined,
                      undefined,
                      undefined,
                      undefined,
                      line1,
                      undefined,
                      undefined,
                      undefined
                      // setAvail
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

export default TrendCarbonEmission

function Legend({ line, setLine, label, svg, isData }) {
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
