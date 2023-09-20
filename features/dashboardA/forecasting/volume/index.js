import React, { useEffect, useRef, useState } from "react"
import ReactEcharts from "echarts-for-react"
import { data2, getData, options } from "../../../../dummy/optionsForecast"
import Image from "next/image"
import { MultipleSelect } from "../../../../components/inputs/multipleSelect"
import SwitchButton from "../../../../components/inputs/switchButton"
import styles from "./volume.module.css"
import { DropDown } from "../../../../components/inputs/dropdown"

export const Volume = ({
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
  const [filterTransport, setFilterTransport] = useState([])
  const [option, setOption] = useState(options())
  const [traffic, setTraffic] = useState("Inbound")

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
    time ? addValue() : ""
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

  return (
    <div className="mx-4">
      <div className="d-flex mt-4 n border rounded-pill ">
        <SwitchButton items={filter} pos={poss} setPos={setPoss} />
      </div>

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
          options={[
            { label: "Car", value: "car", check: false },
            { label: "Bus", value: "bus", check: false },
            { label: "Jet", value: "jet", check: false },
          ]}
          filter={filterTransport}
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
