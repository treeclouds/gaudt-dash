import React, { useEffect, useState } from "react"
import { Container, Filter, FilterComponent, ScrollParent } from "./element"
import WeeklyDatePicker from "../../daterange/weekly"
import Image from "next/image"
import ReactEcharts from "echarts-for-react"
import { Table } from "./Table"
import { Map } from "./Map"
import { DropDown } from "../../inputs/dropdown"
import {
  getLocations,
  getModeSplit,
  getODTRend,
  getODTravelTime,
  getOriginDestinations,
  getTotalTrip,
} from "./getAPI"

const dummy1 = {
  tooltip: {
    trigger: "axis",
    formatter: (a) => {
      return `<div style='color:#101828; min-width:100px;'>
      <div style='margin-bottom:10px; font-weight:bold;'>${a[0].name}</div>
      <b>Selected:</b><br/>
      ${a[0].marker}${a[0].seriesName}: <b>${a[0].data}</b><br/>
      ${a[1].marker}${a[1].seriesName}: <b>${a[1].data}</b>
      </div>`
    },
  },
  color: ["#625ADF", "#64B6E1"],
  legend: { data: ["line1", "line2"], icon: "circle", left: "0%" },
  xAxis: {
    type: "category",
    data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
  yAxis: {
    type: "value",
  },
  series: [
    {
      name: "line1",
      data: [820, 932, 901, 934, 1290, 1330, 1320],
      type: "line",
      smooth: true,
      showSymbol: false,
    },
    {
      name: "line2",
      data: [723, 131, 503, 335, 1289, 340, 310],
      type: "line",
      smooth: true,
      showSymbol: false,
    },
  ],
}

const colorList = [
  "#4f81bd",
  "#c0504d",
  "#9bbb59",
  "#604a7b",
  "#948a54",
  "#e46c0b",
]
const data = [
  [10, 16, 3],
  [16, 18, 15],
  [18, 26, 12],
  [26, 32, 22],
  [32, 56, 7],
  [56, 62, 17],
].map(function (item, index) {
  return {
    value: item,
    itemStyle: {
      color: "#625ADF",
      barBorderRadius: [3, 3, 0, 0],
    },
  }
})
const dummy2 = {
  tooltip: {},
  xAxis: {
    scale: true,
  },
  yAxis: {},
  series: [
    {
      type: "custom",
      renderItem: function (params, api) {
        var yValue = api.value(2)
        var start = api.coord([api.value(0), yValue])
        var size = api.size([api.value(1) - api.value(0), yValue])
        var style = api.style()
        return {
          type: "rect",
          shape: {
            x: start[0],
            y: start[1],
            width: size[0],
            height: size[1],
          },
          style: style,
        }
      },
      label: {
        show: true,
        position: "top",
      },
      dimensions: ["Time1", "Time2", "Total"],
      encode: {
        x: [0, 1],
        y: 2,
        tooltip: [0, 1, 2],
        itemName: 3,
      },
      data: data,
      itemStyle: {
        barBorderRadius: [3, 3, 0, 0],
      },
    },
  ],
}

const dummy3 = {
  tooltip: {
    trigger: "item",
    formatter:
      "<div style='padding:5px 0px; color:#101828; min-width:100px;'><span style='font-weight:600;'>{b}</span><div style='margin:5px 0 ;border-top:1px solid #E4E7EC;'></div>Total:<b>{c}</b></div>",
  },
  xAxis: {
    type: "category",
    data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
  yAxis: {
    type: "value",
  },
  series: [
    {
      data: [120, 200, 150, 80, 70, 110, 130],
      type: "bar",
      itemStyle: {
        color: "#7ACAF4",
        barBorderRadius: [3, 3, 0, 0],
      },
    },
  ],
}

const dummy4 = {
  tooltip: {
    trigger: "item",
    formatter:
      "<div style='padding:5px 0px; color:#101828; min-width:100px;'><span style='font-weight:600;'>{b}</span><div style='margin:5px 0 ;border-top:1px solid #E4E7EC;'></div>Total:<b>{c}</b></div>",
  },
  legend: {
    orient: "vertical",
    bottom: "0%",
    left: "40%",
    icon: "circle",
  },

  series: [
    {
      label: {
        position: "inner",
        formatter: "{d}%",
        color: "white",
      },
      type: "pie",
      radius: "50%",
      data: [
        {
          value: 1048,
          name: `Search Engine`,
        },
        { value: 735, name: "Direct" },
        { value: 30, name: "Email" },
        { value: 484, name: "Union Ads" },
      ],
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: "rgba(0, 0, 0, 0.5)",
        },
      },
    },
  ],
}

export const CommutingPattern = () => {
  const [selectedWeekly, setSelectedWeekly] = useState()
  const [barStat, setBarStat] = useState(true)
  const [showTable, setShowTable] = useState(true)
  const [ODstring, setODstring] = useState()
  const [allData, setAllData] = useState()
  const [falseTrue, setFalseTrue] = useState(true)
  const [OD, setOD] = useState()
  const [ODC, setODC] = useState()
  const [origin, setOrigin] = useState()
  const [destination, setDestination] = useState()
  const [totalTrip, setTotalTrip] = useState()
  const [ODTrend, setODTrend] = useState()
  const [totalTravel, setTotalTravel] = useState()
  const [modeSplit, setModeSplit] = useState()

  useEffect(() => {
    async function getData1() {
      try {
        const data = await getOriginDestinations()
        const newData = data.dataset.source
          .slice(1)
          .map((a) => `${a[0]} >> ${a[2]}`)
        setOD(newData)
        setAllData(data.dataset.source.slice(1))
        // console.log(newData.map((a) => a.split(" >> ")))
        // console.log(data?.dataset.source[0].count)
      } catch (error) {
        console.log(error)
      }
    }
    async function getData2(ODC) {
      try {
        const data = await getODTRend({ ODC })
        const hour = data.source.slice(1).map((a) => a[0])
        const value = data.source.slice(1).map((a) => a[1])
        // console.log(data?.dataset.source[0].count)
        setODTrend({
          tooltip: {
            trigger: "axis",
            // formatter: (a) => {
            //   return `<div style='color:#101828; min-width:100px;'>
            //   <div style='margin-bottom:10px; font-weight:bold;'>${a[0].name}</div>
            //   <b>Selected:</b><br/>
            //   ${a[0].marker}${a[0].seriesName}: <b>${a[0].data}</b><br/>
            //   // ${a[1].marker}${a[1].seriesName}: <b>${a[1].data}</b>
            //   </div>`
            // },
          },
          color: ["#625ADF", "#64B6E1"],
          legend: { data: ["line1"], icon: "circle", left: "0%" },
          xAxis: {
            type: "category",
            data: hour,
          },
          yAxis: {
            type: "value",
          },
          series: [
            {
              name: "line1",
              data: value,
              type: "line",
              smooth: true,
              showSymbol: false,
            },
            // {
            //   name: "line2",
            //   data: [723, 131, 503, 335, 1289, 340, 310],
            //   type: "line",
            //   smooth: true,
            //   showSymbol: false,
            // },
          ],
        })
      } catch (error) {
        console.log(error)
      }
    }

    async function getData3(ODC, barStat) {
      try {
        const data = await getODTravelTime({ ODC, jakarta: barStat })
        console.log("get data", data)
        const X1 = data.dataset.source
          .slice(1)
          .map((a) =>
            parseFloat(a[0].split(",")[0].slice(1, -1))
              ? parseFloat(a[0].split(",")[0].slice(1, -1))
              : 0
          )
        const X2 = data.dataset.source
          .slice(1)
          .map((a, i) =>
            parseFloat(a[0].split(",")[1].slice(1, -1))
              ? parseFloat(a[0].split(",")[1].slice(1, -1))
              : X1[i] + 10
          )
        console.log("x1 x2", X1, X2)
        // console.log(
        //   "Total",
        //   data.dataset.source.slice(1).map((a, i) => [X1[i], X2[i], a[1]])
        // )
        console.log(
          "tes2",
          data.dataset.source
            .slice(1)
            .map((a, i) => [X1[i], X2[i], a[1], "Train"])
        )

        setTotalTravel({
          color: [barStat ? "#625ADF" : "#7ACAF4"],
          tooltip: {
            formatter: (a) => {
              console.log(a)
              return `<div style='padding:5px 0px; color:#101828; min-width:100px;'><span style='font-weight:600;'>${a.data[3]}</span><div style='margin:5px 0 ;border-top:1px solid #E4E7EC;'></div>Time: <b>${a.data[0]}-${a.data[1]} Minutes</b>
              <br/>
              Total: <b>${a.data[2]}</b>
              </div>`
            },
          },
          xAxis: {
            scale: true,
          },
          yAxis: {},
          series: [
            {
              type: "custom",
              renderItem: function (params, api) {
                var yValue = api.value(2)
                var start = api.coord([api.value(0), yValue])
                var size = api.size([api.value(1) - api.value(0), yValue])
                var style = api.style()
                return {
                  type: "rect",
                  shape: {
                    x: start[0],
                    y: start[1],
                    width: size[0],
                    height: size[1],
                  },
                  style: style,
                }
              },
              label: {
                show: true,
                position: "top",
              },
              dimensions: ["Time1", "Time2", "Total"],
              encode: {
                x: [0, 1],
                y: 2,
                tooltip: [0, 1, 2],
                itemName: 3,
              },
              data: data.dataset.source
                .slice(1)
                .map((a, i) => [X1[i], X2[i], a[1], "Train"]),
            },
          ],
        })
      } catch (error) {
        console.log(error)
      }
    }

    async function getData4(ODC) {
      try {
        const data = await getModeSplit({ ODC })
        const item = data.dataset.source.slice(1).map((a) => a[0])
        const value = data.dataset.source.slice(1).map((a) => a[1])
        const combine = value.map((a, i) => {
          return { name: item[i], value: a }
        })
        setModeSplit({
          tooltip: {
            trigger: "item",
            formatter:
              "<div style='padding:5px 0px; color:#101828; min-width:100px;'><span style='font-weight:600;'>{b}</span><div style='margin:5px 0 ;border-top:1px solid #E4E7EC;'></div>Total: <b>{c}</b></div>",
          },
          legend: {
            orient: "vertical",
            bottom: "0%",
            left: "40%",
            icon: "circle",
          },

          series: [
            {
              label: {
                position: "inner",
                formatter: "{d}%",
                color: "white",
              },
              type: "pie",
              radius: "50%",
              data: combine,
              emphasis: {
                itemStyle: {
                  shadowBlur: 10,
                  shadowOffsetX: 0,
                  shadowColor: "rgba(0, 0, 0, 0.5)",
                },
              },
            },
          ],
        })
      } catch (error) {
        console.log(error)
      }
    }

    if (ODstring) {
      const data = ODstring.split(" >> ")

      // console.log())
      const OriginDestinationCount = allData.filter(
        (a) => a[0] === data[0] && a[2] === data[1]
      )[0]
      getData2(OriginDestinationCount)
      getData3(OriginDestinationCount, barStat)
      getData4(OriginDestinationCount)
      setODC(OriginDestinationCount)
      setTotalTrip(OriginDestinationCount[4])
    }
    // getLoc()
    getData1()
    // console.log(falseTrue)
  }, [falseTrue, ODstring, barStat])

  return (
    <Container>
      <div
        style={{
          display: "flex",
        }}
      >
        <div
          style={{
            width: "75%",
            height: 879,
          }}
        >
          <FilterComponent>
            <Filter>
              <div className="t14-medium">Layer</div>
              <div
                style={{
                  // width: 202,
                  height: 52,
                }}
              >
                <DropDown
                  name={ODstring}
                  items={OD}
                  setValue={setODstring}
                  falseTrue={falseTrue}
                  setFalseTrue={setFalseTrue}
                  menu={"CP"}
                />
              </div>
              <div
                style={{
                  height: 52,
                }}
              >
                <WeeklyDatePicker
                  value={selectedWeekly}
                  setValue={setSelectedWeekly}
                />
              </div>
              <div
                onClick={() => setShowTable(!showTable)}
                style={{
                  width: 152,
                  backgroundColor: "#625ADF",
                  height: 52,
                  borderRadius: 40,
                  fontSize: 16,
                  color: "white",
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {showTable ? "Show as Map" : "Show as Table"}
              </div>
            </Filter>
          </FilterComponent>
          <div
            style={{
              height: 879 - 80,
              overflowY: "scroll",
            }}
          >
            <div style={{ height: 1000 }}>
              {showTable ? <Table /> : <Map />}
            </div>
          </div>
        </div>
        <div
          style={{
            width: "25%",
            borderLeft: "1px solid var(--gray-300, #D0D5DD)",
            height: 879,
            padding: 24,
            overflowY: "scroll",
          }}
        >
          <div style={{ height: 2000 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div style={{ fontWeight: 600, fontSize: 18 }}>Summary</div>
              <div>...</div>
            </div>
            <div style={{ marginTop: 20 }}>
              <div style={{ marginBottom: 10, fontWeight: 600, fontSize: 14 }}>
                Origin and Destination
              </div>
              <div
                style={{
                  border: "1px solid var(--gray-300, #D0D5DD)",
                  borderRadius: 6,
                  padding: "16px 14px 16px 14px",
                }}
              >
                <div style={{ marginBottom: 5, fontWeight: 600, fontSize: 12 }}>
                  Origin
                </div>
                <div style={{ marginBottom: 5, fontSize: 14 }}>
                  {ODC ? ODC[0] : "no data"}
                </div>
                <Image
                  src={"icons/arrow.svg"}
                  height={24}
                  width={17}
                  alt={"icons/arrow.svg"}
                  style={{ rotate: "90deg", marginBottom: 5 }}
                />
                <div style={{ fontWeight: 600, fontSize: 12, marginBottom: 5 }}>
                  Destination
                </div>
                <div style={{ marginBottom: 5, fontSize: 14 }}>
                  {ODC ? ODC[2] : "no data"}
                </div>
                <div
                  style={{
                    borderTop: "2px dashed var(--gray-300, #D0D5DD)",
                    margin: "20px 0",
                  }}
                />
                <span
                  style={{
                    fontWeight: "bold",
                    fontSize: 14,
                    color: "#625ADF",
                    alignItems: "center",
                    display: "flex",
                    gap: 5,
                  }}
                >
                  <Image
                    src={"/icons/bus-purple.svg"}
                    alt={"/icons/bus-purple.svg"}
                    width={16}
                    height={16}
                  />
                  Total Trip
                </span>
                <span style={{ fontSize: "16px", fontWeight: 700 }}>
                  {ODC ? ODC[4] : "no data"}
                </span>
              </div>
            </div>
            <div style={{ marginTop: 20 }}>
              <div style={{ marginBottom: 20, fontWeight: 600, fontSize: 14 }}>
                Peak Travel Time
              </div>
              {ODTrend ? (
                <ReactEcharts
                  style={{
                    padding: 0,
                    width: "100%",
                    display: "flex",
                  }}
                  option={ODTrend}
                  notMerge={true}
                />
              ) : (
                "no data"
              )}
            </div>
            <div style={{ marginTop: 20 }}>
              <div style={{ marginBottom: 20, fontWeight: 600, fontSize: 14 }}>
                Travel Time Duration
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div
                  style={{
                    cursor: "pointer",
                    borderBottom: !barStat
                      ? "1px solid #D0D5DD"
                      : "2px solid #625ADF",
                    width: "50%",
                    fontSize: 14,
                    display: "flex",
                    justifyContent: "center",
                    color: !barStat ? "#475467" : "#625ADF",
                  }}
                  onClick={() => setBarStat(true)}
                >
                  Jakarta
                </div>
                <div
                  style={{
                    cursor: "pointer",
                    borderBottom: barStat
                      ? "1px solid #D0D5DD"
                      : "2px solid #625ADF",
                    width: "50%",
                    fontSize: 14,
                    display: "flex",
                    justifyContent: "center",
                    color: barStat ? "#475467" : "#625ADF",
                  }}
                  onClick={() => setBarStat(false)}
                >
                  Origin and Destination
                </div>
              </div>
              {totalTravel ? (
                <ReactEcharts
                  style={{
                    padding: 0,
                    width: "100%",
                    display: "flex",
                  }}
                  option={totalTravel}
                  notMerge={true}
                />
              ) : (
                ""
              )}
            </div>
            <div style={{ marginTop: 20, position: "relative" }}>
              <div
                style={{
                  fontWeight: 600,
                  fontSize: 14,
                  zIndex: 10000,
                }}
              >
                Multimodal Split
              </div>
              {modeSplit ? (
                <ReactEcharts
                  style={{
                    marginTop: -70,
                    marginLeft: -50,
                    width: 400,
                    height: 400,
                  }}
                  option={modeSplit}
                  notMerge={true}
                />
              ) : (
                ""
              )}
            </div>
          </div>
        </div>
      </div>
    </Container>
  )
}
