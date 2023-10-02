import dynamic from "next/dynamic";

import React, { useEffect, useState } from "react";
import { Container, Filter, FilterComponent, ScrollParent,MapTableDisplay } from "./element";
import WeeklyDatePicker from "../../daterange/weekly";

import Image from "next/image";
import ReactEcharts from "echarts-for-react";
import { Table } from "./Table";
import { DropDown } from "../../inputs/dropdown";
import {
  getGeoJson,
  getLocations,
  getModeSplit,
  getODTRend,
  getODTravelTime,
  getOriginDestinations,
  getTotalTrip,
  getTotalTrip2,
} from "./getAPI";
const FlowMap = dynamic(() => import("./Map"), {
  ssr: false, // This will disable server-side rendering for this component
});
import DropDownSearch from "../../AccessibilityComponents/dropDownSearch";
import { DropdownOriginDestination } from "./components/dropdown";
import { getCountHeatMapFunction } from "../../../api/saga";

const dummy1 = {
  tooltip: {
    trigger: "axis",
    formatter: (a) => {
      return `<div style='color:#101828; min-width:100px;'>
      <div style='margin-bottom:10px; font-weight:bold;'>${a[0].name}</div>
      <b>Selected:</b><br/>
      ${a[0].marker}${a[0].seriesName}: <b>${a[0].data}</b><br/>
      ${a[1].marker}${a[1].seriesName}: <b>${a[1].data}</b>
      </div>`;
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
};

const colorList = [
  "#4f81bd",
  "#c0504d",
  "#9bbb59",
  "#604a7b",
  "#948a54",
  "#e46c0b",
];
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
  };
});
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
        var yValue = api.value(2);
        var start = api.coord([api.value(0), yValue]);
        var size = api.size([api.value(1) - api.value(0), yValue]);
        var style = api.style();
        return {
          type: "rect",
          shape: {
            x: start[0],
            y: start[1],
            width: size[0],
            height: size[1],
          },
          style: style,
        };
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
};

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
};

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
};

export const CommutingPattern = () => {
  const [selectedWeekly, setSelectedWeekly] = useState();
  const [barStat, setBarStat] = useState(true);
  const [showTable, setShowTable] = useState(true);
  const [ODstring, setODstring] = useState();
  const [allData, setAllData] = useState();
  const [fullData, setFullData] = useState();
  const [falseTrue, setFalseTrue] = useState(true);
  const [OD, setOD] = useState();
  const [ODC, setODC] = useState();
  const [ODTrend, setODTrend] = useState();
  const [totalTravel, setTotalTravel] = useState();
  const [totalTravel2, setTotalTravel2] = useState();
  const [modeSplit, setModeSplit] = useState();
  const [locationsData, setLocationsData] = useState();
  const [locationsData2, setLocationsData2] = useState();
  const [geoJson, setGeoJson] = useState();
  const [origin, setOrigin] = useState();
  const [destination, setDestination] = useState();
  const [transport, setTransport] = useState();
  const [selectedSummray, setSelectedSummary] = useState(null);

  async function loadLocations() {
    console.log(transport);
    try {
      const data1 = await getLocations({ transport: transport });
      setLocationsData(data1.dataset.source.slice(1));
    } catch (error) {
      console.log(error);
    }
  }
  async function loadgeoJson(time, transport) {
    try {
      const data2 = await getGeoJson({ time: time, transport: transport });
      setGeoJson(data2);
    } catch (error) {
      console.log(error);
    }
  }

  function getTime() {
    const getTime = selectedWeekly.map((a) => a.format("YYYY-MM-DD HH:mm:ss"));
    loadgeoJson(getTime, transport);
  }

  useEffect(() => {
    // async function getData1(transport) {
    //   try {
    //     const data = await getOriginDestinations({ transport: transport })
    //     const newData = data.dataset.source
    //       .slice(1)
    //       .map((a) => `${a[0]} >> ${a[2]}`)
    //     setOD(newData)
    //     setAllData(data.dataset.source.slice(1))
    //     // console.log(newData.map((a) => a.split(" >> ")))
    //     // console.log(data?.dataset.source[0].count)
    //   } catch (error) {
    //     console.log(error)
    //   }
    // }
    console.log(origin);
    async function getData2(ODC, transport, getTime) {
      try {
        const data = await getODTRend({
          ODC: ODC,
          transport: transport,
          time: getTime,
        });
        console.log(value2);

        const hour = data.data1.source.slice(1).map((a) => a[0]);
        const value1 = data.data1.source.slice(1).map((a) => a[1]);
        const value2 = data.data2.source.slice(1).map((a) => a[1]);
        // console.log(data?.dataset.source[0].count)
        setODTrend({
          tooltip: {
            trigger: "axis",
          },
          color: ["#625ADF", "#64B6E1"],
          legend: {
            data: ["Jakarta", "Origin and Destination"],
            icon: "circle",
            left: "0%",
          },
          xAxis: {
            type: "category",
            data: hour,
          },
          yAxis: {
            type: "value",
          },
          series: [
            {
              name: "Jakarta",
              data: value1,
              type: "line",
              smooth: true,
              showSymbol: false,
            },
            {
              name: "Origin and Destination",
              data: value2,
              type: "line",
              smooth: true,
              showSymbol: false,
            },
          ],
        });
      } catch (error) {
        console.log(error);
      }
    }

    async function getData3(ODC, barStat, transport, getTime) {
      try {
        const data = await getODTravelTime({
          ODC: ODC,
          jakarta: barStat,
          transport: transport,
          time: getTime,
        });
        const X1 = data.dataset.source
          .slice(1)
          .map((a) =>
            parseFloat(a[0].split(",")[0].slice(1, -1))
              ? parseFloat(a[0].split(",")[0].slice(1, -1))
              : 0
          );
        const X2 = data.dataset.source
          .slice(1)
          .map((a, i) =>
            parseFloat(a[0].split(",")[1].slice(1, -1))
              ? parseFloat(a[0].split(",")[1].slice(1, -1))
              : X1[i] + 10
          );
        console.log(X1);
        console.log(X2);

        setTotalTravel2({
          color: [barStat ? "#625ADF" : "#7ACAF4"],
          tooltip: {
            formatter: (a) => {
              return `<div style='padding:5px 0px; color:#101828; min-width:100px;'><span style='font-weight:600;'>${a.data[3]}</span><div style='margin:5px 0 ;border-top:1px solid #E4E7EC;'></div>Time: <b>${a.data[0]}-${a.data[1]} Minutes</b>
              <br/>
              Total: <b>${a.data[2]}</b>
              </div>`;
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
                var yValue = api.value(2);
                var start = api.coord([api.value(0), yValue]);
                var size = api.size([api.value(1) - api.value(0), yValue]);
                var style = api.style();
                return {
                  type: "rect",
                  shape: {
                    x: start[0],
                    y: start[1],
                    width: size[0],
                    height: size[1],
                  },
                  style: style,
                };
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
        });
      } catch (error) {
        console.log(error);
      }
    }

    async function getData4(ODC, transport, getTime) {
      try {
        const data = await getModeSplit({
          ODC: ODC,
          transport: transport,
          time: getTime,
        });
        const item = data.dataset.source.slice(1).map((a) => a[0]);
        const value = data.dataset.source.slice(1).map((a) => a[1]);
        const combine = value.map((a, i) => {
          return { name: item[i], value: a };
        });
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
        });
      } catch (error) {
        console.log(error);
      }
    }

    async function getData5(time, transport) {
      try {
        const data1 = await getLocations({ transport: transport });

        setLocationsData(data1.dataset.source.slice(1));
      } catch (error) {
        console.log(error);
      }
    }

    async function getData7(transport, origin) {
      try {
        const data = await getLocations({
          transport: transport,
          origin: origin,
        });
        setLocationsData2(data.dataset.source.slice(1));
      } catch (error) {
        console.log(error);
      }
    }

    if (transport && origin) {
      getData7(transport, origin);
    }

    // getData1()

    // if (ODstring && transport && selectedWeekly) {
    //   const data = ODstring.split(" >> ")

    //   const OriginDestinationCount = allData.filter(
    //     (a) => a[0] === data[0] && a[2] === data[1]
    //   )[0]
    //   const getTime = selectedWeekly.map((a) => a.format("YYYY-MM-DD HH:mm:ss"))
    //   getData2(OriginDestinationCount, transport, getTime)
    //   getData3(OriginDestinationCount, barStat, transport, getTime)
    //   getData4(OriginDestinationCount, transport, getTime)
    //   setODC(OriginDestinationCount)
    //   getData5(getTime, transport)
    // }
    if (selectedWeekly && transport) {
      const getTime = selectedWeekly.map((a) =>
        a.format("YYYY-MM-DD HH:mm:ss")
      );
      getData5(getTime, transport);
      async function getData8() {
        try {
          const data = await getTotalTrip2({
            transport: transport,
            time: getTime,
          });
          setAllData(data);
        } catch (error) {
          console.log(error);
        }
      }
      getData8();
    }

    if (origin && destination && selectedWeekly && transport) {
      const getTime = selectedWeekly.map((a) =>
        a.format("YYYY-MM-DD HH:mm:ss")
      );

      const getOrigin = locationsData.filter((a) => a[1] === origin)[0];
      const getDestination = locationsData.filter(
        (a) => a[1] === destination
      )[0];
      try {
        setODC([
          getOrigin[1],
          getOrigin[0],
          getDestination[1],
          getDestination[0],
          0,
        ]);
      } catch (error) {
        setODC(["no data", "no data", "no data", "no data", 0]);
      }
      async function getData6() {
        try {
          const data = await getTotalTrip({
            origin: getOrigin[0],
            destination: getDestination[0],
            transport: transport,
            time: getTime,
          });
          const getCount = data.dataset.source[0];

          const getInfo = [
            getOrigin[1],
            getCount.oid,
            getDestination[1],
            getCount.did,
            getCount.c,
          ];
          getCount
            ? setODC([
                getOrigin[1],
                getCount.oid,
                getDestination[1],
                getCount.did,
                getCount.c,
              ])
            : setODC([
                getOrigin[1],
                getOrigin[0],
                getDestination[1],
                getDestination[0],
                0,
              ]);
          getData2(getInfo, transport, getTime);
          getData3(getInfo, barStat, transport, getTime);
          getData4(getInfo, transport, getTime);
        } catch (error) {
          console.log(error);
        }
      }

      getData6();
      const HeatMap = async function () {
        const results = await getCountHeatMapFunction(transport);
        if (results.status === 200) {
          setFullData(results?.data?.dataset?.source);
        } else {
          return;
        }
      };
      HeatMap();
    }
  }, [
    falseTrue,
    ODstring,
    barStat,
    origin,
    destination,
    selectedWeekly,
    transport,
  ]);

  useEffect(() => {
    let resultOrigin = null;
    let resultDest = null;
    if (origin) {
      resultOrigin = locationsData.find((item) => item[1] === origin);
    }

    if (destination) {
      resultDest = locationsData.find((item) => item[1] === destination);
    }

    if (origin && destination && fullData.data?.dataset?.source) {
      const count = fullData.data.dataset.source.find(
        (item) => item[1] === resultOrigin[0]
      );
     
      if (count) {
        const temp = {
          origin: {name: resultOrigin[1]},
          dest: {name: resultDest[1]},
          count: count[4],
        };
        setSelectedSummary(temp)
      } else {
        const temp = {
          origin: {name: resultOrigin[1]},
          dest: {name: resultDest[1]},
          count: null,
        };
        setSelectedSummary(temp)
      }
    }

  }, [origin, destination]);

  useEffect(() => {
    // if (selectedSummray.origin) {
    //   setOrigin(selectedSummray.origin.name)
    // }
  }, selectedSummray);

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
          }}
        >
          <FilterComponent>
            <Filter>
              <div className="t14-medium">Layer</div>
              <div
                style={{
                  width: 255,
                  height: 52,
                }}
              >
                <DropDown
                  name={transport}
                  items={["TJ", "MRT", "LRT", "KCI"]}
                  setValue={setTransport}
                  falseTrue={falseTrue}
                  setFalseTrue={setFalseTrue}
                />
              </div>
              <div style={{ height: 52 }}>
                <DropdownOriginDestination
                  origin={origin}
                  destination={destination}
                >
                  <div style={{ margin: "10px 1px" }}>Origin</div>
                  <div style={{ height: 52 }}>
                    <DropDown
                      name={origin}
                      OriginDestination={true}
                      items={
                        locationsData ? locationsData.map((a) => a[1]) : []
                      }
                      setValue={setOrigin}
                      falseTrue={falseTrue}
                      setFalseTrue={setFalseTrue}
                      menu={"CP"}
                      placeholder={"Select Origin"}
                    />
                  </div>
                  <div style={{ margin: "10px 1px" }}>Destination</div>

                  <div
                    style={{
                      height: 52,
                    }}
                  >
                    <DropDown
                      name={destination}
                      placeholder={
                        !origin ? "Select Origin First" : "Select Destination"
                      }
                      OriginDestination={true}
                      items={
                        locationsData2 ? locationsData2.map((a) => a[1]) : []
                      }
                      setValue={setDestination}
                      falseTrue={falseTrue}
                      setFalseTrue={setFalseTrue}
                      menu={"CP"}
                    />
                  </div>
                </DropdownOriginDestination>
              </div>
              <div
                style={{
                  height: 52,
                  paddingBottom: -5,
                }}
              >
                <WeeklyDatePicker
                  value={selectedWeekly}
                  setValue={setSelectedWeekly}
                  handleApply={getTime}
                  rangeOneWeek={false}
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
              height: "100vh",
              overflowY: "auto",
            }}
          >
            <div style={{ height: "100vh" }}>
              {allData ? <>
              <MapTableDisplay hide={showTable ? "appear":"hide"}>
            <Table
                    locationsData={locationsData}
                    setSelectedSummary={setSelectedSummary}
                    geoJson={allData}
                    transport={transport}
                    setFullData={setFullData}
                  />

              </MapTableDisplay>
              <MapTableDisplay hide={showTable ? "hide":"appear"}>
          
<FlowMap
                    transport={transport}
                    setSelectedSummary={setSelectedSummary}
                    locationsData={locationsData}
                    geoJson={allData}
                  />

              </MapTableDisplay>
              </>:null}

            </div>
          </div>
        </div>
        <div
          style={{
            width: "25%",
            borderLeft: "1px solid var(--gray-300, #D0D5DD)",
            height: "auto",
            padding: 24,
            overflowY: "auto",
          }}
        >
          <div>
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
                  {selectedSummray
                    ? String(selectedSummray?.origin?.name)
                        .replace(/HALTE|- NONBRT| STASIUN|- BRT|"|'/g, "")
                        .trim()
                    : "no data"}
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
                  {selectedSummray
                    ? String(selectedSummray?.dest?.name)
                        .replace(/HALTE|- NONBRT| STASIUN|- BRT|"|'/g, "")
                        .trim()
                    : "no data"}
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
                  {selectedSummray ? selectedSummray?.count : "no data"}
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
                    paddingBottom: 10,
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
                    paddingBottom: 10,
                  }}
                  onClick={() => setBarStat(false)}
                >
                  Origin and Destination
                </div>
              </div>
              {totalTravel2 ? (
                <ReactEcharts
                  style={{
                    padding: 0,
                    width: "100%",
                    display: "flex",
                  }}
                  option={totalTravel2}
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
  );
};
