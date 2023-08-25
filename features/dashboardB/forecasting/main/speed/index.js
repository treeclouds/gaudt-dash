import React, { useEffect, useRef, useState } from "react"
import ReactEcharts from "echarts-for-react"

import { data2, getData, options } from "../../../../../dummy/optionsForecast"
import Image from "next/image"
import { MyIcon } from "../../../../../components/icon"
import SwitchButton from "../../../../../components/inputs/switchButton"
import { DateRangePicker } from "../../../../../components/inputs/dateRange"
import styles from "./speed.module.css"
export const Speed = ({
  inbound,
  outbound,
  total,
  time,
  pos,
  startForecast,
  historical,
  forecasting,
}) => {
  const [poss, setPoss] = useState(0)
  const filter = ["Hourly", "Daily", "Weekly"]
  const [option, setOption] = useState(options("speed"))
  const [filterCentral, setFilterCentral] = useState("Average")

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
    console.log(time)

    addValue()
  }, [time])

  function addValue() {
    var arr = time.map((a) => {
      return convertToAMPM(a.slice(11, 13))
    })
    var uniqueSigns = []
    var countDict = {}

    for (var i = 0; i < arr.length; i++) {
      var elem = arr[i]
      if (countDict.hasOwnProperty(elem)) {
        countDict[elem] += 1
        uniqueSigns.push(elem + "_" + countDict[elem])
      } else {
        countDict[elem] = 0
        uniqueSigns.push(elem)
      }
    }
    const timeFormat = uniqueSigns
    const newOption = {
      ...options("speed"),
      xAxis: {
        ...options("speed").xAxis,
        data: timeFormat,
      },
    }

    console.log()

    if (historical) {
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
            markLine: {
              symbol: "none",
              silent: true,
              label: { show: false },
              data: [
                {
                  type: "max",
                  name: "Line Marker",
                  valueIndex: 0,
                },
              ],
            },
            data: historical.inbound,
            type: "line",
            smooth: true,
            showSymbol: false,
            lineStyle: {
              normal: {
                width: 2.5,
                color: "#625ADF",
              },
            },
          },
          {
            name: `Outbound`,

            data: historical.outbound,
            type: "line",
            smooth: true,
            showSymbol: false,
            lineStyle: {
              normal: {
                width: 2.5,
                color: "#7ACAF4",
              },
            },
          },
          {
            name: `Combine`,

            data: historical.combine,
            type: "line",
            smooth: true,
            showSymbol: false,
            lineStyle: {
              normal: {
                width: 2.5,
                color: "#FDB022",
              },
            },
          },
          {
            name: `Inbound_forecasting`,

            data: [
              ...historical.inbound
                .map((a) => "-")
                .slice(0, historical.inbound.length - 1),
              historical.inbound[historical.inbound.length - 1],
              ...forecasting.inbound,
            ],
            type: "line",
            smooth: true,
            showSymbol: false,

            lineStyle: {
              normal: {
                type: "dashed",
                width: 1.5,
                color: "#625ADF",
              },
            },
          },
          {
            name: `Outbound_forecasting`,

            data: [
              ...historical.outbound
                .map((a) => "-")
                .slice(0, historical.outbound.length - 1),
              historical.outbound[historical.outbound.length - 1],
              ...forecasting.outbound,
            ],
            type: "line",
            smooth: true,
            showSymbol: false,
            lineStyle: {
              normal: {
                type: "dashed",
                width: 1.5,
                color: "#7ACAF4",
              },
            },
          },
          {
            name: `Combine_forecasting`,

            data: [
              ...historical.combine
                .map((a) => "-")
                .slice(0, historical.combine.length - 1),
              historical.combine[historical.combine.length - 1],
              ...forecasting.combine,
            ],
            type: "line",
            smooth: true,
            showSymbol: false,
            lineStyle: {
              normal: {
                type: "dashed",
                width: 1.5,
                color: "#FDB022",
              },
            },
          },
        ],
      }
      setOption(tryData)
    }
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
            <SwitchButton items={filter} pos={poss} setPos={setPoss} />
          </div>
          {/* <div className={`${styles.dateRange}`}>
            <DateRangePicker
              startDate={startDate}
              setStartDate={setStartDate}
              endDate={endDate}
              setEndDate={setEndDate}
            />
          </div> */}
        </div>
        <div className={`${styles.rightContent}`}>
          <div className="dropdown">
            <button
              className="d-flex justify-content-between align-items-center  border btn dropdown-toggle "
              style={{ width: "180px", height: "48px" }}
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Average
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
  )
}
