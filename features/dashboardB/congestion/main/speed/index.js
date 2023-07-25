import React, { useEffect, useRef, useState } from "react"
import styles from "./speed.module.css"
import ReactEcharts from "echarts-for-react"
// import { DateRangePicker } from "rsuite";
import { data2, getData, options } from "../../../../../dummy/optionsB"
import Image from "next/image"
import SwitchButton from "../../../../../components/inputs/switchButton"
import { DateRangePicker } from "../../../../../components/inputs/dateRange"
import DailyDatePicker from "../../../../../components/daterange/daily"
import WeeklyDatePicker from "../../../../../components/daterange/weekly"
import YearlyDatePicker from "../../../../../components/daterange/yearly"
import { DropDown } from "../../../../../components/inputs/dropdown"
import { getEchartsDummy, volumeData } from "../../../../../api"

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
  const [add, setadd] = useState(false)
  const newData = useRef()

  const [option, setOption] = useState(options)
  const [day, setDay] = useState()
  const [selectYear, setSelectedYear] = useState()
  const [selectedWeekly, setSelectedWeekly] = useState()

  function handleYear() {
    console.log("tes")
  }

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
    if (!day) {
      setIsCompare(false)
      console.log("fill the date range first")
    }

    if (CongestionData) {
      if (day) {
        addValueOnly()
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
    speedPos,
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
      ...options,
      xAxis: {
        ...options.xAxis,
        data:
          filter[speedPos] === "Hourly"
            ? CongestionData.speed[0].map((a) => {
                return convertToAMPM(a.slice(11, 13))
              })
            : filter[speedPos] === "Weekly"
            ? CongestionData.speed[0].map((a) => {
                const date = new Date(a)
                const options = { weekday: "long" }
                const dayName = date.toLocaleDateString("en-US", options)
                return dayName
              })
            : CongestionData.speed[0].map((a) => {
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
          areaStyle: {
            opacity: 0.1,
            color: "#625ADF",
          },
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
          areaStyle: {
            opacity: 0.1,
            color: "#7ACAF4",
          },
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
          areaStyle: {
            opacity: 0.1,
            color: "#FDB022",
          },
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
      ],
    }
    console.log("value only", tryData)
    setOption(tryData)
  }

  const addComparisonValue = () => {
    const newOption = {
      ...options,
      xAxis: {
        ...options.xAxis,
        data:
          filter[speedPos] === "Hourly"
            ? CongestionData.speed[0].map((a) => {
                return convertToAMPM(a.slice(11, 13))
              })
            : filter[speedPos] === "Weekly"
            ? CongestionData.speed[0].map((a) => {
                const date = new Date(a)
                const options = { weekday: "long" }
                const dayName = date.toLocaleDateString("en-US", options)
                return dayName
              })
            : CongestionData.speed[0].map((a) => {
                const date = new Date(a)
                const options = { month: "long" }
                const dayName = date.toLocaleDateString("en-US", options)
                return dayName
              }),
      },
    }
    // console.log(ComparedCongestionData.speed[1])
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
        {
          name: `Inbound`,
          areaStyle: {
            opacity: 0.1,
            color: "#625ADF",
          },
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
          areaStyle: {
            opacity: 0.1,
            color: "#7ACAF4",
          },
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
          areaStyle: {
            opacity: 0.1,
            color: "#FDB022",
          },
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
          areaStyle: {
            opacity: 0.1,
            color: "#625ADF",
          },
          data: CongestionData.speed[1]["Inbound"],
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
          data: CongestionData.speed[1]["Outbound"],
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
          data: CongestionData.speed[1]["Combine"],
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
    <div className={``}>
      <div className={`${styles.containerHeader}`}>
        <div className={`${styles.leftContent}`}>
          <div className={`${styles.switchButton}`}>
            <SwitchButton items={filter} pos={speedPos} setPos={setSpeedPos} />
          </div>

          {speedPos === 0 ? (
            <div className={`${styles.dateRange}`}>
              <div style={{ position: "relative", height: "100%" }}>
                <DailyDatePicker
                  value={day}
                  setValue={setDay}
                  handleApply={handleDailyPicker}
                />
              </div>
            </div>
          ) : speedPos === 1 ? (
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
              condition={filter[speedPos]}
              based={true}
            />
          </div> */}
          <div className={`${styles.compare}`}>
            <div
              style={{
                position: "relative",
                height: "100%",
                minWidth: "180px",
              }}
            >
              <DropDown
                name={comparison}
                items={[
                  "Previous Week",
                  "Previous Month",
                  "Previous Year",
                  "Custom Date Range",
                ]}
                setValue={setComparison}
                placeholder={"Compare"}
              />
            </div>
            {/* <div className="dropdown">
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
                      console.log("test");
                      option.legend.data.map((item) => {
                        if (item === "Inbound_1") {
                          removeComparisonValue(item);
                          setDateRange("");
                        }
                      });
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
                      addComparisonValue();
                      setDateRange("to 24 Feb - 30 Dec");
                      // setComparison((prevComparison) => [
                      //   ...prevComparison,
                      //   `Compare_${
                      //     comparison[comparison.length - 1] != undefined
                      //       ? parseInt(
                      //           comparison[comparison.length - 1].split("_")[1]
                      //         ) + 1
                      //       : 1
                      //   }`,
                      // ])
                      setCount(count + 1);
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
            </a> */}
          </div>
        </div>
        <div className={`${styles.rightContent}`}>
          <div
            style={{ position: "relative", height: "100%", minWidth: "180px" }}
          >
            <DropDown
              name={filterCentral}
              items={["Average", "Median"]}
              setValue={setFilterCentral}
              placeholder={""}
            />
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
                          ? item == "Inbound"
                            ? "circlepurple.svg"
                            : item == "Outbound"
                            ? "circleblue.svg"
                            : "circleyellow.svg"
                          : item.split("_")[0] == "Inbound"
                          ? "circlepurpledashed.svg"
                          : item.split("_")[0] == "Outbound"
                          ? "circlebluedashed.svg"
                          : "circleyellowdashed.svg"
                      }`}
                      width={15}
                      height={15}
                      alt={`/icons/${
                        key == "group0"
                          ? item == "Inbound"
                            ? "circlepurple.svg"
                            : item == "Outbound"
                            ? "circleblue.svg"
                            : "circleyellow.svg"
                          : item.split("_")[0] == "Inbound"
                          ? "circlepurpledashed.svg"
                          : item.split("_")[0] == "Outbound"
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
    // <div className="mx-4">
    //   <div className="mt-4 d-flex align-items-center justify-content-between">
    //     <div
    //       className="d-flex align-items-center justify-content-between"
    //       style={{ height: 48 }}
    //     >
    //       <SwitchButton items={filterTime} pos={pos} setPos={setPos} />

    // </div>
    // </div>
    //   {option.legend.data.map((item) =>
    //     `${item}` == `Inbound_${item.split("_")[1]}` ? (
    //       <div className=" mt-4 d-flex align-items-center " key={item}>
    //         <div style={{ width: "264px" }} className="text-center fw-bolder">
    //           Compared {item.split("_")[1]}
    //         </div>
    //         <DateRangePicker
    //           value={datetime}
    //           className="mt-2 mb-1 ms-4"
    //           style={{ width: "180px" }}
    //           onChange={(data) => setDatetime(data)}
    //           showOneCalendar
    //           format="dd-MM-yyyy"
    //           placeholder="select date"
    //           caretAs={MyIcon}
    //         />
    //         <button
    //           style={{ width: "180px", borderColor: "#DBDBDB" }}
    //           type="button"
    //           className="btn  ms-4"
    //           onClick={() => {
    //             removeComparisonValue(item);
    //           }}
    //         >
    //           Remove Comparison
    //         </button>
    //       </div>
    //     ) : (
    //       ""
    //     )
    //   )}

    //   <div className="mt-4">
    //     <div style={{ margin: 0, padding: 0 }}>
    //       <ReactEcharts
    //         style={{ margin: 0, padding: 0, width: "100%" }}
    //         option={option}
    //       />
    //     </div>
    //   </div>
    // </div>
  )
}
