import React, { useEffect, useRef, useState } from "react"
import ReactEcharts from "echarts-for-react"
import { data2, getData, options } from "../../../../dummy/optionsA"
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
  const [option, setOption] = useState(options("cost"))
  const [day, setDay] = useState()
  const [selectYear, setSelectedYear] = useState()
  const [selectYear2, setSelectedYear2] = useState()

  function handleYear() {
    console.log("tes")
  }

  function handleDailyPicker() {
    try {
      const con = filter[costPos].split("ly")[0].toLowerCase()
      async function getData() {
        const data = await Promise.all([
          getEchartsDummy("vol", con),
          getEchartsDummy("cost", con),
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
    } catch (error) {}
  }

  const showHideValue = (key) => {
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
    async function getData() {
      try {
        const res = await fetch(
          filter[costPos] === "Hourly"
            ? "https://api-dev.gaudt.com/tcnf/getdata?location=Balikpapan&direction=all&starttime=2023-02-01%2012:00:00%2B07:00&endtime=2023-02-03%2010:35:20%2B07:00&type=vol&period=hour&voltype=smp&average=median"
            : filter[costPos] === "Weekly"
            ? "https://api-dev.gaudt.com/tcnf/getdata?location=Balikpapan&direction=all&starttime=2023-02-01%2012:00:00%2B07:00&endtime=2023-02-03%2010:35:20%2B07:00&type=vol&period=week&voltype=smp&average=median"
            : "https://api-dev.gaudt.com/tcnf/getdata?location=Balikpapan&direction=all&starttime=2023-02-01%2012:00:00%2B07:00&endtime=2023-02-03%2010:35:20%2B07:00&type=vol&period=month&voltype=smp&average=median"
        )
        const data = await res.json()
        const xAxis = data.dataset.source.slice(1).map((a) => a[1])
        const inbound = data.dataset.source.slice(1).map((a) => a[2])
        const outbound = data.dataset.source.slice(1).map((a) => a[3])
        const total = data.dataset.source.slice(1).map((a) => a[4])
        addValueOnly2({
          xAxis,
          inbound,
          outbound,
          total,
        })
      } catch (error) {
        console.log(error)
      }
    }
    if (isCompare === true) {
      addComparisonValue()
    } else {
      removeComparisonValue()
      // addValueOnly()
      getData()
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
    day,
  ])

  const addValueOnly = () => {
    const newOption = {
      ...options("cost"),
      xAxis: {
        ...options("cost").xAxis,
        data:
          filter[costPos] === "Hourly"
            ? CongestionData.cost[0].map((a) => {
                return convertToAMPM(a.slice(11, 13))
              })
            : filter[costPos] === "Weekly"
            ? CongestionData.cost[0].map((a) => {
                const date = new Date(a)
                const optionss = { weekday: "long" }
                const dayName = date.toLocaleDateString("en-US", optionss)
                return dayName.slice(0, 3)
              })
            : CongestionData.cost[0].map((a) => {
                const date = new Date(a)
                const optionss = { month: "long" }
                const dayName = date.toLocaleDateString("en-US", optionss)
                return dayName.slice(0, 3)
              }),
      },
    }

    const tryData = {
      ...newOption,
      legend: {
        data: [`Inbound`, `Outbound`, `Combine`],
        selected: {
          Inbound: true,
          Outbound: true,
          Combine: true,
        },
        show: false,
      },
      series: [
        {
          name: `Inbound`,

          data: CongestionData.cost[1]["Inbound"],
          type: "line",

          smooth: true,
          showSymbol: false,
          lineStyle: {
            normal: {
              color: "#625ADF",
            },
          },
        },
        {
          name: `Outbound`,

          data: CongestionData.cost[1]["Outbound"],
          type: "line",
          smooth: true,
          showSymbol: false,
          lineStyle: {
            normal: {
              color: "#7ACAF4",
            },
          },
        },
        {
          name: `Combine`,

          data: CongestionData.cost[1]["Combine"],
          type: "line",
          smooth: true,
          showSymbol: false,
          lineStyle: {
            normal: {
              color: "#FDB022",
            },
          },
        },
      ],
    }
    setOption(tryData)
  }

  const addValueOnly2 = (speedData) => {
    const newOption = {
      ...options("speed"),
      xAxis: {
        ...options("speed").xAxis,
        data: speedData.xAxis,
      },
    }

    const tryData = {
      ...newOption,
      legend: {
        data: [`Inbound`, `Outbound`, `Combine`],
        selected: {
          Inbound: true,
          Outbound: true,
          Combine: true,
        },
        show: false,
      },
      series: [
        {
          name: `Inbound`,
          data: speedData.inbound,
          type: "line",
          smooth: true,
          showSymbol: false,
          lineStyle: {
            normal: {
              color: "#625ADF",
            },
          },
        },
        {
          name: `Outbound`,
          data: speedData.outbound,
          type: "line",
          smooth: true,
          showSymbol: false,
          lineStyle: {
            normal: {
              color: "#7ACAF4",
            },
          },
        },
        {
          name: `Combine`,

          data: speedData.total,
          type: "line",
          smooth: true,
          showSymbol: false,
          lineStyle: {
            normal: {
              color: "#FDB022",
            },
          },
        },
      ],
    }
    setOption(tryData)
  }
  const addComparisonValue = () => {
    const data = ["Inbound", "Outbound", "Combine"]
    const newOption = {
      ...options("cost"),
      xAxis: {
        ...options("cost").xAxis,
        data:
          filter[costPos] === "Hourly"
            ? CongestionData.cost[0].map((a) => {
                return convertToAMPM(a.slice(11, 13))
              })
            : filter[costPos] === "Weekly"
            ? CongestionData.cost[0].map((a) => {
                const date = new Date(a)
                const optionss = { weekday: "long" }
                const dayName = date.toLocaleDateString("en-US", optionss)
                return dayName.slice(0, 3)
              })
            : CongestionData.cost[0].map((a) => {
                const date = new Date(a)
                const optionss = { month: "long" }
                const dayName = date.toLocaleDateString("en-US", optionss)
                return dayName.slice(0, 3)
              }),
      },
    }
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
          data: ComparedCongestionData?.cost[1]["Inbound"],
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
          data: ComparedCongestionData?.cost[1]["Outbound"],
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
          data: ComparedCongestionData?.cost[1]["Combine"],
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
    setOption(tryData)
  }

  const removeComparisonValue = () => {
    const data = [`Inbound_1`, `Outbound_1`, `Combine_1`]
    const newOption = option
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
              <span className={`${styles.labelDate}`}>Select Year</span>
              <div
                style={{
                  position: "relative",
                  height: "48px",
                  marginTop: "8px",
                }}
              >
                <YearlyDatePicker
                  value={selectYear}
                  setValue={setSelectedYear}
                  handleApply={handleYear}
                />
              </div>
            </>
          ) : (
            <>
              <span className={`${styles.labelDate}`}>Select Year</span>
              <div
                style={{
                  position: "relative",
                  height: "48px",
                  marginTop: "8px",
                }}
              >
                <YearlyDatePicker
                  value={selectYear}
                  setValue={setSelectedYear}
                  handleApply={handleYear}
                />
              </div>
            </>
          )}
        </div>

        {isCompare === false ? (
          <span className="text-secondary " style={{ fontSize: 12 }}>
            Add Comparison?{" "}
            <a href="#">
              <span
                className={`${styles.compare}`}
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
          <span className={`${styles.labelDate}`}>Compared Year</span>
          <div style={{ position: "relative" }}>
            <YearlyDatePicker
              value={selectYear2}
              setValue={setSelectedYear2}
              handleApply={handleYear}
            />
          </div>

          <a href="#">
            <span
              className={`${styles.compare}`}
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
