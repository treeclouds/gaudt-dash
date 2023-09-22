import React, { useEffect, useRef, useState } from "react"
import ReactEcharts from "echarts-for-react"
import { data2, getData, options } from "../../../../dummy/optionsA"
import Image from "next/image"
import { DateRangePicker } from "../../../../components/inputs/dateRange"
import styles from "./speed.module.css"
import { DateRangePicker2 } from "../../../../components/inputs/dateRange2"
import SwitchButton from "../../../../components/inputs/switchButton"
import { DropDown } from "../../../../components/inputs/dropdown"
import DailyDatePicker from "../../../../components/daterange/daily"
import WeeklyDatePicker from "../../../../components/daterange/weekly"
import YearlyDatePicker from "../../../../components/daterange/yearly"
import { getDate2 } from "../../formatDate"
import { getEchartsDummy, volumeData } from "../../../../api"
import { expectedAPI } from "./expectedAPI"
import moment from "moment/moment"

export const Speed = ({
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
  speedPos,
  setSpeedPos,
}) => {
  const [count, setCount] = useState(0)
  const [initialData, setInitialData] = useState()
  const [comparison, setComparison] = useState([])
  const [filterCentral, setFilterCentral] = useState("Average")
  const filter = ["Hourly", "Weekly", "Monthly"]
  const [day, setDay] = useState()
  const [selectedWeekly, setSelectedWeekly] = useState()
  const [selectYear, setSelectedYear] = useState()
  const [day2, setDay2] = useState()
  const [selectedWeekly2, setSelectedWeekly2] = useState()
  const [selectYear2, setSelectedYear2] = useState()
  const [add, setadd] = useState(false)
  const [option, setOption] = useState(options("speed"))
  const [speedData, setSpeedData] = useState()
  const newData = useRef()
  // TODO: change validation compare with the API data

  function handleDailyPicker() {
    try {
      const con = filter[speedPos].split("ly")[0].toLowerCase()
      async function getData() {
        const data = await Promise.all([
          getEchartsDummy("vol", con),
          getEchartsDummy("speed", con),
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
    } catch (error) {
      console.log(error)
    }
  }

  function handleYear() {
    console.log("tes")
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
          filter[speedPos] === "Hourly"
            ? "https://api-dev.gaudt.com/tcnf/getdata?location=Balikpapan&direction=all&starttime=2023-02-01%2012:00:00%2B07:00&endtime=2023-02-03%2010:35:20%2B07:00&type=speed&period=hour&average=median"
            : filter[speedPos] === "Weekly"
            ? "https://api-dev.gaudt.com/tcnf/getdata?location=Balikpapan&direction=all&starttime=2023-02-01%2012:00:00%2B07:00&endtime=2023-02-03%2010:35:20%2B07:00&type=speed&period=hour&average=median"
            : "https://api-dev.gaudt.com/tcnf/getdata?location=Balikpapan&direction=all&starttime=2023-02-01%2012:00:00%2B07:00&endtime=2023-02-03%2010:35:20%2B07:00&type=speed&period=month&average=median"
        )
        const data = await res.json()
        function makeArrayUnique(arr) {
          const uniqueArray = []
          const seen = new Set()

          for (const subArray of arr) {
            const subArrayString = JSON.stringify(subArray)

            if (!seen.has(subArrayString)) {
              uniqueArray.push(subArray)
              seen.add(subArrayString)
            }
          }

          return uniqueArray
        }
        const dataDistinct = makeArrayUnique(data.dataset.source)
        console.log(dataDistinct)
        const xAxis = dataDistinct
          .slice(1)
          .map((a) =>
            filter[speedPos] === "Hourly"
              ? convertToAMPM(a[0].split(" ")[1].slice(0, 2))
              : moment(a[0]).format("ddd")
          )
        console.log(xAxis)
        const inbound = dataDistinct.slice(1).map((a) => a[1])
        const outbound = dataDistinct.slice(1).map((a) => a[2])
        const total = dataDistinct.slice(1).map((a) => a[3])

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
      getData()
      // addValueOnly()
    }
  }, [
    speedPos,
    CongestionData,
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
      ...options("speed"),
      xAxis: {
        ...options("speed").xAxis,
        data:
          filter[speedPos] === "Hourly"
            ? CongestionData?.speed[0].map((a) => {
                return convertToAMPM(a.slice(11, 13))
              })
            : filter[speedPos] === "Weekly"
            ? CongestionData?.speed[0].map((a) => {
                const date = new Date(a)
                const optionss = { weekday: "long" }
                const dayName = date.toLocaleDateString("en-US", optionss)
                return dayName.slice(0, 3)
              })
            : CongestionData?.speed[0].map((a) => {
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

          data: CongestionData?.speed[1]["Inbound"],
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

          data: CongestionData?.speed[1]["Outbound"],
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

          data: CongestionData?.speed[1]["Combine"],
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
    const newOption = {
      ...options("speed"),
      xAxis: {
        ...options("speed").xAxis,
        data:
          filter[speedPos] === "Hourly"
            ? CongestionData.speed[0].map((a) => {
                return convertToAMPM(a.slice(11, 13))
              })
            : filter[speedPos] === "Weekly"
            ? CongestionData.speed[0].map((a) => {
                const date = new Date(a)
                const optionss = { weekday: "long" }
                const dayName = date.toLocaleDateString("en-US", optionss)
                return dayName.slice(0, 3)
              })
            : CongestionData.speed[0].map((a) => {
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
        {
          name: `Inbound`,

          data: CongestionData.speed[1]["Inbound"],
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

          data: CongestionData.speed[1]["Outbound"],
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

          data: CongestionData.speed[1]["Combine"],
          type: "line",
          smooth: true,
          showSymbol: false,
          lineStyle: {
            normal: {
              color: "#FDB022",
            },
          },
        },
        {
          name: `Inbound_1`,

          // data: ComparedCongestionData.speed[1]["Inbound"],
          data: data2(CongestionData.speed[0].length).yAxis["Inbound"],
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

          // data: ComparedCongestionData.speed[1]["Outbound"],
          data: data2(CongestionData.speed[0].length).yAxis["Outbound"],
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

          // data: ComparedCongestionData.speed[1]["Combine"],
          data: data2(CongestionData.speed[0].length).yAxis["Combine"],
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
        <SwitchButton items={filter} pos={speedPos} setPos={setSpeedPos} />
      </div>

      <div className=" mt-4 ">
        {speedPos === 0 ? (
          <>
            <span className={`${styles.labelDate}`}>Select Date</span>
            <div
              style={{ position: "relative", height: "48px", marginTop: "8px" }}
            >
              <DailyDatePicker
                value={day}
                setValue={setDay}
                handleApply={handleDailyPicker}
              />
            </div>
          </>
        ) : speedPos === 1 ? (
          <>
            <span className={`${styles.labelDate}`}>Select Date Range</span>
            <div
              style={{ position: "relative", height: "48px", marginTop: "8px" }}
            >
              <WeeklyDatePicker
                value={selectedWeekly}
                setValue={setSelectedWeekly}
              />
            </div>
          </>
        ) : (
          <>
            <span className={`${styles.labelDate}`}>Select Year</span>
            <div
              style={{ position: "relative", height: "48px", marginTop: "8px" }}
            >
              <YearlyDatePicker
                value={selectYear}
                setValue={setSelectedYear}
                handleApply={handleYear}
              />
            </div>
          </>
        )}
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
          <span className={`${styles.labelDate}`}>Compared</span>
          {speedPos === 0 ? (
            <>
              <span className={`${styles.labelDate}`}> Date</span>
              <div
                style={{
                  position: "relative",
                  height: "48px",
                  marginTop: "8px",
                }}
              >
                <DailyDatePicker
                  value={day2}
                  setValue={setDay2}
                  handleApply={handleDailyPicker}
                />
              </div>
            </>
          ) : speedPos === 1 ? (
            <>
              <span className={`${styles.labelDate}`}> Date Range</span>

              <div
                style={{
                  position: "relative",
                  height: "48px",
                  marginTop: "8px",
                }}
              >
                <WeeklyDatePicker
                  value={selectedWeekly2}
                  setValue={setSelectedWeekly2}
                />
              </div>
            </>
          ) : (
            <>
              <span className={`${styles.labelDate}`}> Year</span>

              <div
                style={{
                  position: "relative",
                  height: "48px",
                  marginTop: "8px",
                }}
              >
                <YearlyDatePicker
                  value={selectYear2}
                  setValue={setSelectedYear2}
                  handleApply={handleYear2}
                />
              </div>
            </>
          )}
          {/* <DateRangePicker2
              ComparedstartDate={ComparedstartDate}
              setComparedStartDate={setComparedStartDate}
              ComparedendDate={ComparedendDate}
              setComparedEndDate={setComparedEndDate}
              ComparedCongestionData={ComparedCongestionData}
              setComparedCongestionData={setComparedCongestionData}
              condition={filter[speedPos]}
              // based={false}
            /> */}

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
      <br />
      <div className={`${styles.labelDate}`}>Central Tendency</div>
      <div className="mt-2" style={{ position: "relative" }}>
        <DropDown
          name={filterCentral}
          items={["Average", "Median"]}
          setValue={setFilterCentral}
        />
      </div>

      <div className={`${styles.chartContainer}`}>
        <div className={`${styles.legend}`}>
          <div className={`${styles.basedLegend}`}>
            {isCompare ? (
              <div
                className={`${styles.labelLegend}`}
                style={{ paddingRight: "16px" }}
              >
                Based:{" "}
              </div>
            ) : (
              <></>
            )}
            <div className={`${styles.legendImage}`}>
              <div
                className={`${styles.lebelImage}`}
                onClick={() => showHideValue("Inbound")}
              >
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
              <div
                className={`${styles.lebelImage}`}
                onClick={() => showHideValue("Outbound")}
              >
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
              <div
                className={`${styles.lebelImage}`}
                onClick={() => showHideValue("Combine")}
              >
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
              <div className={`${styles.labelLegend}`}>Compared: </div>
              <div className={`${styles.legendImage}`}>
                <div
                  className={`${styles.lebelImage}`}
                  onClick={() => showHideValue("Inbound_1")}
                >
                  <div className={`${styles.icon}`}>
                    <Image
                      alt="/icons/circlepurpledashed.svg"
                      src={"/icons/circlepurpledashed.svg"}
                      width={12}
                      height={12}
                    />
                  </div>
                  <div className={`${styles.text}`}>Inbound</div>
                </div>
              </div>
              <div className={`${styles.legendImage}`}>
                <div
                  className={`${styles.lebelImage}`}
                  onClick={() => showHideValue("Outbound_1")}
                >
                  <div className={`${styles.icon}`}>
                    <Image
                      alt="/icons/circlebluedashed.svg"
                      src={"/icons/circlebluedashed.svg"}
                      width={12}
                      height={12}
                    />
                  </div>
                  <div className={`${styles.text}`}>Outbound</div>
                </div>
              </div>
              <div className={`${styles.legendImage}`}>
                <div
                  className={`${styles.lebelImage}`}
                  onClick={() => showHideValue("Combine_1")}
                >
                  <div className={`${styles.icon}`}>
                    <Image
                      alt="/icons/circleyellowdashed.svg"
                      src={"/icons/circleyellowdashed.svg"}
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
