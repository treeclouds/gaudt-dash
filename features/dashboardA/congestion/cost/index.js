import React, { useEffect, useRef, useState } from "react"
import ReactEcharts from "echarts-for-react"
import { data2, getData, options } from "../../../../dummy/optionsB"
import Image from "next/image"
import { DateRangePicker } from "../../../../components/inputs/dateRange"

import styles from "./cost.module.css"
import SwitchButton from "../../../../components/inputs/switchButton"
import { DateRangePicker2 } from "../../../../components/inputs/dateRange2"
import YearlyDatePicker from "../../../../components/daterange/yearly"
import WeeklyDatePicker from "../../../../components/daterange/weekly"
import { getEchartsDummy, volumeData } from "../../../../api"

export const Cost = ({
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  ComparedstartDate,
  setComparedStartDate,
  ComparedendDate,
  setComparedEndDate,
  CongestionData,
  setCongestionData,
  ComparedCongestionData,
  setComparedCongestionData,
  isCompare,
  setIsCompare,
  costPos,
  setCostPos,
}) => {
  const [count, setCount] = useState(0)
  const [comparison, setComparison] = useState([])
  // TODO: change validation compare with the API data
  const filter = ["Monthly", "Yearly"]
  const [option, setOption] = useState(options)

  function handleDailyPicker() {
    console.log("Tes")
    console.log(day.calendar)
    try {
      const con = filter[costPos].split("ly")[0].toLowerCase()
      async function getData() {
        const data = await Promise.all([
          getEchartsDummy("vol", con),
          getEchartsDummy("speed", con),
          getEchartsDummy("cost", con),
          volumeData("vol", con),
        ])
        console.log(data)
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

  const showHideValue = (key) => {
    console.log(key)
    console.log(option.series)
    setOption((prevData) => ({
      ...prevData,
      legend: {
        ...prevData.legend,
        selected: {
          ...prevData.legend.selected,
          [key]: !option.legend.selected[key],
        },
      },
    }))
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
  useEffect(() => {
    if (!startDate & !endDate) {
      setIsCompare(false)
      console.log("fill the date range first")
    }

    if (CongestionData) {
      if (startDate & endDate) {
        setOption({
          ...options,
          xAxis: {
            ...options.xAxis,
            data:
              filter[costPos] === "Monthly"
                ? CongestionData.cost[0].map((a) => {
                    const date = new Date(a)
                    const options = { month: "long" }
                    const dayName = date.toLocaleDateString("en-US", options)
                    return dayName.slice(0, 3)
                  })
                : CongestionData.cost[0].map((a) => {
                    const date = new Date(a)
                    const options = { year: "numeric" }
                    const dayName = date.toLocaleDateString("en-US", options)
                    return dayName.slice(0, 3)
                  }),
          },
        })

        const newData = option.series.map((serie) => ({
          ...serie,
          data: CongestionData.cost[1][serie.name],
        }))
        setOption((prevData) => ({
          ...prevData,
          series: newData,
        }))
      } else {
        setOption((prevOption) => ({
          ...options,
          xAxis: {
            ...options.xAxis,
            data: ["0"],
          },
        }))

        const newData = option.series.map((serie) => ({
          ...serie,
          data: [0],
        }))
        setOption((prevData) => ({
          ...prevData,
          series: newData,
        }))
      }
    } else {
      setOption((prevOption) => ({
        ...options,
        xAxis: {
          ...options.xAxis,
          data: ["0"],
        },
      }))

      const newData = option.series.map((serie) => ({
        ...serie,
        data: [0],
      }))
      setOption((prevData) => ({
        ...prevData,
        series: newData,
      }))
    }
    if (isCompare === true) {
      console.log(ComparedstartDate, ComparedendDate)
      if (ComparedstartDate & ComparedendDate) {
        if (ComparedCongestionData) {
          addComparisonValue()
        }
        console.log("tes", option)
      } else {
        removeComparisonValue()
      }
    }
  }, [
    CongestionData,
    costPos,
    ComparedCongestionData,
    isCompare,
    startDate,
    endDate,
    ComparedstartDate,
    ComparedendDate,
  ])

  const addComparisonValue = () => {
    const data = ["Inbound", "Outbound", "Combine"]
    const newOption = {
      ...options,
      xAxis: {
        ...options.xAxis,
        data:
          filter[costPos] === "Hourly"
            ? CongestionData.cost[0].map((a) => {
                return convertToAMPM(a.slice(11, 13))
              })
            : filter[costPos] === "Weekly"
            ? CongestionData.cost[0].map((a) => {
                const date = new Date(a)
                const options = { weekday: "long" }
                const dayName = date.toLocaleDateString("en-US", options)
                return dayName.slice(0, 3)
              })
            : CongestionData.cost[0].map((a) => {
                const date = new Date(a)
                const options = { month: "long" }
                const dayName = date.toLocaleDateString("en-US", options)
                return dayName.slice(0, 3)
              }),
      },
    }
    console.log(newOption)
    // console.log(ComparedCongestionData.cost[1])
    // console.log(newOption)
    const tryData = {
      ...newOption,
      legend: {
        data: [
          `Inbound`,
          `Outbound`,
          `Combine`,
          `Inbound_1`,
          `Outbound_1`,
          `Combine_1`,
        ],
        selected: {
          Inbound: true,
          Outbound: true,
          Combine: true,
          Inbound_1: true,
          Outbound_1: true,
          Combine_1: true,
        },
        show: false,
      },
      series: [
        ...newOption.series,
        {
          name: `Inbound_1`,
          areaStyle: {
            opacity: 0.1,
            color: "#625ADF",
          },
          data: ComparedCongestionData.cost[1]["Inbound"],
          type: "line",
          smooth: true,
          showSymbol: false,
          lineStyle: {
            normal: {
              type: "dashed",
              color: "#625ADF",
            },
          },
        },
        {
          name: `Outbound_1`,
          areaStyle: {
            opacity: 0.1,
            color: "#7ACAF4",
          },
          data: ComparedCongestionData.cost[1]["Outbound"],
          type: "line",
          smooth: true,
          showSymbol: false,
          lineStyle: {
            normal: {
              type: "dashed",
              color: "#7ACAF4",
            },
          },
        },
        {
          name: `Combine_1`,
          areaStyle: {
            opacity: 0.1,
            color: "#FDB022",
          },
          data: ComparedCongestionData.cost[1]["Combine"],
          type: "line",
          smooth: true,
          showSymbol: false,
          lineStyle: {
            normal: {
              type: "dashed",
              color: "#FDB022",
            },
          },
        },
      ],
    }
    // console.log(tryData)
    setOption(tryData)
  }

  const removeComparisonValue = () => {
    const data = [`Inbound_1`, `Outbound_1`, `Combine_1`]
    const newOption = option
    console.log("removed", option)
    data.map((getItem) => {
      setOption((prevData) => ({
        ...prevData,
        legend: {
          ...prevData.legend,
          data: [...prevData.legend.data.filter((get) => get !== getItem)],
          selected: {
            ...prevData.legend.selected,
            [getItem]: false,
          },
        },
        series: newOption.series
          .filter((a) => a.name !== "Inbound_1")
          .filter((a) => a.name !== "Outbound_1")
          .filter((a) => a.name !== "Combine_1"),
      }))
    })
  }

  const groupByUnderscore = (arr) => {
    const result = {}

    arr.forEach((item) => {
      const parts = item.split("_")
      const index = parts[1] || 0

      if (!result[`group${index}`]) {
        result[`group${index}`] = []
      }

      result[`group${index}`].push(item)
    })
    return result
  }
  return (
    <div className="mx-4">
      <div className="d-flex mt-4 n border rounded-pill ">
        <SwitchButton items={filter} pos={costPos} setPos={setCostPos} />
      </div>
      <div className="mt-4 ">
        <div style={{ position: "relative" }}>
          {costPos === 0 ? (
            <>
              <span className="text-dark fw-bolder ">Select Date</span>
              <div
                style={{
                  position: "relative",
                  height: "48px",
                  marginTop: "8px",
                }}
              >
                {/* <WeeklyDatePicker /> */}
                <DateRangePicker
                  startDate={startDate}
                  setStartDate={setStartDate}
                  endDate={endDate}
                  setEndDate={setEndDate}
                  CongestionData={CongestionData}
                  setCongestionData={setCongestionData}
                  condition={filter[costPos]}
                  based={true}
                />
              </div>
            </>
          ) : (
            <>
              <span className="text-dark fw-bolder ">Select Date Range</span>
              <div
                style={{
                  position: "relative",
                  height: "48px",
                  marginTop: "8px",
                }}
              >
                <YearlyDatePicker />
              </div>
            </>
          )}
        </div>

        {isCompare === false ? (
          <span className="text-secondary " style={{ fontSize: 12 }}>
            Add Comparison?{" "}
            <a href="#">
              <span
                className="fw-bolder "
                style={{ color: "#625ADF" }}
                onClick={() => {
                  // addComparisonValue()
                  setComparison((prevComparison) => [
                    ...prevComparison,
                    `Compare_${
                      comparison[comparison.length - 1] != undefined
                        ? parseInt(
                            comparison[comparison.length - 1].split("_")[1]
                          ) + 1
                        : 1
                    }`,
                  ])
                  setCount(count + 1)
                  setIsCompare(true)
                }}
              >
                Compare
              </span>
            </a>
          </span>
        ) : (
          <></>
        )}
      </div>
      {isCompare ? (
        <div className=" mt-4">
          <span className="text-dark fw-bolder">Compared Date Range</span>
          <div style={{ position: "relative" }}>
            <DateRangePicker2
              ComparedstartDate={ComparedstartDate}
              setComparedStartDate={setComparedStartDate}
              ComparedendDate={ComparedendDate}
              setComparedEndDate={setComparedEndDate}
              ComparedCongestionData={ComparedCongestionData}
              setComparedCongestionData={setComparedCongestionData}
              condition={filter[speedPos]}
              // based={false}
            />
          </div>

          <a href="#">
            <span
              className="fw-bolder "
              style={{ color: "#625ADF" }}
              onClick={() => {
                removeComparisonValue()
                setIsCompare(false)
                setComparedStartDate()
                setComparedEndDate()
              }}
            >
              Remove Comparison
            </span>
          </a>
        </div>
      ) : (
        <></>
      )}
      <div className={`${styles.chartContainer}`}>
        <div className={`${styles.legend}`}>
          <div className={`${styles.basedLegend}`}>
            <div
              className={`${styles.labelLegend}`}
              style={{ paddingRight: "16px" }}
            >
              Based:{" "}
            </div>
            <div className={`${styles.legendImage}`}>
              <div className={`${styles.lebelImage}`}>
                <div className={`${styles.icon}`}>
                  <Image
                    alt="/icons/circlepurple.svg"
                    src={"/icons/circlepurple.svg"}
                    width={12}
                    height={12}
                  />
                </div>
                <div className={`${styles.text}`}>Inbound</div>
              </div>
            </div>
            <div className={`${styles.legendImage}`}>
              <div className={`${styles.lebelImage}`}>
                <div className={`${styles.icon}`}>
                  <Image
                    alt="/icons/circleblue.svg"
                    src={"/icons/circleblue.svg"}
                    width={12}
                    height={12}
                  />
                </div>
                <div className={`${styles.text}`}>Outbond</div>
              </div>
            </div>
            <div className={`${styles.legendImage}`}>
              <div className={`${styles.lebelImage}`}>
                <div className={`${styles.icon}`}>
                  <Image
                    alt="/icons/circleyellow.svg"
                    src={"/icons/circleyellow.svg"}
                    width={12}
                    height={12}
                  />
                </div>
                <div className={`${styles.text}`}>Combine</div>
              </div>
            </div>
          </div>

          {isCompare ? (
            <div className={`${styles.basedLegend}`}>
              <div className={`${styles.labelLegend}`}>Compare: </div>
              <div className={`${styles.legendImage}`}>
                <div className={`${styles.lebelImage}`}>
                  <div className={`${styles.icon}`}>
                    <Image
                      alt="/icons/circlepurple.svg"
                      src={"/icons/circlepurple.svg"}
                      width={12}
                      height={12}
                    />
                  </div>
                  <div className={`${styles.text}`}>Outbond</div>
                </div>
              </div>
              <div className={`${styles.legendImage}`}>
                <div className={`${styles.lebelImage}`}>
                  <div className={`${styles.icon}`}>
                    <Image
                      alt="/icons/circleblue.svg"
                      src={"/icons/circleblue.svg"}
                      width={12}
                      height={12}
                    />
                  </div>
                  <div className={`${styles.text}`}>Inbound</div>
                </div>
              </div>
              <div className={`${styles.legendImage}`}>
                <div className={`${styles.lebelImage}`}>
                  <div className={`${styles.icon}`}>
                    <Image
                      alt="/icons/circleyellow.svg"
                      src={"/icons/circleyellow.svg"}
                      width={12}
                      height={12}
                    />
                  </div>
                  <div className={`${styles.text}`}>Combine</div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
        <div className={`${styles.chart}`}>
          <ReactEcharts
            style={{ margin: 0, padding: 0, width: "100%", height: "100%" }}
            option={option}
          />
        </div>
      </div>
    </div>
  )
}
