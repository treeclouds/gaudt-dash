import React, { useEffect, useRef, useState } from "react"
import ReactEcharts from "echarts-for-react"
import { data2, getData, options } from "../../../../../dummy/optionsVolume"
import Image from "next/image"
import { DateRangePicker } from "../../../../../components/inputs/dateRange"
import SwitchButton from "../../../../../components/inputs/switchButton"
import styles from "./volume.module.css"
import DailyDatePicker from "../../../../../components/daterange/daily"
import WeeklyDatePicker from "../../../../../components/daterange/weekly"
import YearlyDatePicker from "../../../../../components/daterange/yearly"

export const Volume = ({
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
  volumePos,
  setVolumePos,
}) => {
  const [count, setCount] = useState(0)
  const [comparison, setComparison] = useState([])
  const filter = ["Hourly", "Weekly", "Monthly"]
  const [traffic, setTraffic] = useState("Inbound")
  const [filterTransport, setFilterTransport] = useState([
    "bustruck",
    "car",
    "motorcycle",
  ])
  const [option, setOption] = useState(options)
  const newData = useRef()
  const volumeOptions = [
    { label: "car", value: "car" },
    { label: "motorcycle", value: "motorcycle" },
    { label: "bustruck", value: "bustruck" },
  ]
  const [dateRange, setDateRange] = useState("")
  const [day, setDay] = useState()
  const [selectYear, setSelectedYear] = useState()
  const [selectedWeekly, setSelectedWeekly] = useState()

  function handleYear() {
    console.log("YEAR", selectYear)
  }

  function handleDailyPicker() {
    console.log("Tes")
    console.log(day.calendar)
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

  useEffect(() => {
    if (filterTransport.length > volumeOptions.length) {
      setFilterTransport(["car"])
    }

    // setFilterTransport([...new Set(filterTransport)])
    // if (!startDate & !endDate) {
    //   setIsCompare(false)
    //   console.log("fill the date range first")
    // }

    if (isCompare === true) {
      addComparisonValue()

      // if (ComparedstartDate & ComparedendDate) {
      //   if (ComparedCongestionData) {
      //     addComparisonValue()
      //   }
      //   console.log("tes", option)
      // } else {
      //   removeComparisonValue()
      // }
    } else {
      // if (CongestionData) {
      //   if (startDate & endDate) {
      //     addValueOnly()
      //   } else {
      //     setOption((prevOption) => ({
      //       ...options,
      //       xAxis: {
      //         ...options.xAxis,
      //         data: ["0"],
      //       },
      //     }))

      //     const newData = option.series.map((serie) => ({
      //       ...serie,
      //       data: [0],
      //     }))
      //     setOption((prevData) => ({
      //       ...prevData,
      //       series: newData,
      //     }))
      //   }
      // } else {
      //   setOption((prevOption) => ({
      //     ...options,
      //     xAxis: {
      //       ...options.xAxis,
      //       data: ["0"],
      //     },
      //   }))

      //   const newData = option.series.map((serie) => ({
      //     ...serie,
      //     data: [0],
      //   }))
      //   setOption((prevData) => ({
      //     ...prevData,
      //     series: newData,
      //   }))
      // }
      addValueOnly()
    }
  }, [
    CongestionData,
    volumePos,
    ComparedCongestionData,
    isCompare,
    startDate,
    endDate,
    ComparedstartDate,
    ComparedendDate,
    filterTransport,
    traffic,
  ])

  function filterByKey(arr, key) {
    try {
      return arr.filter((obj) => key in obj)[0][key]
    } catch (error) {
      return undefined
    }
  }

  const addValueOnly = () => {
    const getFilter = [...new Set(filterTransport)]
    const newgetFilter = getFilter.map(
      (a) => `${traffic !== "Combine" ? traffic.split("bound")[0] : "T"}_${a}`
    )
    console.log("vol congestion", CongestionData.volumeTest)
    console.log(newgetFilter)
    console.log(
      newgetFilter.map((a) => {
        return { [a]: CongestionData.volumeTest[1][a] }
      })
    )
    const newgetFilter2 = newgetFilter.map((a) => {
      return { [a]: CongestionData.volumeTest[1][a] }
    })

    //dipake untuk naro value array
    console.log(
      filterByKey(
        newgetFilter2,
        newgetFilter.filter((a) => a.split("_")[1] === "car")[0]
      )
    )

    //dipake untuk naro di filterByKey
    console.log(newgetFilter.filter((a) => a.split("_")[1] === "car"))

    const newOption = {
      ...options,
      xAxis: {
        ...options.xAxis,
        data:
          filter[volumePos] === "Hourly"
            ? CongestionData.volumeTest[0].map((a) => {
                return convertToAMPM(a.slice(11, 13))
              })
            : filter[volumePos] === "Weekly"
            ? CongestionData.volumeTest[0].map((a) => {
                const date = new Date(a)
                const options = { weekday: "long" }
                const dayName = date.toLocaleDateString("en-US", options)
                return dayName
              })
            : CongestionData.volumeTest[0].map((a) => {
                const date = new Date(a)
                const options = { month: "long" }
                const dayName = date.toLocaleDateString("en-US", options)
                return dayName
              }),
      },
    }

    const tryData = {
      ...newOption,
      legend: {
        data: [`bustruck`, `car`, `motorcycle`],
        selected: {
          bustruck: true,
          car: true,
          motorcycle: true,
        },
        show: false,
      },
      series: [
        {
          name: `bustruck`,
          areaStyle: {
            opacity: 0.1,
            color: "#625ADF",
          },
          data: filterByKey(
            newgetFilter2,
            newgetFilter.filter((a) => a.split("_")[1] === "bustruck")[0]
          ),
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
          name: `car`,
          areaStyle: {
            opacity: 0.1,
            color: "#7ACAF4",
          },
          data: filterByKey(
            newgetFilter2,
            newgetFilter.filter((a) => a.split("_")[1] === "car")[0]
          ),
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
          name: `motorcycle`,
          areaStyle: {
            opacity: 0.1,
            color: "#FDB022",
          },
          data: filterByKey(
            newgetFilter2,
            newgetFilter.filter((a) => a.split("_")[1] === "motorcycle")[0]
          ),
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
    const getFilter = [...new Set(filterTransport)]
    const newgetFilter = getFilter.map(
      (a) => `${traffic !== "Combine" ? traffic.split("bound")[0] : "T"}_${a}`
    )
    console.log("vol congestion", CongestionData.volumeTest)
    console.log(newgetFilter)
    console.log(
      newgetFilter.map((a) => {
        return { [a]: CongestionData.volumeTest[1][a] }
      })
    )
    const newgetFilter2 = newgetFilter.map((a) => {
      return { [a]: CongestionData.volumeTest[1][a] }
    })
    const newOption = {
      ...options,
      xAxis: {
        ...options.xAxis,
        data:
          filter[volumePos] === "Hourly"
            ? CongestionData.volumeTest[0].map((a) => {
                return convertToAMPM(a.slice(11, 13))
              })
            : filter[volumePos] === "Weekly"
            ? CongestionData.volumeTest[0].map((a) => {
                const date = new Date(a)
                const options = { weekday: "long" }
                const dayName = date.toLocaleDateString("en-US", options)
                return dayName
              })
            : CongestionData.volumeTest[0].map((a) => {
                const date = new Date(a)
                const options = { month: "long" }
                const dayName = date.toLocaleDateString("en-US", options)
                return dayName
              }),
      },
    }
    const tryData = {
      ...newOption,
      legend: {
        data: [
          `bustruck`,
          `car`,
          `motorcycle`,
          `bustruck_1`,
          `car_1`,
          `motorcycle_1`,
        ],
        selected: {
          bustruck: true,
          car: true,
          motorcycle: true,
          bustruck_1: true,
          car_1: true,
          motorcycle_1: true,
        },
        show: false,
      },
      series: [
        {
          name: `bustruck`,
          areaStyle: {
            opacity: 0.1,
            color: "#625ADF",
          },
          data: filterByKey(
            newgetFilter2,
            newgetFilter.filter((a) => a.split("_")[1] === "bustruck")[0]
          ),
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
          name: `car`,
          areaStyle: {
            opacity: 0.1,
            color: "#7ACAF4",
          },
          data: filterByKey(
            newgetFilter2,
            newgetFilter.filter((a) => a.split("_")[1] === "car")[0]
          ),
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
          name: `motorcycle`,
          areaStyle: {
            opacity: 0.1,
            color: "#FDB022",
          },
          data: filterByKey(
            newgetFilter2,
            newgetFilter.filter((a) => a.split("_")[1] === "motorcycle")[0]
          ),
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
          name: `bustruck_1`,
          areaStyle: {
            opacity: 0.1,
            color: "#625ADF",
          },
          data: filterByKey(
            newgetFilter2,
            newgetFilter.filter((a) => a.split("_")[1] === "bustruck")[0]
          ),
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
          name: `car_1`,
          areaStyle: {
            opacity: 0.1,
            color: "#7ACAF4",
          },
          data: filterByKey(
            newgetFilter2,
            newgetFilter.filter((a) => a.split("_")[1] === "car")[0]
          ),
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
          name: `motorcycle_1`,
          areaStyle: {
            opacity: 0.1,
            color: "#FDB022",
          },
          data: filterByKey(
            newgetFilter2,
            newgetFilter.filter((a) => a.split("_")[1] === "motorcycle")[0]
          ),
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
    const data = [`bustruck_1`, `car_1`, `motorcycle_1`]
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
          .filter((a) => a.name !== "bustruck_1")
          .filter((a) => a.name !== "car_1")
          .filter((a) => a.name !== "motorcycle_1"),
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
    <div className={``}>
      <div className={`${styles.containerHeader}`}>
        <div className={`${styles.leftContent}`}>
          <div className={`${styles.switchButton}`}>
            <SwitchButton
              items={filter}
              pos={volumePos}
              setPos={setVolumePos}
            />
          </div>
          {volumePos === 0 ? (
            <div className={`${styles.dateRange}`}>
              <div style={{ position: "relative", height: "100%" }}>
                <DailyDatePicker
                  value={day}
                  setValue={setDay}
                  handleApply={handleDailyPicker}
                />
              </div>
            </div>
          ) : volumePos === 1 ? (
            <div className={`${styles.dateRange}`}>
              <WeeklyDatePicker
                value={selectedWeekly}
                setValue={setSelectedWeekly}
              />
            </div>
          ) : (
            <div className={`${styles.dateRange}`}>
              <div style={{ position: "relative", height: "100%" }}>
                <YearlyDatePicker
                  value={selectYear}
                  setValue={setSelectedYear}
                  handleApply={handleYear}
                />
              </div>
            </div>
          )}
          {/* <div className={`${styles.dateRange}`}>
            <DateRangePicker
              startDate={startDate}
              setStartDate={setStartDate}
              endDate={endDate}
              setEndDate={setEndDate}
              CongestionData={CongestionData}
              setCongestionData={setCongestionData}
              condition={filter[volumePos]}
              based={true}
            />
          </div> */}
          <div className={`${styles.compare}`}>
            <div className="dropdown">
              <button
                style={{
                  minWidth: "180px",
                  height: "48px",
                  borderColor: "#DBDBDB",
                }}
                className={`btn  d-flex justify-content-between align-items-center`}
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <div>
                  Compare <span className="me-3">{dateRange}</span>
                </div>
                <div>
                  <Image
                    onClick={() => {
                      console.log("test")
                      option.legend.data.map((item) => {
                        if (item === "bustruck_1") {
                          removeComparisonValue(item)
                          setDateRange("")
                        }
                      })
                    }}
                    src={`/icons/${
                      dateRange ? "dropdownExit.svg" : "dropdownIcon.svg"
                    }`}
                    width={dateRange ? 13.33 : 8}
                    height={dateRange ? 13.33 : 8}
                    alt={`/icons/${
                      dateRange ? "dropdownExit.svg" : "dropdownIcon.svg"
                    }`}
                  />
                </div>
              </button>
              <ul className="dropdown-menu">
                <li>
                  <a
                    className="dropdown-item"
                    href="#"
                    onClick={() => {
                      addComparisonValue()
                      setDateRange("to 24 Feb - 30 Dec")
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
                    }}
                  >
                    Previous Week
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Previous Month
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Previous Year
                  </a>
                </li>
              </ul>
            </div>
            <a href="#">
              <span className="fw-bolder " style={{ color: "#625ADF" }}></span>
            </a>
          </div>
          <div className={`${styles.compare}`}>
            <div className="dropdown">
              <button
                className="d-flex justify-content-between align-items-center  border btn dropdown-toggle "
                style={{ width: "180px", height: "48px" }}
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Inbound
              </button>
              <ul className="dropdown-menu" style={{ width: "100%" }}>
                <li>
                  <a className="dropdown-item" href="#">
                    Action
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Another action
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Something else here
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className={`${styles.compare}`}>
            <div className="dropdown">
              <button
                className="d-flex justify-content-between align-items-center  border btn dropdown-toggle "
                style={{ width: "180px", height: "48px" }}
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                All Modes
              </button>
              <ul className="dropdown-menu" style={{ width: "100%" }}>
                <li onClick={() => setFilterTransport(["bustruck"])}>
                  <a className="dropdown-item" href="#">
                    Bus/Truck
                  </a>
                </li>
                <li onClick={() => setFilterTransport(["car"])}>
                  <a className="dropdown-item" href="#">
                    Car
                  </a>
                </li>
                <li onClick={() => setFilterTransport(["motorcycle"])}>
                  <a className="dropdown-item" href="#">
                    Motorcycle
                  </a>
                </li>
                <li
                  onClick={() =>
                    setFilterTransport(["bustruck", "car", "motorcycle"])
                  }
                >
                  <a className="dropdown-item" href="#">
                    All Modes
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-center mt-4">
        {/* {getData().toString()} */}
        {Object.keys(groupByUnderscore(option.legend.data)).map((key) => (
          <div className="d-flex justify-content-center" key={key}>
            <div className="d-flex">
              {option.legend.data.length > 3 ? (
                <span
                  className="me-3 fw-bolder text-center"
                  onClick={() =>
                    groupByUnderscore(option.legend.data)[key].map((item) => {
                      console.log(item)
                      showHideValue(item)
                    })
                  }
                >
                  {key === "group1" ? (
                    <span className="me-3 text-muted opacity-25">|</span>
                  ) : (
                    ""
                  )}
                  {key == "group0" ? "Selected:" : "Compared"}
                </span>
              ) : (
                ""
              )}
              <div className="d-flex align-items-center" key={key}>
                {groupByUnderscore(option.legend.data)[key].map((item) => (
                  <div
                    onClick={() => showHideValue(item)}
                    className="d-flex align-items-center"
                    key={item}
                  >
                    <Image
                      src={`/icons/${
                        key == "group0"
                          ? item == "bustruck"
                            ? "circlepurple.svg"
                            : item == "car"
                            ? "circleblue.svg"
                            : "circleyellow.svg"
                          : item.split("_")[0] == "bustruck"
                          ? "circlepurpledashed.svg"
                          : item.split("_")[0] == "car"
                          ? "circlebluedashed.svg"
                          : "circleyellowdashed.svg"
                      }`}
                      width={15}
                      height={15}
                      alt={`/icons/${
                        key == "group0"
                          ? item == "bustruck"
                            ? "circlepurple.svg"
                            : item == "car"
                            ? "circleblue.svg"
                            : "circleyellow.svg"
                          : item.split("_")[0] == "bustruck"
                          ? "circlepurpledashed.svg"
                          : item.split("_")[0] == "car"
                          ? "circlebluedashed.svg"
                          : "circleyellowdashed.svg"
                      }`}
                      className="me-2"
                    />
                    <div className="me-3" key={item}>
                      {item.split("_")[0]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ margin: 0, padding: 0 }}>
        <ReactEcharts
          style={{ margin: 0, padding: 0, width: "100%" }}
          option={option}
        />
      </div>
    </div>
  )
}
