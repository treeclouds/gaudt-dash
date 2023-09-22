import React, { useEffect, useRef, useState } from "react"
import ReactEcharts from "echarts-for-react"
import { data2, getData, options } from "../../../../dummy/optionsVolume"
import Image from "next/image"
import { MultipleSelect } from "../../../../components/inputs/multipleSelect"
import SwitchButton from "../../../../components/inputs/switchButton"
import { DateRangePicker } from "../../../../components/inputs/dateRange"
import styles from "./volume.module.css"
import { DateRangePicker2 } from "../../../../components/inputs/dateRange2"
import { DropDown } from "../../../../components/inputs/dropdown"
import DailyDatePicker from "../../../../components/daterange/daily"
import WeeklyDatePicker from "../../../../components/daterange/weekly"
import YearlyDatePicker from "../../../../components/daterange/yearly"
import { getEchartsDummy, volumeData } from "../../../../api"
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
  const [filterTransport, setFilterTransport] = useState([])
  const [option, setOption] = useState(options)
  const [day, setDay] = useState()
  const [selectYear, setSelectedYear] = useState()
  const [selectedWeekly, setSelectedWeekly] = useState()
  const [day2, setDay2] = useState()
  const [selectedWeekly2, setSelectedWeekly2] = useState()
  const [selectYear2, setSelectedYear2] = useState()
  const newData = useRef()
  const volumeOptions = [
    { label: "Bus / Truck", value: "bustruck", check: false },
    { label: "Car", value: "car", check: false },
    { label: "Motorcycle", value: "motorcycle", check: false },
  ]
  // TODO: change validation compare with the API data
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

  function handleYear() {
    console.log("tes")
  }

  function handleDailyPicker() {
    try {
      const con = filter[volumePos].split("ly")[0].toLowerCase()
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

  useEffect(() => {
    // if (filterTransport.length > volumeOptions.length) {
    //   setFilterTransport(["car"])
    // }

    async function getData() {
      try {
        const res = await fetch(
          filter[volumePos] === "Hourly"
            ? "https://api-dev.gaudt.com/tcnf/getdata?location=Balikpapan&direction=all&starttime=2023-02-01%2012:00:00%2B07:00&endtime=2023-02-03%2010:35:20%2B07:00&type=vol&period=hour&voltype=mode&average=median"
            : filter[volumePos] === "Weekly"
            ? "https://api-dev.gaudt.com/tcnf/getdata?location=Balikpapan&direction=all&starttime=2023-02-01%2012:00:00%2B07:00&endtime=2023-02-03%2010:35:20%2B07:00&type=vol&period=week&voltype=mode&average=median"
            : "https://api-dev.gaudt.com/tcnf/getdata?location=Balikpapan&direction=all&starttime=2023-02-01%2012:00:00%2B07:00&endtime=2023-02-03%2010:35:20%2B07:00&type=vol&period=month&voltype=mode&average=median"
        )
        const data = await res.json()
        console.log(data.dataset.source[0])
        console.log(
          data.dataset.source[0].map((a, i) => {
            return { [a]: data.dataset.source.slice(1).map((b) => b[i]) }
          })
        )
        const repairedData = data.dataset.source[0].map((a, i) => {
          return { [a]: data.dataset.source.slice(1).map((b) => b[i]) }
        })
        // console.log(data.dataset.source.map((a) => a[0]))
      } catch (error) {
        console.log(error)
      }
    }
    getData()

    if (isCompare === true) {
      addComparisonValue()
    } else {
      removeComparisonValue()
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
    const getFilter = filterTransport.map((a) => a.value)
    const newgetFilter = getFilter.map(
      (a) => `${traffic !== "Combine" ? traffic.split("bound")[0] : "T"}_${a}`
    )

    const newgetFilter2 = newgetFilter.map((a) => {
      return { [a]: CongestionData.volumeTest[1][a] }
    })

    //dipake untuk naro value array

    //dipake untuk naro di filterByKey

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
                return dayName.slice(0, 3)
              })
            : CongestionData.volumeTest[0].map((a) => {
                const date = new Date(a)
                const options = { month: "long" }
                const dayName = date.toLocaleDateString("en-US", options)
                return dayName.slice(0, 3)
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
  const addValueOnly2 = () => {
    const getFilter = filterTransport.map((a) => a.value)
    const newgetFilter = getFilter.map(
      (a) => `${traffic !== "Combine" ? traffic.split("bound")[0] : "T"}_${a}`
    )

    const newgetFilter2 = newgetFilter.map((a) => {
      return { [a]: CongestionData.volumeTest[1][a] }
    })

    //dipake untuk naro value array

    //dipake untuk naro di filterByKey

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
                return dayName.slice(0, 3)
              })
            : CongestionData.volumeTest[0].map((a) => {
                const date = new Date(a)
                const options = { month: "long" }
                const dayName = date.toLocaleDateString("en-US", options)
                return dayName.slice(0, 3)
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
    const getFilter = filterTransport.map((a) => a.value)
    const newgetFilter = getFilter.map(
      (a) => `${traffic !== "Combine" ? traffic.split("bound")[0] : "T"}_${a}`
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
                return dayName.slice(0, 3)
              })
            : CongestionData.volumeTest[0].map((a) => {
                const date = new Date(a)
                const options = { month: "long" }
                const dayName = date.toLocaleDateString("en-US", options)
                return dayName.slice(0, 3)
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
    <div className="mx-4">
      <div className="d-flex mt-4 n border rounded-pill ">
        <SwitchButton items={filter} pos={volumePos} setPos={setVolumePos} />
      </div>
      <div className=" mt-4 ">
        <div style={{ position: "relative" }}>
          {/* <DateRangePicker
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            CongestionData={CongestionData}
            setCongestionData={setCongestionData}
            condition={filter[volumePos]}
            based={true}
          /> */}
          {volumePos === 0 ? (
            <>
              <span className={`${styles.labelDate}`}>Select Date</span>
              <div
                style={{
                  position: "relative",
                  height: "48px",
                  marginTop: "8px",
                }}
              >
                <DailyDatePicker
                  value={day}
                  setValue={setDay}
                  handleApply={handleDailyPicker}
                />
              </div>
            </>
          ) : volumePos === 1 ? (
            <>
              <span className={`${styles.labelDate}`}>Select Date Range</span>
              <div
                style={{
                  position: "relative",
                  height: "48px",
                  marginTop: "8px",
                }}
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

          {volumePos === 0 ? (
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
          ) : volumePos === 1 ? (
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
                  handleApply={handleYear}
                />
              </div>
            </>
          )}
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
      <div className={`${styles.labelDate}`}>Traffic</div>
      <div className="mt-2" style={{ position: "relative" }}>
        <DropDown
          name={traffic}
          items={["Inbound", "Outbound", "Combine"]}
          setValue={setTraffic}
        />
      </div>
      <br />
      <div className={`${styles.labelDate}`}>Transportation</div>
      <div className="mt-2" style={{ position: "relative" }}>
        <MultipleSelect
          congestion={true}
          options={volumeOptions}
          filter={[...new Set(filterTransport)]}
          setFilter={setFilterTransport}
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
                onClick={() => showHideValue("bustruck")}
              >
                <div className={`${styles.icon}`}>
                  <Image
                    alt="/icons/circlepurple.svg"
                    src={"/icons/circlepurple.svg"}
                    width={12}
                    height={12}
                  />
                </div>
                <div className={`${styles.text}`}>Bus</div>
              </div>
            </div>
            <div className={`${styles.legendImage}`}>
              <div
                className={`${styles.lebelImage}`}
                onClick={() => showHideValue("car")}
              >
                <div className={`${styles.icon}`}>
                  <Image
                    alt="/icons/circleblue.svg"
                    src={"/icons/circleblue.svg"}
                    width={12}
                    height={12}
                  />
                </div>
                <div className={`${styles.text}`}>Car</div>
              </div>
            </div>
            <div className={`${styles.legendImage}`}>
              <div
                className={`${styles.lebelImage}`}
                onClick={() => showHideValue("motorcycle")}
              >
                <div className={`${styles.icon}`}>
                  <Image
                    alt="/icons/circleyellow.svg"
                    src={"/icons/circleyellow.svg"}
                    width={12}
                    height={12}
                  />
                </div>
                <div className={`${styles.text}`}>Motorcycle</div>
              </div>
            </div>
          </div>

          {isCompare ? (
            <div className={`${styles.basedLegend}`}>
              <div className={`${styles.labelLegend}`}>Compare: </div>
              <div className={`${styles.legendImage}`}>
                <div
                  className={`${styles.lebelImage}`}
                  onClick={() => showHideValue("bustruck_1")}
                >
                  <div className={`${styles.icon}`}>
                    <Image
                      alt="/icons/circlepurpledashed.svg"
                      src={"/icons/circlepurpledashed.svg"}
                      width={12}
                      height={12}
                    />
                  </div>
                  <div className={`${styles.text}`}>Bus</div>
                </div>
              </div>
              <div className={`${styles.legendImage}`}>
                <div
                  className={`${styles.lebelImage}`}
                  onClick={() => showHideValue("car_1")}
                >
                  <div className={`${styles.icon}`}>
                    <Image
                      alt="/icons/circlebluedashed.svg"
                      src={"/icons/circlebluedashed.svg"}
                      width={12}
                      height={12}
                    />
                  </div>
                  <div className={`${styles.text}`}>Car</div>
                </div>
              </div>
              <div className={`${styles.legendImage}`}>
                <div
                  className={`${styles.lebelImage}`}
                  onClick={() => showHideValue("motorcycle_1")}
                >
                  <div className={`${styles.icon}`}>
                    <Image
                      alt="/icons/circleyellowdashed.svg"
                      src={"/icons/circleyellowdashed.svg"}
                      width={12}
                      height={12}
                    />
                  </div>
                  <div className={`${styles.text}`}>Motorcycle</div>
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
