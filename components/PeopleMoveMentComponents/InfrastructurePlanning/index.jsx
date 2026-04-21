import { useEffect, useState } from "react";
import WeeklyDatePicker from "../../daterange/weekly";
import ReactEcharts from "echarts-for-react";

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
} from "./element";
import Image from "next/image";
import CardChart from "../../CardChart";
import { DropDown } from "../../inputs/dropdown";
import {
  dwellBreakdown,
  dwellMedian,
  listdwellAscDsc,
  listdwellBreakdown,
} from "./dwellTime";
import {
  TransferFlowBreakdown,
  TransferFlowMedian,
  listTranferFlowAscDsc,
  listTranferFlowBreakdown,
  listTranferFlowBreakdownSt,
} from "./TransferFlow";
import {
  getDwellTimeBreakdown,
  getDwellTimeMedian,
  getLocations,
  getTFFBreakdown,
  getTFFMedian,
} from "./getAPI";
import DateObject from "react-date-object";
import { BASE_URL_DEV } from "@/api/saga";

const listCluster = ["Cluster 1", "Cluster 2", "Cluster 3"];
const InfrastructurePlanning = () => {
  const defaultValue = [
    new DateObject({ year: 2023, month: 3, day: 1 }), // 1st March 2023
    new DateObject({ year: 2023, month: 3, day: 7 }), // 11th March 2023
  ];
  const [selectedWeekly, setSelectedWeekly] = useState(defaultValue);
  const [cluster, setCluster] = useState();
  const [dwellBreakdownVal, setdwellBreakdownVal] = useState();
  const [dwellAscDsc, setdwellAscDsc] = useState();
  const [TranferFlowBreakdownVal, setTranferFlowBreakdownVal] = useState();
  const [TranferFlowBreakdownSt, setTranferFlowBreakdownSt] = useState();
  const [TranferFlowBreakdownAscDsc, setTranferFlowBreakdownAscDsc] =
    useState();
  const [dwellMedian, setDwellMedian] = useState();
  const [dwellBreakdown, setDwellBreakdown] = useState();
  const [TFFMedian, setTFFMedian] = useState();
  const [TFFBreakdown, setTFFBreakdown] = useState();
  const [TFFTransport, setTFFTransport] = useState();
  const [showDwell, setShowDwell] = useState(false);
  const [showTFF, setShowTFF] = useState(false);
  const [boxplotData, setBoxplotData] = useState(false);

  useEffect(() => {
    const color = [
      "#625ADF",
      "#7ACAF4",
      "#FEC84B",
      "#F79009",
      "#32D583",
      "#388EBC",
    ];
    async function getDwellMedian(time1, time2) {
      try {
        const data = await getDwellTimeMedian({ time1, time2 });
        const dwellData = data?.dataset?.source?.slice(1).map((a) => a[1]);
        const dwellName = data?.dataset?.source?.slice(1).map((a) => a[0]);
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
                };
              }),
              type: "bar",
            },
          ],
        });
      } catch (error) {
        console.log(error);
      }
    }

    async function getDwellBreakdown(dwellBreakdownVal, time1, time2) {
      const data = await getDwellTimeBreakdown({
        dwellBreakdownVal,
        time1,
        time2,
      });
      const dwellData = data?.dataset?.source.slice(1).map((a) => a[1]);
      const dwellName = data?.dataset?.source.slice(1).map((a) => a[0]);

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
                    };
                  })
                : dwellData?.reverse().map((a, i) => {
                    return {
                      value: a,
                      itemStyle: {
                        color: color[0],
                        barBorderRadius: [10, 10, 0, 0],
                      },
                    };
                  }),
            type: "bar",
          },
        ],
      });
    }

    async function getTFFsMedian(time1, time2) {
      const data = await getTFFMedian({ time1, time2 });
      const dwellData = data?.dataset?.source?.slice(1).map((a) => a[1]);
      const dwellName = data?.dataset?.source?.slice(1).map((a) => a[0]);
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
              };
            }),
            type: "bar",
          },
        ],
      });
    }

    async function getTFFsBreakdown(
      TranferFlowBreakdownVal,
      TranferFlowBreakdownSt,
      time1,
      time2,
    ) {
      const data = await getTFFBreakdown({
        TranferFlowBreakdownVal: TranferFlowBreakdownVal,
        TranferFlowBreakdownSt: TranferFlowBreakdownSt,
        time1,
        time2,
      });
      const dwellData = data?.dataset?.source?.slice(1).map((a) => a[1]);
      const dwellName = data?.dataset?.source?.slice(1).map((a) => a[0]);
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
                    };
                  })
                : dwellData?.reverse().map((a, i) => {
                    return {
                      value: a,
                      itemStyle: {
                        color: color[0],
                        barBorderRadius: [10, 10, 0, 0],
                      },
                    };
                  }),
            type: "bar",
          },
        ],
      });
    }

    async function getLocation() {
      try {
        const data = await getLocations({ transport: TranferFlowBreakdownVal });
        setTFFTransport(data?.dataset?.source.slice(1).map((a) => a[1]));
      } catch (error) {}
    }
    getLocation();

    async function getBoxPlot(
      TranferFlowBreakdownVal,
      TranferFlowBreakdownSt,
      time1,
      time2,
    ) {
      try {
        const res = await fetch(
          `${BASE_URL_DEV}/pmvt/ip/gettransferflow?city=Jakarta&starttime=${time1}%2B07:00&endtime=${time2}%2B07:00&mode=${TranferFlowBreakdownVal}&origin=${TranferFlowBreakdownSt.replace(
            " ",
            "%20",
          )}&sort=asc`,
        );
        const data = await res.json();
        const data2 = data?.dataset?.source?.slice(1);
        const mode = data2.map((a) => a[0]);
        const value = data2.map((a) => a[1]);
        setBoxplotData({
          color: ["#625ADF", "#A6F4C5"],
          dataset: [
            {
              // prettier-ignore
              source: value,
            },
            {
              transform: {
                type: "boxplot",
                config: {
                  itemNameFormatter: function (params) {
                    return mode[params.value];
                  },
                },
              },
            },
            {
              fromDatasetIndex: 1,
              fromTransformResult: 1,
            },
          ],
          tooltip: {
            trigger: "item",
            axisPointer: {
              type: "shadow",
            },

            formatter: function (params) {
              return `<b>Train Station</b><br>(Passenger/Hour)<br><br>Max: <b>${parseFloat(params.data[5]).toFixed(2)}</b><br>Top Quartile: <b>${parseFloat(params.data[4]).toFixed(2)}</b><br><br>Median: <b>${parseFloat(params.data[3]).toFixed(2)}</b><br><br>Bot Quartile: <b>${parseFloat(params.data[2]).toFixed(2)}</b><br>Min: <b>${parseFloat(params.data[1]).toFixed(2)}</b>`;
            },

            rich: {
              small: {
                fontSize: 12, // Set the font size to 12
                lineHeight: 18, // Set the line height to 18
              },
            },
          },
          grid: {
            left: "10%",
            right: "10%",
            bottom: "15%",
          },
          xAxis: {
            type: "category",
            boundaryGap: true,
            nameGap: 30,
            splitArea: {
              show: false,
            },
            splitLine: {
              show: false,
            },
          },
          yAxis: {
            type: "value",

            splitArea: {
              show: true,
            },
          },
          series: [
            {
              name: "boxplot",
              type: "boxplot",
              datasetIndex: 1,
              itemStyle: {
                color: "#6C65D7",
                borderColor: "#514ABC",
                borderWidth: 2, // Border line width
              },
              encode: {
                tooltip: ["min", "Q1", "median", "Q3", "max"],
                // y: ['min', 'Q1', 'median', 'Q3', 'max'],
              },
            },
            {
              name: "outlier",
              type: "scatter",
              datasetIndex: 2,
            },
          ],
        });
      } catch (error) {
        console.log(error);
      }
    }

    if (selectedWeekly) {
      if (selectedWeekly[0] && selectedWeekly[1]) {
        const time1 = selectedWeekly[0]
          .format("YYYY-MM-DD%20HH:mm:ss")
          .toString();
        const time2 = selectedWeekly[1]
          .format("YYYY-MM-DD%20HH:mm:ss")
          .toString();
        getTFFsMedian(time1, time2);
        getDwellBreakdown(dwellBreakdownVal, time1, time2);
        getDwellMedian(time1, time2);
        getTFFsBreakdown(
          TranferFlowBreakdownVal,
          TranferFlowBreakdownSt,
          time1,
          time2,
        );
        getBoxPlot(
          TranferFlowBreakdownVal,
          TranferFlowBreakdownSt,
          time1,
          time2,
        );
      }
    }
  }, [
    dwellAscDsc,
    TranferFlowBreakdownAscDsc,
    dwellBreakdownVal,
    TranferFlowBreakdownVal,
    TranferFlowBreakdownSt,
    selectedWeekly,
  ]);
  function getTime() {
    const getTime = selectedWeekly.map((a) => a.format("YYYY-MM-DD HH:mm:ss"));
    return getTime;
  }

  return (
    <Container>
      <FilterComponent>
        <Filter>
          <div className="t14-medium">Filter</div>
          <div style={{ position: "relative" }}>
            <WeeklyDatePicker
              defaultValue={defaultValue}
              value={selectedWeekly}
              setValue={setSelectedWeekly}
              handleApply={getTime}
              rangeOneWeek={false}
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
          <div style={{ position: "relative" }}>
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
              {showTFF ? (
                <div
                  style={{
                    width: 326,
                    backgroundColor: "white",
                    position: "absolute",
                    top: -30,
                    left: 260,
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
              {boxplotData ? (
                <ReactEcharts
                  style={{
                    margin: 0,
                    padding: 0,
                    width: "100%",
                    height: "100%",
                  }}
                  option={boxplotData}
                  notMerge={true}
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
                  notMerge={true}
                />
              ) : (
                <>no data</>
              )}
            </div>
          </Box>
        </Box>
      </Body>
    </Container>
  );
};

export default InfrastructurePlanning;
