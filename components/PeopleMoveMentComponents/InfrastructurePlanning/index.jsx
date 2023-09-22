import { useEffect, useState } from "react"
import WeeklyDatePicker from "../../daterange/weekly"
import ReactEcharts from "echarts-for-react"

import {
  Body,
  Box,
  ChartsContainer,
  Container,
  Content,
  DistributionContent,
  Divider,
  Filter,
  FilterComponent,
  Header,
  PesonaContainer,
  ScrollBox,
} from "./element"
import Image from "next/image"
import CardChart from "../../CardChart"
import { DropDown } from "../../inputs/dropdown"
import {
  dwellBreakdown,
  dwellMedian,
  listdwellAscDsc,
  listdwellBreakdown,
} from "./dwellTime"
import {
  TransferFlowBreakdown,
  TransferFlowMedian,
  listTranferFlowAscDsc,
  listTranferFlowBreakdown,
  listTranferFlowBreakdownSt,
} from "./TransferFlow"
import {
  getDwellTimeBreakdown,
  getDwellTimeMedian,
  getLocations,
  getTFFBreakdown,
  getTFFMedian,
} from "./getAPI"

const listCluster = ["Cluster 1", "Cluster 2", "Cluster 3"]
const InfrastructurePlanning = () => {
  const [selectedWeekly, setSelectedWeekly] = useState()
  const [cluster, setCluster] = useState()
  const [dwellBreakdownVal, setdwellBreakdownVal] = useState()
  const [dwellAscDsc, setdwellAscDsc] = useState()
  const [TranferFlowBreakdownVal, setTranferFlowBreakdownVal] = useState()
  const [TranferFlowBreakdownSt, setTranferFlowBreakdownSt] = useState()
  const [TranferFlowBreakdownAscDsc, setTranferFlowBreakdownAscDsc] = useState()
  const [dwellMedian, setDwellMedian] = useState()
  const [dwellBreakdown, setDwellBreakdown] = useState()
  const [TFFMedian, setTFFMedian] = useState()
  const [TFFBreakdown, setTFFBreakdown] = useState()
  const [TFFTransport, setTFFTransport] = useState()
  const [showDwell, setShowDwell] = useState(false)
  const [showTFF, setShowTFF] = useState(false)

  useEffect(() => {
    console.log(dwellAscDsc)
    const color = [
      "#625ADF",
      "#7ACAF4",
      "#FEC84B",
      "#F79009",
      "#32D583",
      "#388EBC",
    ]
    async function getDwellMedian() {
      try {
        const data = await getDwellTimeMedian()
        const dwellData = data?.dataset.source.slice(1).map((a) => a[1])
        const dwellName = data?.dataset.source.slice(1).map((a) => a[0])
        setDwellMedian({
          tooltip: {
            tringger: "item",
            formatter: "<b>{b0}</b><br/>Median: <b>{c0} Minutes</b>",
          },
          xAxis: {
            type: "category",
            data: dwellName,
            axisLine: {
              show: false,
            },
            axisTick: {
              show: false,
            },
          },
          yAxis: {
            type: "value",
          },
          series: [
            {
              data: dwellData?.map((a, i) => {
                return {
                  value: a,
                  itemStyle: {
                    color: color[i],
                    barBorderRadius: [10, 10, 0, 0],
                  },
                }
              }),
              type: "bar",
            },
          ],
        })
      } catch (error) {
        console.log(error)
      }
    }

    async function getDwellBreakdown(dwellBreakdownVal) {
      const data = await getDwellTimeBreakdown({ dwellBreakdownVal })
      const dwellData = data?.dataset.source.slice(1).map((a) => a[1])
      const dwellName = data?.dataset.source.slice(1).map((a) => a[0])

      setDwellBreakdown({
        tooltip: {
          tringger: "item",
          formatter: "<b>{b0}</b><br/>Dwell Time: <b>{c0} Minutes</b>",
        },
        dataZoom: [
          {
            id: "dataZoomX",
            type: "inside",
            xAxisIndex: [0],
            filterMode: "filter", // Set as 'filter' so that the modification
            // of window of xAxis will effect the
            // window of yAxis.
            disableDrag: false,
            start: 0,
            end: 5,
          },
          {
            start: 0,
            end: 100,
          },
        ],
        xAxis: {
          type: "category",
          data: dwellName,
          axisLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
        },
        yAxis: {
          type: "value",
        },
        series: [
          {
            data:
              dwellAscDsc === "Lowest-Highest"
                ? dwellData.map((a, i) => {
                    return {
                      value: a,
                      itemStyle: {
                        color: color[0],
                        barBorderRadius: [10, 10, 0, 0],
                      },
                    }
                  })
                : dwellData?.reverse().map((a, i) => {
                    return {
                      value: a,
                      itemStyle: {
                        color: color[0],
                        barBorderRadius: [10, 10, 0, 0],
                      },
                    }
                  }),
            type: "bar",
          },
        ],
      })
    }

    async function getTFFsMedian() {
      const data = await getTFFMedian()
      const dwellData = data?.dataset.source.slice(1).map((a) => a[1])
      const dwellName = data?.dataset.source.slice(1).map((a) => a[0])
      setTFFMedian({
        tooltip: {
          tringger: "item",
          formatter: "<b>{b0}</b><br/>Median: <b>{c0} Passenger/hour</b>",
        },
        xAxis: {
          type: "category",
          data: dwellName,
          axisLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
        },
        yAxis: {
          type: "value",
        },
        series: [
          {
            data: dwellData?.map((a, i) => {
              return {
                value: a,
                itemStyle: {
                  color: color[i],
                  barBorderRadius: [10, 10, 0, 0],
                },
              }
            }),
            type: "bar",
          },
        ],
      })
    }

    async function getTFFsBreakdown(
      TranferFlowBreakdownVal,
      TranferFlowBreakdownSt
    ) {
      const data = await getTFFBreakdown({
        TranferFlowBreakdownVal: TranferFlowBreakdownVal,
        TranferFlowBreakdownSt: TranferFlowBreakdownSt,
      })
      const dwellData = data?.dataset?.source.slice(1).map((a) => a[1])
      const dwellName = data?.dataset?.source.slice(1).map((a) => a[0])
      setTFFBreakdown({
        dataZoom: [
          {
            id: "dataZoomX",
            type: "inside",
            xAxisIndex: [0],
            filterMode: "filter", // Set as 'filter' so that the modification
            // of window of xAxis will effect the
            // window of yAxis.
            start: 0,
            end: 2,
          },
          {
            start: 0,
            end: 100,
          },
        ],
        tooltip: {
          tringger: "item",
          formatter:
            "<b>{b0}</b><br/>Transfer Flow Rate: <b>{c0} Passenger/hour</b>",
        },
        xAxis: {
          type: "category",
          data: dwellName,
          axisLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
        },
        yAxis: {
          type: "value",
        },
        series: [
          {
            data:
              TranferFlowBreakdownAscDsc === "Lowest-Highest"
                ? dwellData.map((a, i) => {
                    return {
                      value: a,
                      itemStyle: {
                        color: color[0],
                        barBorderRadius: [10, 10, 0, 0],
                      },
                    }
                  })
                : dwellData?.reverse().map((a, i) => {
                    return {
                      value: a,
                      itemStyle: {
                        color: color[0],
                        barBorderRadius: [10, 10, 0, 0],
                      },
                    }
                  }),
            type: "bar",
          },
        ],
      })
    }

    async function getLocation() {
      try {
        const data = await getLocations({ transport: TranferFlowBreakdownVal })
        setTFFTransport(data.dataset.source.slice(1).map((a) => a[1]))
      } catch (error) {}
    }
    getLocation()
    getTFFsBreakdown(TranferFlowBreakdownVal, TranferFlowBreakdownSt)
    getTFFsMedian()
    getDwellBreakdown(dwellBreakdownVal)
    getDwellMedian()
  }, [
    dwellAscDsc,
    TranferFlowBreakdownAscDsc,
    dwellBreakdownVal,
    TranferFlowBreakdownVal,
    TranferFlowBreakdownSt,
  ])

  return (
    <Container>
      <FilterComponent>
        <Filter>
          <div className="t14-medium">Layer</div>
          <div style={{ position: "relative" }}>
            <WeeklyDatePicker
              value={selectedWeekly}
              setValue={setSelectedWeekly}
            />
          </div>
        </Filter>
      </FilterComponent>
      <Body style={{ height: 901, display: "flex" }}>
        <Box height={"870px"} width={"100%"}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: "18px",
              fontWeight: "bold",
              marginBottom: 20,
            }}
          >
            <div>Dwell Time Analysis </div>
            <Image
              style={{ cursor: "pointer" }}
              src={"/icons/inf-icon.svg"}
              alt={"/icons/inf-icon.svg"}
              height={14}
              width={14}
              onClick={() => setShowDwell(!showDwell)}
            />{" "}
            <div>
              {showDwell ? (
                <div
                  style={{
                    width: 326,
                    backgroundColor: "white",
                    position: "absolute",
                    top: 200,
                    left: 220,
                    padding: 12,
                    zIndex: 100,
                    borderRadius: 8,
                    boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
                  }}
                >
                  <span
                    style={{
                      fontWeight: 500,
                      fontSize: 12,
                    }}
                  >
                    Dwell Time Analysis
                  </span>
                  <br />
                  <span
                    style={{
                      fontWeight: 400,
                      fontSize: 12,
                    }}
                  >
                    The time a vehicle or train stops to either drop off or pick
                    up passengers at each station. This time is crucial in
                    determining the total amount of time spent travelling on
                    public buses or trains.
                  </span>
                </div>
              ) : null}
            </div>
          </div>
          <Box
            height={"100%"}
            width={"100%"}
            style={{
              border: "1px solid #E4E7EC",
              backgroundColor: "white",
              borderRadius: 10,
            }}
          >
            <div style={{ fontSize: "16px", fontWeight: "bold" }}>Median</div>
            <div style={{ height: 350 }}>
              {dwellMedian ? (
                <ReactEcharts
                  style={{
                    margin: 0,
                    padding: 0,
                    width: "100%",
                    height: "100%",
                  }}
                  option={dwellMedian}
                />
              ) : (
                <></>
              )}
            </div>
            <div style={{ fontSize: "16px", fontWeight: "bold" }}>
              Breakdown By:
            </div>
            <div style={{ display: "flex", gap: 16 }}>
              <div style={{ marginTop: 10, width: 202 }}>
                <DropDown
                  name={dwellBreakdownVal}
                  items={listdwellBreakdown}
                  setValue={setdwellBreakdownVal}
                />
              </div>
              <div style={{ marginTop: 10, width: 202 }}>
                <DropDown
                  name={dwellAscDsc}
                  items={listdwellAscDsc}
                  setValue={setdwellAscDsc}
                />
              </div>
            </div>
            <div style={{ height: 350 }}>
              {dwellBreakdown ? (
                <ReactEcharts
                  style={{ width: "100%", height: "100%" }}
                  option={dwellBreakdown}
                />
              ) : (
                <></>
              )}
            </div>
          </Box>
        </Box>
        <Box height={"870px"} width={"100%"}>
          <div
            style={{ fontSize: "18px", fontWeight: "bold", marginBottom: 20 }}
          >
            Transfer Flow Rate Analysis{" "}
            <Image
              style={{ cursor: "pointer" }}
              src={"/icons/inf-icon.svg"}
              alt={"/icons/inf-icon.svg"}
              height={14}
              width={14}
              onClick={() => setShowTFF(!showTFF)}
            />{" "}
            <div>
              {showTFF ? (
                <div
                  style={{
                    width: 326,
                    backgroundColor: "white",
                    position: "absolute",
                    top: 200,
                    left: "65%",
                    padding: 12,
                    zIndex: 100,
                    borderRadius: 8,
                    boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
                  }}
                >
                  <span
                    style={{
                      fontWeight: 500,
                      fontSize: 12,
                    }}
                  >
                    Transfer Flow Rate Analysis
                  </span>
                  <br />
                  <span
                    style={{
                      fontWeight: 400,
                      fontSize: 12,
                    }}
                  >
                    Represents how quickly passengers or cargo are loaded or
                    unloaded onto/from public transportation, like trains or
                    buses, at each station or stop. This rate is essential for
                    optimizing travel time and overall transportation
                    efficiency.
                  </span>
                </div>
              ) : null}
            </div>
          </div>
          <Box
            height={"100%"}
            width={"100%"}
            style={{
              border: "1px solid #E4E7EC",
              backgroundColor: "white",
              borderRadius: 10,
            }}
          >
            <div style={{ fontSize: "16px", fontWeight: "bold" }}>Median</div>
            <div style={{ height: 350 }}>
              {TFFMedian ? (
                <ReactEcharts
                  style={{
                    margin: 0,
                    padding: 0,
                    width: "100%",
                    height: "100%",
                  }}
                  option={TFFMedian}
                />
              ) : (
                <></>
              )}
            </div>
            <div style={{ fontSize: "16px", fontWeight: "bold" }}>
              Breakdown By:
            </div>
            <div style={{ display: "flex", gap: 16 }}>
              <div style={{ marginTop: 10, width: 202 }}>
                <DropDown
                  name={TranferFlowBreakdownVal}
                  items={listTranferFlowBreakdown}
                  setValue={setTranferFlowBreakdownVal}
                />
              </div>
              <div style={{ marginTop: 10, minWidth: 202 }}>
                <DropDown
                  name={TranferFlowBreakdownSt}
                  items={TFFTransport}
                  setValue={setTranferFlowBreakdownSt}
                />
              </div>
              <div style={{ marginTop: 10, width: 202 }}>
                <DropDown
                  name={TranferFlowBreakdownAscDsc}
                  items={listTranferFlowAscDsc}
                  setValue={setTranferFlowBreakdownAscDsc}
                />
              </div>
            </div>
            <div style={{ height: 350 }}>
              {TFFBreakdown ? (
                <ReactEcharts
                  style={{
                    margin: 0,
                    padding: 0,
                    width: "100%",
                    height: "100%",
                  }}
                  option={TFFBreakdown}
                />
              ) : (
                <>no data</>
              )}
            </div>
          </Box>
        </Box>
      </Body>
    </Container>
  )
}

export default InfrastructurePlanning
