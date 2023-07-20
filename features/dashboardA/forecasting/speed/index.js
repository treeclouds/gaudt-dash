import React, { useEffect, useRef, useState } from "react"
import ReactEcharts from "echarts-for-react"
import { data2, getData, options } from "../../../../dummy/optionsForecast"
import Image from "next/image"
import styles from "./speed.module.css"

import SwitchButton from "../../../../components/inputs/switchButton"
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
  console.log(startForecast)
  const [poss, setPoss] = useState(0)
  const filter = ["Hourly", "Daily", "Weekly"]
  const [option, setOption] = useState(options())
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
    console.log(time)
    const newOption = {
      ...options(timeFormat[startForecast], timeFormat.length, startForecast),
      xAxis: {
        ...options(timeFormat[startForecast], timeFormat.length, startForecast)
          .xAxis,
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

            data: inbound,
            type: "line",
            smooth: true,
            showSymbol: false,
            markLine: {
              symbol: "none",
              silent: true,
              label: { show: false },
              data: [
                {
                  type: "average",
                  name: "Line Marker",
                  valueIndex: 0,
                },
              ],
            },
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

            data: outbound,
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

            data: total,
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

  return (
    <div className="mx-4">
      <div className="d-flex mt-4 n border rounded-pill ">
        <SwitchButton items={filter} pos={poss} setPos={setPoss} />
      </div>
      <div className=" mt-4 text-dark fw-bolder">Central Tendency</div>
      <div className="dropdown mt-2">
        <button
          className="d-flex justify-content-between align-items-center  border btn btn-light dropdown-toggle "
          style={{ width: "100%" }}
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
