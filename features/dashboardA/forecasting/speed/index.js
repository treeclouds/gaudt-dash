import React, { useEffect, useRef, useState } from "react"
import ReactEcharts from "echarts-for-react"
import { options } from "../../../../dummy/optionsForecast"
import Image from "next/image"
import styles from "./speed.module.css"
import moment from "moment/moment"

import SwitchButton from "../../../../components/inputs/switchButton"

export const Speed = ({ time, filterName }) => {
  const [poss, setPoss] = useState(0)
  const filter = ["Hourly", "Daily", "Weekly"]
  const [option, setOption] = useState(options("speed"))
  const [filterCentral, setFilterCentral] = useState("Median")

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
    async function getDataLine() {
      try {
        const res =
          filter[poss] === filter[0]
            ? await fetch(
                `https://api.gaudt.com/tcnf/livetraffic_forecast?city=Jakarta&location=${
                  filterName[0].value
                }&direction=all&type=speed&average=${filterCentral.toLowerCase()}&period=hour`
              )
            : filter[poss] === filter[1]
            ? await fetch(
                `https://api.gaudt.com/tcnf/livetraffic_forecast?city=Jakarta&location=${
                  filterName[0].value
                }&direction=all&type=speed&average=${filterCentral.toLowerCase()}&period=day`
              )
            : await fetch(
                `https://api.gaudt.com/tcnf/livetraffic_forecast?city=Jakarta&location=${
                  filterName[0].value
                }&direction=all&type=speed&average=${filterCentral.toLowerCase()}&period=week`
              )
        const data = await res.json()
        const dataOnly = data.dataset.source
        const name = data.dataset.source[0]
        const AllData = name.map((a, i) => {
          return {
            [a]: dataOnly
              .slice(1)
              .map((b) => b[i])
              .filter((c) => c !== "-"),
          }
        })
        addValueForecastingSpeed(AllData, filter[poss])
      } catch (error) {
        console.log(error)
      }
    }
    getDataLine()
  }, [time, poss, filterName, filterCentral])

  function addValueForecastingSpeed(getData, type) {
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

    let timeLabel = getData[1].Short_time;

    if(type == "Daily") {
      timeLabel = getData[0].Time;
      console.log(timeLabel.length);
      for (var i = 0; i < timeLabel.length; i++) {
        timeLabel[i] = moment(timeLabel[i].toString()).format("dddd (DD MMM YYYY)");
      }
    }

    const newOption = {
      ...options("speed"),
      xAxis: {
        ...options("speed").xAxis,
        data: timeLabel,
        boundaryGap: false,
        axisLabel: {
          formatter: function(value) {
            return (type == "Daily" ? value.substring(0,3) : value);
          },
          interval: 1, // Show only 5 labels
        },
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
          data: getData[2].Inbound,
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

          data: getData[3].Outbound,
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

          data: getData[4].Total,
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
            ...getData[2].Inbound.map((a) => "-").slice(
              0,
              getData[2].Inbound.length - 1
            ),
            getData[2].Inbound[getData[2].Inbound.length - 1],
            ...getData[5].Inbound_forecast,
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
            ...getData[3].Outbound.map((a) => "-").slice(
              0,
              getData[3].Outbound.length - 1
            ),
            getData[3].Outbound[getData[3].Outbound.length - 1],
            ...getData[6].Outbound_forecast,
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
            ...getData[4].Total.map((a) => "-").slice(
              0,
              getData[4].Total.length - 1
            ),
            getData[4].Total[getData[4].Total.length - 1],
            ...getData[7].Total_forecast,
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

  return (
    <div className="mx-4">
      <div className="d-flex mt-4 n border rounded-pill ">
        <SwitchButton items={filter} pos={poss} setPos={setPoss} />
      </div>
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
            style={{
              margin: 0,
              padding: 0,
              width: "140%",
              height: "100%",
              scale: ".83",
              top: "-10%",
              left: "-77%",
              transform: "translateX(50%)",
            }}
            option={option}
          />
        </div>
      </div>
    </div>
  )
}
