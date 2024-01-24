import React, { useEffect, useRef, useState } from "react"
import ReactEcharts from "echarts-for-react"
import { MultipleSelect } from "../../../../components/inputs/multipleSelect"
import SwitchButton from "../../../../components/inputs/switchButton"
import styles from "./volume.module.css"
import { DropDown } from "../../../../components/inputs/dropdown"
import moment from "moment/moment"

export const Volume = ({ filterName }) => {
  const [poss, setPoss] = useState(0)
  const filter = ["Hourly", "Daily", "Weekly"]
  const [filterTransport, setFilterTransport] = useState([
    { label: "Bus/Truck", value: "bustruck", check: true },
    { label: "Car", value: "car", check: true },
    { label: "Motorcycle", value: "motorcycle", check: true },
  ])
  const [traffic, setTraffic] = useState("Inbound")
  const [dataLineVolume, setDataLineVolume] = useState()

  useEffect(() => {
    async function getDataLine() {
      try {
        const res =
          filter[poss] === filter[0]
            ? await fetch(
                `https://api.gaudt.com/tcnf/livetraffic_forecast?city=Jakarta&location=${filterName[0].value}&direction=all&type=vol&period=hour`
              )
            : filter[poss] === filter[1]
            ? await fetch(
                `https://api.gaudt.com/tcnf/livetraffic_forecast?city=Jakarta&location=${filterName[0].value}&direction=all&type=vol&period=day`
              )
            : await fetch(
                `https://api.gaudt.com/tcnf/livetraffic_forecast?city=Jakarta&location=${filterName[0].value}&direction=all&type=vol&period=week`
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
        let time = AllData[1].Short_time

        if(filter[poss] == "Daily") {
          time = AllData[0].Time;
          
          for (var i = 0; i < time.length; i++) {
            time[i] = moment(time[i].toString()).format("dddd (DD MMM YYYY)");
          }
        }

        const inbound = [
          {
            name: "Car",
            showSymbol: false,
            type: "line",
            smooth: true,
            data: AllData[2].In_car,
            markLine: {
              symbol: "none",
              lineStyle: { color: "red" },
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
          },
          {
            name: "Car",
            showSymbol: false,
            type: "line",
            smooth: true,
            lineStyle: {
              type: "dashed",
            },
            data: [
              ...AllData[2].In_car.map((a) => "").slice(0, -1),
              AllData[2].In_car[AllData[2].In_car.length - 1],
              ...AllData[11].In_car_forecast,
            ],
          },
          {
            name: "Motorcycle",
            showSymbol: false,
            type: "line",
            smooth: true,
            markLine: {
              symbol: "none",
              lineStyle: { color: "red" },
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
            data: AllData[3].In_motorcycle,
          },
          {
            name: "Motorcycle",
            showSymbol: false,
            type: "line",
            smooth: true,
            lineStyle: {
              type: "dashed",
            },
            data: [
              ...AllData[3].In_motorcycle.map((a) => "").slice(0, -1),
              AllData[3].In_motorcycle[AllData[3].In_motorcycle.length - 1],
              ...AllData[12].In_motorcycle_forecast,
            ],
          },
          {
            name: "Bus/Truck",
            showSymbol: false,
            type: "line",
            smooth: true,
            markLine: {
              symbol: "none",
              lineStyle: { color: "red" },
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
            data: AllData[4].In_bustruck,
          },
          {
            name: "Bus/Truck",
            showSymbol: false,
            type: "line",
            smooth: true,
            lineStyle: {
              type: "dashed",
            },
            data: [
              ...AllData[4].In_bustruck.map((a) => "").slice(0, -1),
              AllData[4].In_bustruck[AllData[4].In_bustruck.length - 1],
              ...AllData[13].In_bustruck_forecast,
            ],
          },
        ]

        const outbound = [
          {
            name: "Car",
            showSymbol: false,
            type: "line",
            smooth: true,
            data: AllData[5].Out_car,
            markLine: {
              symbol: "none",
              lineStyle: { color: "red" },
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
          },
          {
            name: "Car",
            showSymbol: false,
            type: "line",
            smooth: true,
            lineStyle: {
              type: "dashed",
            },
            data: [
              ...AllData[5].Out_car.map((a) => "").slice(0, -1),
              AllData[5].Out_car[AllData[5].Out_car.length - 1],
              ...AllData[14].Out_car_forecast,
            ],
          },
          {
            name: "Motorcycle",
            showSymbol: false,
            type: "line",
            smooth: true,
            markLine: {
              symbol: "none",
              lineStyle: { color: "red" },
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
            data: AllData[6].Out_motorcycle,
          },
          {
            name: "Motorcycle",
            showSymbol: false,
            type: "line",
            smooth: true,
            lineStyle: {
              type: "dashed",
            },
            data: [
              ...AllData[6].Out_motorcycle.map((a) => "").slice(0, -1),
              AllData[6].Out_motorcycle[AllData[6].Out_motorcycle.length - 1],
              ...AllData[15].Out_motorcycle_forecast,
            ],
          },
          {
            name: "Bus/Truck",
            showSymbol: false,
            type: "line",
            smooth: true,
            markLine: {
              symbol: "none",
              lineStyle: { color: "red" },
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
            data: AllData[7].Out_bustruck,
          },
          {
            name: "Bus/Truck",
            showSymbol: false,
            type: "line",
            smooth: true,
            lineStyle: {
              type: "dashed",
            },
            data: [
              ...AllData[7].Out_bustruck.map((a) => "").slice(0, -1),
              AllData[7].Out_bustruck[AllData[7].Out_bustruck.length - 1],
              ...AllData[16].Out_bustruck_forecast,
            ],
          },
        ]
        const combine = [
          {
            name: "Car",
            showSymbol: false,
            type: "line",
            smooth: true,
            data: AllData[8].T_car,
            markLine: {
              symbol: "none",
              lineStyle: { color: "red" },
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
          },
          {
            name: "Car",
            showSymbol: false,
            type: "line",
            smooth: true,
            lineStyle: {
              type: "dashed",
            },
            data: [
              ...AllData[8].T_car.map((a) => "").slice(0, -1),
              AllData[8].T_car[AllData[8].T_car.length - 1],
              ...AllData[17].T_car_forecast,
            ],
          },
          {
            name: "Motorcycle",
            showSymbol: false,
            type: "line",
            smooth: true,
            markLine: {
              symbol: "none",
              lineStyle: { color: "red" },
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
            data: AllData[9].T_motorcycle,
          },
          {
            name: "Motorcycle",
            showSymbol: false,
            type: "line",
            smooth: true,
            lineStyle: {
              type: "dashed",
            },
            data: [
              ...AllData[9].T_motorcycle.map((a) => "").slice(0, -1),
              AllData[9].T_motorcycle[AllData[9].T_motorcycle.length - 1],
              ...AllData[18].T_motorcycle_forecast,
            ],
          },
          {
            name: "Bus/Truck",
            showSymbol: false,
            type: "line",
            smooth: true,
            markLine: {
              symbol: "none",
              lineStyle: { color: "red" },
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
            data: AllData[10].T_bustruck,
          },
          {
            name: "Bus/Truck",
            showSymbol: false,
            type: "line",
            smooth: true,
            lineStyle: {
              type: "dashed",
            },
            data: [
              ...AllData[10].T_bustruck.map((a) => "").slice(0, -1),
              AllData[10].T_bustruck[AllData[10].T_bustruck.length - 1],
              ...AllData[19].T_bustruck_forecast,
            ],
          },
        ]

        const getData =
          traffic === "Inbound"
            ? inbound
            : traffic === "Outbound"
            ? outbound
            : combine
        const transport = filterTransport.map((a) => a.label)
        const get = []
        transport.map((a) => get.push(...getData.filter((b) => a === b.name)))
        const getData2 = {
          color: ["#625ADF", "#FDB022", "#7ACAF4"].reverse(),
          xAxis: {
            type: "category",
            data: time,
            axisLabel: {
              formatter: function(value) {
                return (filter[poss] == "Daily" ? value.substring(0,3) : value);
              },
              position: "bottom", // Position can be 'top', 'bottom', 'middle'
              offset: 0, // You can adjust this value to move the label closer or farther from the tick
              interval: Math.floor(time.length / 5) - 1, // Show only 5 labels
            },
          },
          yAxis: {
            type: "value",
          },
          legend: {
            data: ["Bus/Truck", "Car", "Motorcycle"],
            icon: "circle",
          },
          tooltip: {
            trigger: "axis",
            formatter: (a) => {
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
              const data = a.map((b) => [
                b.seriesName.replace("", ""),
                b.value,
                b.marker,
                b.axisValue,
              ])
              const data2 = makeArrayUnique(data).filter((a) => a[1] !== "")
              let string = ""
              data2.map((a) => {
                string += `<div>${a[2]} ${a[0]}: <b>${a[1]}</b></div>`
              })
              return `<div class="mb-1"><b>${data2[0][3]}</b></div><div class="tooltip-item__wrapper">${string}</div>`
            },
          },
          series: get,
        }
        setDataLineVolume(getData2)
      } catch (error) {
        console.log(error)
      }
    }
    getDataLine()
  }, [filterName, poss, traffic, filterTransport])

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
            { label: "Bus/Truck", value: "bustruck", check: true },
            { label: "Car", value: "car", check: true },
            { label: "Motorcycle", value: "motorcycle", check: true },
          ]}
          filter={filterTransport}
          setFilter={setFilterTransport}
        />
      </div>
      <div className={`${styles.chartContainer}`}>
        <div className={`${styles.chart}`}>
          {dataLineVolume ? (
            <ReactEcharts
              style={{
                margin: 0,
                padding: 0,
                width: "150%",
                height: "100%",
                scale: ".75",
                left: "-73%",
                transform: "translateX(50%)",
              }}
              option={dataLineVolume}
              notMerge={true}
            />
          ) : (
            <>no data</>
          )}
        </div>
      </div>
    </div>
  )
}
