import dynamic from "next/dynamic";
import ReactEcharts from "echarts-for-react";
import { useEffect, useState } from "react";
import {
  Container,
  Filter,
  FilterComponent,
  Main,
  MapTableDisplay,
  MultimodalWrapper,
  TitleWrapper,
} from "./element";

import { DropDown } from "../../inputs/dropdown";
import { DropdownOriginDestination } from "./components/dropdown";
import { getLocations, getAllDataHeatMap, getAllDataFlowMap } from "./getAPI";
import WeeklyDatePicker from "../../daterange/weekly";
import { Table } from "./Table";
import Loading from "react-loading";
import { LoadingWrapper } from "./Table/element";
import Image from "next/image";
import {
  getCountOriginDestination,
  getDataModeSplit,
  getPeakTravelTime,
  getTravelTime,
} from "../../../api/saga";
import DateObject from "react-date-object";
import DropDownFilter from "./components/dropDownFilter";
import moment from "moment";

const FlowMap = dynamic(() => import("./Map"), {
  ssr: false, // This will disable server-side rendering for this component
});

const defaultValue = [
  new DateObject({ year: 2023, month: 3, day: 1 }), // 1st March 2023
  new DateObject({ year: 2023, month: 3, day: 7 }), // 11th March 2023
];

export const CommutingPattern = () => {
  // Hooks
  const [transport, setTransport] = useState("TJ"); // Transport Filter
  const [destination, setDestination] = useState(); // Destination Fillter
  const [origin, setOrigin] = useState(); // Origin Filter
  const [selectedWeekly, setSelectedWeekly] = useState(defaultValue); // Date Filter
  const [isOpenLocation, setIsOpenLocation] = useState(false);
  const [showTable, setShowTable] = useState(true);
  const [totalTrip, setTotalTrip] = useState();

  const [barStat, setBarStat] = useState(true);

  // This hooks for check if the data needs to be changed
  // const [metaData, setMetaData] = useState();
  const [peakTravelTime, setPeakTravelTime] = useState();
  const [travelTimeDuration, setTravelTimeDuration] = useState();
  // Data Chart for Travel Time Duration (Origin and Destination)
  const [travelTimeDurationOrigin, setTravelTimeDurationOrigin] = useState();
  const [multiModalSplit, setMultiModalSplit] = useState();
  const [allDataFlowMap, setAllDataFlowMap] = useState();
  const [allDataHeatMap, setAllDataHeatMap] = useState();
  const [listLocationOrigin, setListLocationOrigin] = useState();
  // This data. triggered by origin data, if origin data is null listdestination is null
  const [listLocationDestination, setListLocationDestination] = useState();

  const [selectedSummray, setSelectedSummary] = useState(null);
  const [initialLoading, setInitialLoading] = useState(true);
  const [isSearchDestination, setIsSearchDestination] = useState();
  const wordsToRemove = ["HALTE", "- BRT", "STASIUN", "MRT", "LRTJ"];
  const pattern = new RegExp(wordsToRemove.join("|"), "gi");
  const [isLoading, setIsLoading] = useState(true);
  const [summary, setSummaryData] = useState({
    origin: "",
    destination: "",
    totalTrip: 0,
  });
  var today = moment();

  const [searchByDropdown, setSearchByDropdown] = useState(false);

  function handleLocationOpen() {
    setIsOpenLocation(!isOpenLocation);
  }

  async function handleApply() {
    if (origin && destination) {
      const result = await getCountOriginDestination(
        origin[0],
        destination[0],
        transport,
        getTime()
      );

      let newValue = {
        origin: origin?.[1],
        destination: destination?.[1],
        totalTrip:
          result?.data?.dataset?.source?.length > 0
            ? result?.data?.dataset?.source[1]?.[4]
            : "0",
      };

      await setSummaryData((prevState) => ({
        ...prevState,
        ...newValue,
      }));
    }
  }

  // Get Data for list Origin for Filter
  async function getLocationOrigin() {
    try {
      await getLocations({ transport: transport }).then((res) => {
        setListLocationOrigin(res?.dataset?.source?.slice(1));
      });
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getLocationOrigin();
  }, [transport]);

  // Get Dat for list Destination for Filter
  async function getLocationDestination() {
    try {
      await getLocations({ transport: transport, origin: origin }).then(
        (res) => {
          setListLocationDestination(res?.dataset?.source?.slice(1));
        }
      );
    } catch (error) {
      console.log(error);
    }
  }

  async function getAllHeatMap() {
    setIsLoading(true);
    try {
      await getAllDataHeatMap({ transport: transport, time: getTime() })
        .then((res) => {
          setAllDataHeatMap(res);
          // setListLocationDestination(res.dataset.source.slice(1));
        })
        .finally(() => {
          setIsLoading(false);
        });
    } catch (error) {
      console.log(error);
    }
  }

  async function getFlowMap() {
    try {
      const result = await getAllDataFlowMap({
        transport: transport,
        time: getTime(),
      });
      setAllDataFlowMap(result);
    } catch (error) {
      console.log(error);
    }
  }

  async function getDataPeakTravel() {
    try {
      let dataOriginDestOD = [];
      let dataJakartaOD = [];
      if (origin && destination) {
        const result = await getPeakTravelTime({
          origin: origin[0],
          destination: destination[0],
          transport: transport,
          time: getTime(),
        });
        dataOriginDestOD = result?.data?.source?.slice(1).map((a) => a[1]);
      }
      const result = await getPeakTravelTime({ transport, time: getTime() });
      if (result.data.source) {
        const hour = result?.data?.source?.slice(1).map((a) => a[0]);
        dataJakartaOD = result?.data?.source?.slice(1).map((a) => a[1]) || [];
        setPeakTravelTime({
          tooltip: {
            trigger: "axis",
            formatter: (a) => {
              today.set({ hour: a[0].axisValueLabel });
              return `
                <div style='padding:5px 0px; color:#101828; min-width:100px;font-size: 12px; font-weight: 600; font-family: Inter;'>
                  <p style='font-weight:600; margin-bottom: 12px'>${moment(
                    today
                  ).format("h A")}</p>
                  <div>
                    <p style='color:#101828; font-size: 12px; font-weight: 600; margin: 0 0 4px 0'>Selected:</p>
                    <div style='display: flex; align-items: center; column-gap: 6px;'>
                      <Image src='/icons/circlepurple.svg' width={12} height={12}/> 
                      <span style='font-size: 12px;font-weight: 400;color:#475467;'>Jakarta: <b style='font-weight: 700;color:#475467;'>${
                        a[0].value
                      }</b></span>
                    </div>
                  </div>
                </div>`;
            },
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
            axisLabel: {
              interval: 0,
              fontSize: 12,
              lineHeight: 18,
              formatter: (val, index) => {
                if (val == 2) return "2 AM";
                else if (val == 6) return "6 AM";
                else if (val == 10) return "10 AM";
                else if (val == 14) return "2 PM";
                else if (val == 18) return "6 PM";
                else if (val == 22) return "10 PM";
                else return "";
              },
            },
          },
          yAxis: {
            type: "value",
            axisLabel: {
              formatter: (val) => (val >= 1000 ? `${val / 1000}K` : val),
            },
          },
          series: [
            {
              name: "Jakarta",
              data: dataJakartaOD,
              type: "line",
              smooth: true,
              showSymbol: false,
            },
            {
              name: "Origin and Destination",
              data: dataOriginDestOD,
              type: "line",
              smooth: true,
              showSymbol: false,
            },
          ],
        });
      } else {
        setPeakTravelTime(null);
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function getTravelTimeJakarta() {
    try {
      const result = await getTravelTime({
        transport: transport,
        time: getTime(),
      });
      const X1 = result.data.dataset.source
        .slice(1)
        .map((a) =>
          parseFloat(a[0].split(",")[0]?.slice(1, -1))
            ? parseFloat(a[0].split(",")[0]?.slice(1, -1))
            : 0
        );
      const X2 = result.data.dataset.source
        ?.slice(1)
        .map((a, i) =>
          parseFloat(a[0].split(",")[1]?.slice(1, -1))
            ? parseFloat(a[0].split(",")[1]?.slice(1, -1))
            : X1[i] + 10
        );

      setTravelTimeDuration({
        color: ["#625ADF"],
        tooltip: {
          borderRadius: 8,
          borderColor: "#E4E7EC",
          formatter: (a) => {
            return ` <div style='color:#101828; min-width:100px; font-family: Inter'>
              <p style='padding: 8px 0; margin-bottom: 0; font-weight:600;'>${a.data[3]}</p>
              <div style='margin: 0; border-top:1px solid #E4E7EC;'></div>
              <p style='margin-top: 12px; margin-bottom: 0; font-weight: 400;'>Time: <b style='font-weight: 700;'>${a.data[0]}-${a.data[1]} Minutes</b></p>
              <p style='margin-top: 12px; margin-bottom: 0; font-weight: 400;'>Total: <b style='font-weight: 700;'>${a.data[2]}</b></p>
            </div>`;
          },
        },
        xAxis: {
          scale: true,
        },
        yAxis: {
          type: "value",
          axisLabel: {
            formatter: (val) => (val >= 1000 ? `${val / 1000}K` : val),
          },
        },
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
            data: result.data.dataset.source
              ?.slice(1)
              .map((a, i) => [X1[i], X2[i], a[1], transport]),
          },
        ],
      });
    } catch (error) {
      console.log("ERROR", error);
    }
  }

  async function getTravelTimeOriginDestination() {
    try {
      if (origin && destination) {
        const result = await getTravelTime({
          origin: origin,
          destination: destination,
          transport: transport,
          time: getTime(),
        });
        const X1 = result.data.dataset.source
          ?.slice(1)
          .map((a) =>
            parseFloat(a[0]?.split(",")[0]?.slice(1, -1))
              ? parseFloat(a[0]?.split(",")[0]?.slice(1, -1))
              : 0
          );
        const X2 = result.data.dataset.source
          ?.slice(1)
          .map((a, i) =>
            parseFloat(a[0].split(",")[1]?.slice(1, -1))
              ? parseFloat(a[0].split(",")[1]?.slice(1, -1))
              : X1[i] + 10
          );
        // setTravelTimeDurationOrigin(option)
        setTravelTimeDurationOrigin({
          color: ["#7ACAF4"],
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
          yAxis: {
            type: "value",
            axisLabel: {
              formatter: (val) => (val >= 1000 ? `${val / 1000}K` : val),
            },
          },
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
              data: result.data.dataset.source
                ?.slice(1)
                .map((a, i) => [X1[i], X2[i], a[1], transport]),
            },
          ],
        });
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function getModeSplit() {
    try {
      const result = await getDataModeSplit(getTime());
      const item = result?.data?.dataset?.source?.slice(1).map((a) => a[0]);
      const value = result?.data?.dataset?.source?.slice(1).map((a) => a[1]);
      const combine = value.map((a, i) => {
        return { name: item[i], value: a };
      });
      if (combine) {
        setMultiModalSplit({
          tooltip: {
            trigger: "item",
            formatter:
              "<div style='padding:5px 0px; color:#101828; min-width:100px;'><span style='font-weight:600;'>{b}</span><div style='margin:5px 0 ;border-top:1px solid #E4E7EC;'></div>Total: <b>{c}</b></div>",
          },
          // legend: {
          //   orient: "vertical",
          //   bottom: "0%",
          //   left: "40%",
          //   icon: "circle",
          // },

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
      } else {
        console.log("gagal");
        setMultiModalSplit(null);
      }
    } catch (error) {
      console.log(error);
    }
  }
  // Function for get Inital data if
  async function InitData() {
    await getLocationOrigin();
    await getAllHeatMap();
    // await getFlowMap();
    await getTravelTimeJakarta();
    // // await getDataODTren();
    await getDataPeakTravel();
    await getModeSplit();
  }

  async function getCount() {
    try {
      const result = await getCountOriginDestination(
        origin[0],
        destination[0],
        transport,
        getTime()
      );
      setTotalTrip(
        result?.data?.dataset?.source.length > 1
          ? result?.data?.dataset?.source[1][4]
          : null
      );
    } catch (error) {
      console.log(error);
    }
  }

  // Initial State
  useEffect(() => {
    InitData();
  }, []);

  // Refresh listDestination after selected Origin
  useEffect(() => {
    if (origin) {
      // setDestination(null)
      setTotalTrip(null);
      getLocationDestination();
    }
  }, [origin]);

  useEffect(() => {
    setTravelTimeDurationOrigin();
    if (origin && destination) {
      getDataPeakTravel();
      getCount();
      getTravelTimeOriginDestination();
    }
  }, [origin, destination]);

  useEffect(() => {
    // TODO: Handle if data change from map to table without change other filter
    if (getTime().length > 1 && transport) {
      getDataPeakTravel();
      getTravelTimeJakarta();
      if (origin && destination) {
        getCount();
      }
      if (showTable === true) {
        setIsLoading(true);
        getAllHeatMap();
      } else {
        // setIsLoading(true);
        getLocationOrigin();
        getFlowMap();
      }
    }
  }, [selectedWeekly, transport, showTable]);

  useEffect(() => {
    if (summary.origin != "" && summary.destination != "") {
      listLocationOrigin?.map((val) => {
        if (val[1] == summary.origin) setOrigin(val);
        if (val[1] == summary.destination) setDestination(val);
      });
    }
  }, [summary.origin, summary.destination]);

  // Function Utils
  function getTime() {
    const getTime = selectedWeekly.map((a) => a.format("YYYY-MM-DD HH:mm:ss"));
    return getTime;
  }

  const totalSum = multiModalSplit?.series[0].data.reduce(
    (sum, entry) => sum + entry.value,
    0
  );
  console.log(totalSum);
  const getColorByStation = (name) => {
    switch (name) {
      case "TJ":
        return "#5C7BD9";
      case "MRT":
        return "#9FE080";
      case "LRT":
        return "#FFDC60"; // Replace with the actual color code for LRT
      default:
        return "#000000"; // Default color if 'name' doesn't match any case
    }
  };
  const dataForMultimodalSplit = multiModalSplit?.series[0].data.map(
    (entry) => ({
      ...entry,
      value: Math.ceil((entry.value / totalSum) * 10000) / 100,
      color: getColorByStation(entry.name),
    })
  );

  // function checkStateData() {
  //   if (metaData) {
  //     return false;
  //   } else {
  //     if (metaData.mode === transport) {
  //       return true;
  //     }
  //     return false
  //   }
  // }

  return (
    <Container>
      <Main>
        <FilterComponent>
          <Filter>
            <div className="t14-medium">Filters</div>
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
              />
            </div>

            {/* Filter Origin and Destination */}
            <div style={{ height: 52, width: 300 }}>
              <DropDownFilter
                placeholder={"Select Origin and Destination"}
                transport={transport}
                listData={listLocationOrigin}
                origin={origin}
                setOrigin={setOrigin}
                destination={destination}
                setDestination={setDestination}
                isOpen={isOpenLocation}
                handleOpen={handleLocationOpen}
                handleClose={() => {
                  setIsOpenLocation(false);
                }}
                setIsSearchDestination={setIsSearchDestination}
                handleApply={handleApply}
                globalSummary={summary}
                setSearchByDropdown={setSearchByDropdown}
                searchByDropdown={searchByDropdown}
              />
            </div>
            <div
              style={{
                height: 52,
                paddingBottom: -5,
              }}
            >
              <WeeklyDatePicker
                defaultValue={defaultValue}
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
        {isLoading ? (
          <LoadingWrapper>
            <Loading type={"bars"} color={"#625ADF"} />
          </LoadingWrapper>
        ) : (
          <div
            style={{
              height: "100vh",
              overflowY: "auto",
            }}
          >
            <div style={{ height: "100vh" }}>
              {allDataHeatMap ? (
                <>
                  <MapTableDisplay hide={showTable ? "appear" : "hide"}>
                    <Table
                      setSummaryData={setSummaryData}
                      setSearchByDropdown={setSearchByDropdown}
                      locationsData={listLocationOrigin}
                      // setSelectedOrigin={setOrigin}
                      // setSelectedDestination={setDestination}
                      // setTotalTrip={setTotalTrip}
                      allData={allDataHeatMap}
                      transport={transport}
                      setIsSearchDestination={setIsSearchDestination}
                    />
                  </MapTableDisplay>
                  <MapTableDisplay hide={showTable ? "hide" : "appear"}>
                    {allDataFlowMap && (
                      <FlowMap
                        transport={transport}
                        setSelectedSummary={setSelectedSummary}
                        locationsData={listLocationOrigin}
                        setSelectedOrigin={setOrigin}
                        setSelectedDestination={setDestination}
                        setTotalTrip={setTotalTrip}
                        setIsSearchDestination={setIsSearchDestination}
                        geoJson={allDataFlowMap}
                      />
                    )}
                  </MapTableDisplay>
                </>
              ) : null}
            </div>
          </div>
        )}
      </Main>
      <div
        style={{
          width: "25%",
          borderLeft: "1px solid var(--gray-300, #D0D5DD)",
          maxHeight: "calc(100vh - 117px)",
          padding: 24,
          overflowY: "auto",
          overflowX: "hidden",
        }}
      >
        <div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div style={{ fontWeight: 600, fontSize: 18 }}>Summary</div>
            <div className="hidden">...</div>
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
                {summary?.origin?.replace(pattern, "").trim()}
              </div>
              <Image
                src={"/icons/arrow.svg"}
                height={24}
                width={17}
                alt={"/icons/arrow.svg"}
                style={{ rotate: "90deg", marginBottom: 5 }}
              />
              <div style={{ fontWeight: 600, fontSize: 12, marginBottom: 5 }}>
                Destination
              </div>
              <div style={{ marginBottom: 5, fontSize: 14 }}>
                {summary?.destination?.replace(pattern, "").trim()}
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
                {summary?.totalTrip}
              </span>
            </div>
          </div>
          <div style={{ marginTop: 20 }}>
            <div
              className="t14-semibol"
              style={{ marginBottom: 20, fontWeight: 600, fontSize: 14 }}
            >
              Peak Travel Time
            </div>
            {peakTravelTime ? (
              <ReactEcharts
                style={{
                  padding: 0,
                  width: "110%",
                  display: "flex",
                }}
                option={peakTravelTime}
                notMerge={true}
              />
            ) : (
              "..."
            )}
          </div>
          <div style={{ marginTop: 12 }}>
            <div
              className="t14-semibol"
              style={{ marginBottom: 20, fontWeight: 600, fontSize: 14 }}
            >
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
                  cursor: travelTimeDurationOrigin ? "pointer" : "not-allowed",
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
                onClick={() => {
                  travelTimeDurationOrigin
                    ? setBarStat(false)
                    : setBarStat(true);
                }}
              >
                Origin and Destination
              </div>
            </div>
            {/* {barStat ? (
              travelTimeDuration ? (
                <ReactEcharts
                  style={{
                    padding: 0,
                    width: "100%",
                    display: "flex",
                  }}
                  option={travelTimeDuration}
                  notMerge={true}
                />
              ) : null
            ) : null} */}
            {/* <div>AA</div> */}
            {barStat
              ? travelTimeDuration && (
                  <ReactEcharts
                    style={{
                      padding: 0,
                      width: "110%",
                      display: "flex",
                    }}
                    option={travelTimeDuration}
                    notMerge={true}
                  />
                )
              : travelTimeDurationOrigin && (
                  <ReactEcharts
                    style={{
                      padding: 0,
                      width: "110%",
                      display: "flex",
                    }}
                    option={travelTimeDurationOrigin}
                    notMerge={true}
                  />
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
            {multiModalSplit ? (
              <ReactEcharts
                style={{
                  marginTop: -70,
                  marginLeft: -50,
                  width: 400,
                  height: 400,
                }}
                option={multiModalSplit}
                notMerge={true}
              />
            ) : (
              ""
            )}

            <TitleWrapper>
              <p className="t14-regular">Status</p>
              <p className="t14-regular">%</p>
            </TitleWrapper>
            {dataForMultimodalSplit?.map((val, index) => {
              return (
                <MultimodalWrapper key={index}>
                  <div>
                    <div
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "5px",
                        backgroundColor: val.color,
                      }}
                    />
                  </div>
                  <div className="t14-regular">{val.name}</div>
                  <div className="t14-semibold">{val.value}%</div>
                </MultimodalWrapper>
              );
            })}
          </div>
        </div>
      </div>
    </Container>
  );
};
