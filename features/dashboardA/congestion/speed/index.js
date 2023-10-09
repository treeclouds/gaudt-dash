import React, { useEffect, useState } from "react"
import ReactEcharts from "echarts-for-react"
import { options } from "../../../../dummy/optionsTrendHourly"
import Image from "next/image"
import styles from "./speed.module.css"
import SwitchButton from "../../../../components/inputs/switchButton"
import { DropDown } from "../../../../components/inputs/dropdown"
import DailyDatePicker from "../../../../components/daterange/daily"
import WeeklyDatePicker from "../../../../components/daterange/weekly"
import YearlyDatePicker from "../../../../components/daterange/yearly"
import moment from "moment/moment"
import { useRecoilState } from "recoil"
import {
  timespeedHour1,
  timespeedHour2,
  timespeedMonth1,
  timespeedMonth2,
  timespeedWeek1,
  timespeedWeek2,
} from "../../atom"
import DateObject from "react-date-object"

export const Speed = ({ isCompare, setIsCompare, pos, setPos, filters }) => {
  const [count, setCount] = useState(0)
  const [comparison, setComparison] = useState([])
  const [filterCentral, setFilterCentral] = useState("Mean")
  const filter = ["Hourly", "Daily", "Monthly"]
  const [option, setOption] = useState(options("speed"))
  const [hour1, setHour1] = useRecoilState(timespeedHour1)
  const [hour2, setHour2] = useRecoilState(timespeedHour2)
  const [week1, setWeek1] = useRecoilState(timespeedWeek1)
  const [week2, setWeek2] = useRecoilState(timespeedWeek2)
  const [month1, setMonth1] = useRecoilState(timespeedMonth1)
  const [month2, setMonth2] = useRecoilState(timespeedMonth2)

  // TODO: change validation compare with the API data

  useEffect(() => {
    // console.log()
    async function getData(getTime) {
      try {
        const res = await fetch(
          filter[pos] === "Hourly"
            ? `https://api.gaudt.com/tcnf/getdata?location=${
                filters[0].value
              }&direction=all&starttime=${getTime.format(
                "YYYY-MM-DD"
              )}%2000:00:00%2B07:00&endtime=${getTime.format(
                "YYYY-MM-DD"
              )}%2023:59:59%2B07:00&type=speed&period=hour&average=${filterCentral.toLowerCase()}`
            : filter[pos] === "Daily"
            ? `https://api.gaudt.com/tcnf/getdata?location=${
                filters[0].value
              }&direction=all&starttime=${getTime[0].format(
                "YYYY-MM-DD"
              )}%2000:00:00%2B07:00&endtime=${getTime[1].format(
                "YYYY-MM-DD"
              )}%2023:59:59%2B07:00&type=speed&period=day&average=${filterCentral.toLowerCase()}`
            : `https://api.gaudt.com/tcnf/getdata?location=${
                filters[0].value
              }&direction=all&starttime=${getTime.format(
                "YYYY"
              )}-01-01%2000:00:00%2B07:00&endtime=${getTime.format(
                "YYYY"
              )}-12-31%2023:59:59%2B07:00&type=speed&period=month&average=${filterCentral.toLowerCase()}`
        )
        const data = await res.json()
        console.log(data)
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
        // let day = 0
        // // const xAxis = dataDistinct.slice(1).map((a) => a[1])
        // const xAxis = dataDistinct.slice(1).map((a) => {
        //   day = day + 1
        //   return filter[pos] === "Hourly"
        //     ? convertToAMPM(a[0].split(" ")[1].slice(0, 2))
        //     : filter[pos] === "Daily"
        //     ? `D${day}`
        //     : a[0]
        // })
        const xAxis = dataDistinct.slice(1).map((a) => a[1])
        const inbound = dataDistinct.slice(1).map((a) => a[2])
        const outbound = dataDistinct.slice(1).map((a) => a[3])
        const total = dataDistinct.slice(1).map((a) => a[4])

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
    async function getData2(getTime, getTime2) {
      try {
        //data 1
        const res = await fetch(
          filter[pos] === "Hourly"
            ? `https://api.gaudt.com/tcnf/getdata?location=${
                filters[0].value
              }&direction=all&starttime=${getTime.format(
                "YYYY-MM-DD"
              )}%2000:00:00%2B07:00&endtime=${getTime.format(
                "YYYY-MM-DD"
              )}%2023:59:59%2B07:00&type=speed&period=hour&average=${filterCentral.toLowerCase()}`
            : filter[pos] === "Daily"
            ? `https://api.gaudt.com/tcnf/getdata?location=${
                filters[0].value
              }&direction=all&starttime=${getTime[0].format(
                "YYYY-MM-DD"
              )}%2000:00:00%2B07:00&endtime=${getTime[1].format(
                "YYYY-MM-DD"
              )}%2023:59:59%2B07:00&type=speed&period=day&average=${filterCentral.toLowerCase()}`
            : `https://api.gaudt.com/tcnf/getdata?location=${
                filters[0].value
              }&direction=all&starttime=${getTime.format(
                "YYYY"
              )}-01-01%2000:00:00%2B07:00&endtime=${getTime.format(
                "YYYY"
              )}-12-31%2023:59:59%2B07:00&type=speed&period=month&average=${filterCentral.toLowerCase()}`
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
        let day = 0
        const xAxis = dataDistinct.slice(1).map((a) => {
          day = day + 1
          return filter[pos] === "Hourly"
            ? convertToAMPM(a[0].split(" ")[1].slice(0, 2))
            : filter[pos] === "Daily"
            ? `D${day}`
            : a[0]
        })
        const inbound = dataDistinct.slice(1).map((a) => a[2])
        const outbound = dataDistinct.slice(1).map((a) => a[3])
        const total = dataDistinct.slice(1).map((a) => a[4])

        // addValueOnly2({})

        //data2
        const res2 = await fetch(
          filter[pos] === "Hourly"
            ? `https://api.gaudt.com/tcnf/getdata?location=${
                filters[0].value
              }&direction=all&starttime=${getTime2.format(
                "YYYY-MM-DD"
              )}%2000:00:00%2B07:00&endtime=${getTime2.format(
                "YYYY-MM-DD"
              )}%2023:59:59%2B07:00&type=speed&period=hour&average=${filterCentral.toLowerCase()}`
            : filter[pos] === "Daily"
            ? `https://api.gaudt.com/tcnf/getdata?location=${
                filters[0].value
              }&direction=all&starttime=${getTime2[0].format(
                "YYYY-MM-DD"
              )}%2000:00:00%2B07:00&endtime=${getTime2[1].format(
                "YYYY-MM-DD"
              )}%2023:59:59%2B07:00&type=speed&period=day&average=${filterCentral.toLowerCase()}`
            : `https://api.gaudt.com/tcnf/getdata?location=${
                filters[0].value
              }&direction=all&starttime=${getTime2.format(
                "YYYY"
              )}-01-01%2000:00:00%2B07:00&endtime=${getTime2.format(
                "YYYY"
              )}-12-31%2023:59:59%2B07:00&type=speed&period=month&average=${filterCentral.toLowerCase()}`
        )
        const data2 = await res2.json()

        const dataDistinct2 = makeArrayUnique(data2.dataset.source)
        const xAxis2 = dataDistinct2
          .slice(1)
          .map((a) =>
            filter[pos] === "Hourly"
              ? convertToAMPM(a[0].split(" ")[1].slice(0, 2))
              : moment(a[0]).format("ddd")
          )
        const inbound2 = dataDistinct2.slice(1).map((a) => a[2])
        const outbound2 = dataDistinct2.slice(1).map((a) => a[3])
        const total2 = dataDistinct2.slice(2).map((a) => a[4])

        addValue3({
          xAxis,
          inbound,
          outbound,
          total,
          xAxis2,
          inbound2,
          outbound2,
          total2,
        })
      } catch (error) {
        console.log(error)
      }
    }

    if (filter[pos] === "Hourly") {
      if (hour1 && filters) {
        if (hour2) {
          getData2(hour1, hour2)
        } else {
          getData(hour1)
        }
      }
    } else if (filter[pos] === "Daily") {
      if (week1 && filters) {
        if (week2) {
          getData2(week1, week2)
        } else {
          getData(week1)
        }
      }
    } else if (filter[pos] === "Monthly") {
      if (month1 && filters) {
        if (month2) {
          getData2(month1, month2)
        } else {
          getData(month1)
        }
      }
    }
  }, [
    pos,
    isCompare,
    hour1,
    hour2,
    week1,
    week2,
    month1,
    month2,
    filters,
    filterCentral,
  ])

  const addValueOnly2 = (speedData) => {
    const newOption = {
      grid: { top: 10 },
      ...options("speed", moment(hour1.toString()).format("DD MMM YYYY"), moment(hour2.toString()).format("DD MMM YYYY")),
      xAxis: {
        ...options("speed", moment(hour1.toString()).format("DD MMM YYYY"), moment(hour2.toString()).format("DD MMM YYYY")).xAxis,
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

  const addValue3 = (speedData) => {
    const newOption = {
      grid: { top: 10 },
      ...options("speed", moment(week1[0].toString()).format("DD MMM YYYY"), moment(week2[0].toString()).format("DD MMM YYYY")),
      xAxis: {
        ...options("speed", moment(week1[0].toString()).format("DD MMM YYYY"), moment(week2[0].toString()).format("DD MMM YYYY")).xAxis,
        data: speedData.xAxis,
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
        {
          name: `Inbound_1`,

          // data: ComparedCongestionData.speed[1]["Inbound"],
          data: speedData.inbound2,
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
          data: speedData.outbound2,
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
          data: speedData.total2,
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
        <SwitchButton items={filter} pos={pos} setPos={setPos} />
      </div>

      <div className=" mt-4 ">
        {pos === 0 ? (
          <>
            <span className={`${styles.labelDate}`}>Select Date</span>
            <div
              style={{ position: "relative", height: "48px", marginTop: "8px" }}
            >
              <DailyDatePicker
                value={hour1}
                setValue={setHour1}
                handleApply={handleDailyPicker}
              />
            </div>
          </>
        ) : pos === 1 ? (
          <>
            <span className={`${styles.labelDate}`}>Select Date Range</span>
            <div
              style={{ position: "relative", height: "48px", marginTop: "8px" }}
            >
            <WeeklyDatePicker value={week1} setValue={setWeek1} defaultValue={week1}/>
            </div>
          </>
        ) : (
          <>
            <span className={`${styles.labelDate}`}>Select Year</span>
            <div
              style={{ position: "relative", height: "48px", marginTop: "8px" }}
            >
              <YearlyDatePicker
                value={month1}
                setValue={setMonth1}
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
          {pos === 0 ? (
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
                  value={hour2}
                  setValue={setHour2}
                  handleApply={handleDailyPicker}
                  defaultValue={hour2}
                />
              </div>
            </>
          ) : pos === 1 ? (
            <>
              <span className={`${styles.labelDate}`}> Date Range</span>

              <div
                style={{
                  position: "relative",
                  height: "48px",
                  marginTop: "8px",
                }}
              >
                <WeeklyDatePicker value={week2} setValue={setWeek2} defaultValue={week2}/>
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
                  value={month2}
                  setValue={setMonth2}
                  handleApply={handleYear2}
                />
              </div>
            </>
          )}

          <a href="#">
            <span
              className={`${styles.compare}`}
              onClick={() => {
                setIsCompare(false)
                setHour2()
                setWeek2()
                setMonth2()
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
      {/* <div className={`${styles.labelDate}`}>Central Tendency</div>
      <div className="mt-2" style={{ position: "relative" }}>
        <DropDown
          name={filterCentral}
          items={["Mean", "Median"]}
          setValue={setFilterCentral}
        />
      </div> */}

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
            style={{ margin: 0, padding: 0, width: "150%", height: "100%", scale: ".75", left: "-80%", transform: "translateX(50%)" }}
            option={option}
            notMerge={true}
          />
        </div>
      </div>
    </div>
  )
  function handleDailyPicker() {
    // try {
    //   const con = filter[pos].split("ly")[0].toLowerCase()
    //   async function getData() {
    //     const data = await Promise.all([
    //       getEchartsDummy("vol", con),
    //       getEchartsDummy("speed", con),
    //       getEchartsDummy("cost", con),
    //       volumeData("vol", con),
    //     ])
    //     if (data) {
    //       const cobaData = data[3].dataset.source[0].map((a, i) => {
    //         return { [a]: data[3].dataset.source.map((a) => a[i]).slice(1) }
    //       })
    //       setCongestionData({
    //         volume: [
    //           data[0].dataset.source.map((a) => a[0]).slice(1),
    //           {
    //             Inbound: data[0].dataset.source.map((a) => a[1]).slice(1),
    //             Outbound: data[0].dataset.source.map((a) => a[2]).slice(1),
    //             Combine: data[0].dataset.source.map((a) => a[3]).slice(1),
    //           },
    //         ],
    //         speed: [
    //           data[1].dataset.source.map((a) => a[0]).slice(1),
    //           {
    //             Inbound: data[1].dataset.source.map((a) => a[1]).slice(1),
    //             Outbound: data[1].dataset.source.map((a) => a[2]).slice(1),
    //             Combine: data[1].dataset.source.map((a) => a[3]).slice(1),
    //           },
    //         ],
    //         cost: [
    //           data[2].dataset.source.map((a) => a[0]).slice(1),
    //           {
    //             Inbound: data[2].dataset.source.map((a) => a[1]).slice(1),
    //             Outbound: data[2].dataset.source.map((a) => a[2]).slice(1),
    //             Combine: data[2].dataset.source.map((a) => a[3]).slice(1),
    //           },
    //         ],
    //         volumeTest: [
    //           cobaData[0].Time,
    //           {
    //             ...cobaData[1],
    //             ...cobaData[2],
    //             ...cobaData[3],
    //             ...cobaData[4],
    //             ...cobaData[5],
    //             ...cobaData[6],
    //             ...cobaData[7],
    //             ...cobaData[8],
    //             ...cobaData[9],
    //           },
    //         ],
    //       })
    //     }
    //   }
    //   getData()
    // } catch (error) {
    //   console.log(error)
    // }
  }

  function handleYear() {
    console.log("tes")
  }
  function handleYear2() {
    console.log("tes")
  }

  function showHideValue(key) {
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
}
