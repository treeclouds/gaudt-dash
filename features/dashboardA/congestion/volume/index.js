import React, { useEffect, useRef, useState } from "react"
import ReactEcharts from "echarts-for-react"
import { data2, getData, options } from "../../../../dummy/optionsB"
import Image from "next/image"
import { MultipleSelect } from "../../../../components/inputs/multipleSelect"
import { SwitchButton } from "../../../../components/inputs/switchButton"
import { DateRangePicker } from "../../../../components/inputs/dateRange"
import styles from "./volume.module.css"
import { DateRangePicker2 } from "../../../../components/inputs/dateRange2"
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
  const [filterTransport, setFilterTransport] = useState(["car"])
  const [option, setOption] = useState(options)
  const newData = useRef()
  const volumeOptions = [
    { label: "car", value: "car" },
    { label: "motorcycle", value: "motorcycle" },
    { label: "bustruck", value: "bustruck" },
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

  useEffect(() => {
    if (filterTransport.length > volumeOptions.length) {
      setFilterTransport(["car"])
    }

    // setFilterTransport([...new Set(filterTransport)])
    if (!startDate & !endDate) {
      setIsCompare(false)
      console.log("fill the date range first")
    }

    if (CongestionData) {
      // start test
      if (startDate & endDate) {
        setOption({
          ...options,
          xAxis: {
            ...options.xAxis,
            data:
              filter[volumePos] === "Hourly"
                ? CongestionData.volume[0].map((a) => {
                    return convertToAMPM(a.slice(11, 13))
                  })
                : filter[volumePos] === "Weekly"
                ? CongestionData.volume[0].map((a) => {
                    const date = new Date(a)
                    const options = { weekday: "long" }
                    const dayName = date.toLocaleDateString("en-US", options)
                    return dayName
                  })
                : CongestionData.volume[0].map((a) => {
                    const date = new Date(a)
                    const options = { month: "long" }
                    const dayName = date.toLocaleDateString("en-US", options)
                    return dayName
                  }),
          },
        })
        console.log("the data example 1", {
          ...options,
          xAxis: {
            ...options.xAxis,
            data:
              filter[volumePos] === "Hourly"
                ? CongestionData.volume[0].map((a) => {
                    return convertToAMPM(a.slice(11, 13))
                  })
                : filter[volumePos] === "Weekly"
                ? CongestionData.volume[0].map((a) => {
                    const date = new Date(a)
                    const options = { weekday: "long" }
                    const dayName = date.toLocaleDateString("en-US", options)
                    return dayName
                  })
                : CongestionData.volume[0].map((a) => {
                    const date = new Date(a)
                    const options = { month: "long" }
                    const dayName = date.toLocaleDateString("en-US", options)
                    return dayName
                  }),
          },
        })
        const newData = option.series.map((serie) => ({
          ...serie,
          data: CongestionData.volume[1][serie.name],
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

      //end test
      console.log("vol congestion", CongestionData.volumeTest)
      console.log("vol congestion", CongestionData)
      const getFilter = [...new Set(filterTransport)]
      const newgetFilter = getFilter.map(
        (a) => `${traffic !== "Combine" ? traffic.split("bound")[0] : "T"}_${a}`
      )
      console.log(newgetFilter)
      console.log(option)
    } else {
      console.log(option)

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

  const addComparisonValue = () => {
    const data = ["Inbound", "Outbound", "Combine"]
    const newOption = {
      ...options,
      xAxis: {
        ...options.xAxis,
        data:
          filter[volumePos] === "Hourly"
            ? CongestionData.volume[0].map((a) => {
                return convertToAMPM(a.slice(11, 13))
              })
            : filter[volumePos] === "Weekly"
            ? CongestionData.volume[0].map((a) => {
                const date = new Date(a)
                const options = { weekday: "long" }
                const dayName = date.toLocaleDateString("en-US", options)
                return dayName
              })
            : CongestionData.volume[0].map((a) => {
                const date = new Date(a)
                const options = { month: "long" }
                const dayName = date.toLocaleDateString("en-US", options)
                return dayName
              }),
      },
    }
    console.log(newOption)
    // console.log(ComparedCongestionData.volume[1])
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
          data: CongestionData.volume[1]["Inbound"],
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
          data: CongestionData.volume[1]["Outbound"],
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
          data: CongestionData.volume[1]["Combine"],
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
          data: ComparedCongestionData.volume[1]["Inbound"],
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
          data: ComparedCongestionData.volume[1]["Outbound"],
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
          data: ComparedCongestionData.volume[1]["Combine"],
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
        <SwitchButton items={filter} pos={volumePos} setPos={setVolumePos} />
      </div>
      <div className=" mt-4 ">
        <span className="text-dark fw-bolder ">Date Range</span>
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
        {isCompare === false ? (
          <span className="text-secondary " style={{ fontSize: 12 }}>
            Add Comparison?{" "}
            <a href="#">
              <span
                className="fw-bolder "
                style={{ color: "#625ADF" }}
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
          <span className="text-dark fw-bolder">Compared Date Range</span>
          <DateRangePicker2
            ComparedstartDate={ComparedstartDate}
            setComparedStartDate={setComparedStartDate}
            ComparedendDate={ComparedendDate}
            setComparedEndDate={setComparedEndDate}
            ComparedCongestionData={ComparedCongestionData}
            setComparedCongestionData={setComparedCongestionData}
            condition={filter[volumePos]}
            // based={false}
          />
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

      <div className=" mt-4 text-dark fw-bolder">Traffic</div>
      <div className="dropdown mt-2">
        <button
          className="d-flex justify-content-between align-items-center  border btn btn-light dropdown-toggle "
          style={{ width: "100%" }}
          type="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          {traffic}
        </button>
        <ul className="dropdown-menu" style={{ width: "100%" }}>
          <li onClick={() => setTraffic("Inbound")}>
            <a className="dropdown-item" href="#">
              Inbound
            </a>
          </li>
          <li onClick={() => setTraffic("Outbound")}>
            <a className="dropdown-item" href="#">
              Outbound
            </a>
          </li>
          <li onClick={() => setTraffic("Combine")}>
            <a className="dropdown-item" href="#">
              Combine
            </a>
          </li>
        </ul>
      </div>
      <div className=" mt-4 text-dark fw-bolder">Transportation</div>
      <div className="mt-2">
        <MultipleSelect
          options={volumeOptions}
          filter={[...new Set(filterTransport)]}
          setFilter={setFilterTransport}
        />
      </div>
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
            style={{ margin: 0, padding: 0, width: "100%" }}
            option={option}
          />
        </div>
      </div>
    </div>
  )
}
