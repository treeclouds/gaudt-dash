import React, { useEffect, useState } from "react";
import ReactEcharts from "echarts-for-react";
import { data2, getData, options } from "../../../../dummy/optionsVolumeWDate";
import Image from "next/image";
import { MultipleSelect } from "../../../../components/inputs/multipleSelect";
import SwitchButton from "../../../../components/inputs/switchButton";
import styles from "./volume.module.css";
import { DropDown } from "../../../../components/inputs/dropdown";
import DailyDatePicker from "../../../../components/daterange/daily";
import WeeklyDatePicker from "../../../../components/daterange/weekly";
import YearlyDatePicker from "../../../../components/daterange/yearly";
import { useRecoilState } from "recoil";
import {
  timevolumeHour1,
  timevolumeHour2,
  timevolumeMonth1,
  timevolumeMonth2,
  timevolumeWeek1,
  timevolumeWeek2,
} from "../../atom";
import moment from "moment/moment";
import DateObject from "react-date-object";
import { BASE_URL_DEV } from "@/api/saga";

export const Volume = ({ isCompare, setIsCompare, pos, setPos, filters }) => {
  const [count, setCount] = useState(0);
  const [comparison, setComparison] = useState([]);
  const filter = ["Hourly", "Weekly", "Monthly"];
  const [traffic, setTraffic] = useState("Inbound");
  const [filterTransport, setFilterTransport] = useState([
    { label: "Bus / Truck", value: "bustruck", check: true },
    { label: "Car", value: "car", check: true },
    { label: "Motorcycle", value: "motorcycle", check: true },
  ]);

  const [option, setOption] = useState(options());
  const volumeOptions = [
    { label: "Bus / Truck", value: "bustruck", check: true },
    { label: "Car", value: "car", check: true },
    { label: "Motorcycle", value: "motorcycle", check: true },
  ];
  const [hour1, setHour1] = useRecoilState(timevolumeHour1);
  const [hour2, setHour2] = useRecoilState(timevolumeHour2);
  const [week1, setWeek1] = useRecoilState(timevolumeWeek1);
  const [week2, setWeek2] = useRecoilState(timevolumeWeek2);
  const [month1, setMonth1] = useRecoilState(timevolumeMonth1);
  const [month2, setMonth2] = useRecoilState(timevolumeMonth2);

  function convertToAMPM(time) {
    const hour = parseInt(time, 10);

    const formattedHour = hour < 10 ? `0${hour}` : hour.toString();

    if (hour === 0) {
      return "12 AM";
    } else if (hour < 12) {
      return formattedHour + " AM";
    } else if (hour === 12) {
      return "12 PM";
    } else {
      return hour - 12 < 10
        ? `0${hour - 12} PM`
        : (hour - 12).toString() + " PM";
    }
  }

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
    }));
  };

  function handleYear() {
    // console.log("tes")
  }

  function handleDailyPicker() {}

  const initialOptionVolume = {
    legend: { show: false, data: ["Bus", "Car", "Motorcyclesss"] },
    tooltip: { trigger: "axis" },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: [],
      axisLabel: { showMinLabel: false, fontWeight: "bolder" },
      axisTick: { show: false },
      axisLine: { show: false },
    },
    yAxis: { type: "value" },
    series: [
      {
        name: "Bus",
        type: "line",
        smooth: true,
        showSymbol: false,
        data: [],
        lineStyle: { color: "#625ADF" },
      },
      {
        name: "Car",
        type: "line",
        smooth: true,
        showSymbol: false,
        data: [],
        lineStyle: { color: "#7ACAF4" },
      },
      {
        name: "Motorcycle",
        type: "line",
        smooth: true,
        showSymbol: false,
        data: [],
        lineStyle: { color: "#FDB022" },
      },
    ],
  };
  const [option2, setOptionVolume] = useState(initialOptionVolume);
  useEffect(() => {
    function generateMockVolumeData(filterType) {
      let xAxis = [];
      let bus = [];
      let car = [];
      let motorcycle = [];

      if (filterType === "Hourly") {
        xAxis = Array.from({ length: 24 }, (_, i) => `${i}:00`);
        bus = xAxis.map(() => Math.floor(Math.random() * 30) + 10);
        car = xAxis.map(() => Math.floor(Math.random() * 200) + 100);
        motorcycle = xAxis.map(() => Math.floor(Math.random() * 150) + 50);
      } else if (filterType === "Weekly") {
        xAxis = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
        bus = xAxis.map(() => Math.floor(Math.random() * 100) + 50);
        car = xAxis.map(() => Math.floor(Math.random() * 1000) + 400);
        motorcycle = xAxis.map(() => Math.floor(Math.random() * 800) + 300);
      } else {
        xAxis = [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ];
        bus = xAxis.map(() => Math.floor(Math.random() * 500) + 200);
        car = xAxis.map(() => Math.floor(Math.random() * 3000) + 1000);
        motorcycle = xAxis.map(() => Math.floor(Math.random() * 2000) + 800);
      }

      return { xAxis, bus, car, motorcycle };
    }

    const mock = generateMockVolumeData(filter[pos]);

    const colorMap = {
      bustruck: "#5A46F6", // purple
      car: "#4BC0C0", // blue
      motorcycle: "#FFB100", // orange
    };

    const seriesData = [];
    filterTransport.forEach((item) => {
      if (item.check) {
        let dataArr = [];
        if (item.value === "bustruck") dataArr = mock.bus;
        if (item.value === "car") dataArr = mock.car;
        if (item.value === "motorcycle") dataArr = mock.motorcycle;

        seriesData.push({
          name: item.label,
          type: "line",
          smooth: true,
          data: dataArr,
          lineStyle: { width: 3, color: colorMap[item.value] },
          itemStyle: { color: colorMap[item.value] },
        });
      }
    });

    setOptionVolume((prev) => ({
      ...prev,
      xAxis: { ...prev.xAxis, data: mock.xAxis },
      series: seriesData,
      legend: {
        ...prev.legend,
        data: filterTransport
          .filter((item) => item.check)
          .map((item) => item.label),
      },
    }));
  }, [
    pos,
    isCompare,
    filterTransport,
    traffic,
    hour1,
    hour2,
    week1,
    week2,
    month1,
    month2,
    filters,
  ]);
  useEffect(() => {
    setOption(options);
    async function withoutComparison(getTime) {
      try {
        const res = await fetch(
          filter[pos] === "Hourly"
            ? `${BASE_URL_DEV}/tcnf/tcnfgetvolume?location=${encodeURIComponent(
                filters[0].value,
              )}&direction=all&starttime=${getTime.format(
                "YYYY-MM-DD",
              )}T00:00:00-04:00&endtime=${getTime.format(
                "YYYY-MM-DD",
              )}T23:59:59-04:00&type=vol&x_axis=hourly`
            : filter[pos] === "Weekly"
              ? `${BASE_URL_DEV}/tcnf/tcnfgetvolume?location=${encodeURIComponent(
                  filters[0].value,
                )}&direction=all&starttime=${getTime[0].format(
                  "YYYY-MM-DD",
                )}&endtime=${getTime[1].format(
                  "YYYY-MM-DD",
                )}&type=vol&x_axis=weekly`
              : `${BASE_URL_DEV}/tcnf/tcnfgetvolume?location=${encodeURIComponent(
                  filters[0].value,
                )}&direction=all&starttime=${getTime.format(
                  "YYYY",
                )}-01-01&endtime=${getTime.format(
                  "YYYY",
                )}-12-31&type=vol&x_axis=monthly`,
        );

        const data = await res.json();
        const name = data.dataset.source[0];

        const repairedData = name.map((a, i) => {
          return {
            name: a,
            data: data.dataset.source.map((b) => b[i]).slice(1),
          };
        });

        let xAxis = repairedData[1].data.slice(1);

        if (filter[pos] === "Weekly") {
          xAxis = [];
          let arrDataDate1 = repairedData[0].data.slice(1);
          let arrDataDay1 = repairedData[1].data.slice(1);

          for (let i = 0; i < arrDataDate1.length; i++) {
            xAxis.push("D" + (i + 1) + ";" + arrDataDate1[i]);
          }
        }

        let yAxis = [];
        if (traffic === "Inbound") {
          yAxis = repairedData
            .filter((a) => a.name.split("_")[0] === "In")
            .map((b) => {
              if (b.name.split("_")[1] === "bustruck") {
                return {
                  ...b,
                  name: b.name.split("_")[1],
                  type: "line",
                  smooth: true,
                  showSymbol: false,
                  lineStyle: {
                    color: "#625ADF",
                  },
                };
              } else if (b.name.split("_")[1] === "car") {
                return {
                  ...b,
                  name: b.name.split("_")[1],
                  type: "line",
                  smooth: true,
                  showSymbol: false,
                  lineStyle: {
                    color: "#7ACAF4",
                  },
                };
              } else if (b.name.split("_")[1] === "motorcycle") {
                return {
                  ...b,
                  name: b.name.split("_")[1],
                  type: "line",
                  smooth: true,
                  showSymbol: false,
                  lineStyle: {
                    color: "#FDB022",
                  },
                };
              }
            });
        } else if (traffic === "Outbound") {
          yAxis = repairedData
            .filter((a) => a.name.split("_")[0] === "Out")
            .map((b) => {
              if (b.name.split("_")[1] === "bustruck") {
                return {
                  ...b,
                  name: b.name.split("_")[1],
                  type: "line",
                  smooth: true,
                  showSymbol: false,
                  lineStyle: {
                    color: "#625ADF",
                  },
                };
              } else if (b.name.split("_")[1] === "car") {
                return {
                  ...b,
                  name: b.name.split("_")[1],
                  type: "line",
                  smooth: true,
                  showSymbol: false,
                  lineStyle: {
                    color: "#7ACAF4",
                  },
                };
              } else if (b.name.split("_")[1] === "motorcycle") {
                return {
                  ...b,
                  name: b.name.split("_")[1],
                  type: "line",
                  smooth: true,
                  showSymbol: false,
                  lineStyle: {
                    color: "#FDB022",
                  },
                };
              }
            });
        } else if (traffic === "Combine") {
          yAxis = repairedData
            .filter((a) => a.name.split("_")[0] === "T")
            .map((b) => {
              if (b.name.split("_")[1] === "bustruck") {
                return {
                  ...b,
                  name: b.name.split("_")[1],
                  type: "line",
                  smooth: true,
                  showSymbol: false,
                  lineStyle: {
                    color: "#625ADF",
                  },
                };
              } else if (b.name.split("_")[1] === "car") {
                return {
                  ...b,
                  name: b.name.split("_")[1],
                  type: "line",
                  smooth: true,
                  showSymbol: false,
                  lineStyle: {
                    color: "#7ACAF4",
                  },
                };
              } else if (b.name.split("_")[1] === "motorcycle") {
                return {
                  ...b,
                  name: b.name.split("_")[1],
                  type: "line",
                  smooth: true,
                  showSymbol: false,
                  lineStyle: {
                    color: "#FDB022",
                  },
                };
              }
            });
        }
        const yAxis2 = filterTransport.map((a) => {
          return yAxis.filter((b) => b.name === a.value)[0];
        });
        addValueWithoutComparison(xAxis, yAxis2);
      } catch (error) {
        console.log(error);
      }
    }
    async function withComparison(getTime, getTime2) {
      try {
        //value1
        const res = await fetch(
          filter[pos] === "Hourly"
            ? `${BASE_URL_DEV}/tcnf/tcnfgetvolume?location=${encodeURIComponent(
                filters[0].value,
              )}&direction=all&starttime=${getTime.format(
                "YYYY-MM-DD",
              )}T00:00:00-04:00&endtime=${getTime.format(
                "YYYY-MM-DD",
              )}T23:59:59-04:00&type=vol&x_axis=hourly`
            : filter[pos] === "Weekly"
              ? `${BASE_URL_DEV}/tcnf/tcnfgetvolume?location=${encodeURIComponent(
                  filters[0].value,
                )}&direction=all&starttime=${getTime[0].format(
                  "YYYY-MM-DD",
                )}&endtime=${getTime[1].format(
                  "YYYY-MM-DD",
                )}&type=vol&x_axis=weekly`
              : `${BASE_URL_DEV}/tcnf/tcnfgetvolume?location=${encodeURIComponent(
                  filters[0].value,
                )}&direction=all&starttime=${getTime.format(
                  "YYYY",
                )}-01-01&endtime=${getTime.format(
                  "YYYY",
                )}-12-31&type=vol&x_axis=monthly`,
        );

        const data = await res.json();
        const name = data.dataset.source[0];
        const repairedData = name.map((a, i) => {
          return {
            name: a,
            data: data.dataset.source.map((b) => b[i]).slice(1),
          };
        });
        let xAxis = repairedData[1].data.slice(1);
        const raw = repairedData[0].data.slice(1);
        let day = 0;
        // const xAxisTry = raw.map((a) => {
        //   day = day + 1
        //   return filter[pos] === "Hourly"
        //     ? convertToAMPM(a[0].split(" ")[1].slice(0, 2))
        //     : filter[pos] === "Daily"
        //     ? `D${day}`
        //     : a[0]
        // })
        // console.log(raw)
        // console.log(xAxisTry)
        let yAxis = [];
        if (traffic === "Inbound") {
          yAxis = repairedData
            .filter((a) => a.name.split("_")[0] === "In")
            .map((b) => {
              if (b.name.split("_")[1] === "bustruck") {
                return {
                  ...b,
                  name: b.name.split("_")[1],
                  type: "line",
                  smooth: true,
                  showSymbol: false,
                  lineStyle: {
                    color: "#625ADF",
                  },
                };
              } else if (b.name.split("_")[1] === "car") {
                return {
                  ...b,
                  name: b.name.split("_")[1],
                  type: "line",
                  smooth: true,
                  showSymbol: false,
                  lineStyle: {
                    color: "#7ACAF4",
                  },
                };
              } else if (b.name.split("_")[1] === "motorcycle") {
                return {
                  ...b,
                  name: b.name.split("_")[1],
                  type: "line",
                  smooth: true,
                  showSymbol: false,
                  lineStyle: {
                    color: "#FDB022",
                  },
                };
              }
            });
        } else if (traffic === "Outbound") {
          yAxis = repairedData
            .filter((a) => a.name.split("_")[0] === "Out")
            .map((b) => {
              if (b.name.split("_")[1] === "bustruck") {
                return {
                  ...b,
                  name: b.name.split("_")[1],
                  type: "line",
                  smooth: true,
                  showSymbol: false,
                  lineStyle: {
                    color: "#625ADF",
                  },
                };
              } else if (b.name.split("_")[1] === "car") {
                return {
                  ...b,
                  name: b.name.split("_")[1],
                  type: "line",
                  smooth: true,
                  showSymbol: false,
                  lineStyle: {
                    color: "#7ACAF4",
                  },
                };
              } else if (b.name.split("_")[1] === "motorcycle") {
                return {
                  ...b,
                  name: b.name.split("_")[1],
                  type: "line",
                  smooth: true,
                  showSymbol: false,
                  lineStyle: {
                    color: "#FDB022",
                  },
                };
              }
            });
        } else if (traffic === "Combine") {
          yAxis = repairedData
            .filter((a) => a.name.split("_")[0] === "T")
            .map((b) => {
              if (b.name.split("_")[1] === "bustruck") {
                return {
                  ...b,
                  name: b.name.split("_")[1],
                  type: "line",
                  smooth: true,
                  showSymbol: false,
                  lineStyle: {
                    color: "#625ADF",
                  },
                };
              } else if (b.name.split("_")[1] === "car") {
                return {
                  ...b,
                  name: b.name.split("_")[1],
                  type: "line",
                  smooth: true,
                  showSymbol: false,
                  lineStyle: {
                    color: "#7ACAF4",
                  },
                };
              } else if (b.name.split("_")[1] === "motorcycle") {
                return {
                  ...b,
                  name: b.name.split("_")[1],
                  type: "line",
                  smooth: true,
                  showSymbol: false,
                  lineStyle: {
                    color: "#FDB022",
                  },
                };
              }
            });
        }
        const yAxis2 = filterTransport.map((a) => {
          return yAxis.filter((b) => b.name === a.value)[0];
        });
        //value2
        const res2 = await fetch(
          filter[pos] === "Hourly"
            ? `${BASE_URL_DEV}/tcnf/tcnfgetvolume?location=${encodeURIComponent(
                filters[0].value,
              )}&direction=all&starttime=${getTime2.format(
                "YYYY-MM-DD",
              )}T00:00:00-04:00&endtime=${getTime2.format(
                "YYYY-MM-DD",
              )}T23:59:59-04:00&type=vol&x_axis=hourly`
            : filter[pos] === "Weekly"
              ? `${BASE_URL_DEV}/tcnf/tcnfgetvolume?location=${encodeURIComponent(
                  filters[0].value,
                )}&direction=all&starttime=${getTime2[0].format(
                  "YYYY-MM-DD",
                )}&endtime=${getTime2[1].format(
                  "YYYY-MM-DD",
                )}&type=vol&x_axis=weekly`
              : `${BASE_URL_DEV}/tcnf/tcnfgetvolume?location=${encodeURIComponent(
                  filters[0].value,
                )}&direction=all&starttime=${getTime2.format(
                  "YYYY",
                )}-01-01&endtime=${getTime2.format(
                  "YYYY",
                )}-12-31&type=vol&x_axis=monthly`,
        );

        const data2 = await res2.json();
        const name2 = data2.dataset.source[0];

        if (name2) {
          const repairedData2 = name2.map((a, i) => {
            return {
              name: a,
              data: data2.dataset.source.map((b) => b[i]).slice(1),
            };
          });
          // const xAxis2 = repairedData2[1].data.slice(1)

          if (filter[pos] === "Weekly") {
            xAxis = [];
            let arrDataDate1 = repairedData[0].data.slice(1);
            let arrDataDay1 = repairedData[1].data.slice(1);
            let arrDataDate2 = repairedData2[0].data.slice(1);

            for (let i = 0; i < arrDataDate1.length; i++) {
              xAxis.push(
                "D" + (i + 1) + ";" + arrDataDate1[i] + ";" + arrDataDate2[i],
              );
            }
          }

          let yAxis3 = [];
          if (traffic === "Inbound") {
            yAxis3 = repairedData2
              .filter((a) => a.name.split("_")[0] === "In")
              .map((b) => {
                if (b.name.split("_")[1] === "bustruck") {
                  return {
                    ...b,
                    name: b.name.split("_")[1] + "_1",
                    type: "line",
                    smooth: true,
                    showSymbol: false,
                    lineStyle: {
                      color: "#625ADF",
                      type: "dashed",
                    },
                  };
                } else if (b.name.split("_")[1] === "car") {
                  return {
                    ...b,
                    name: b.name.split("_")[1] + "_1",
                    type: "line",
                    smooth: true,
                    showSymbol: false,
                    lineStyle: {
                      type: "dashed",
                      color: "#7ACAF4",
                    },
                  };
                } else if (b.name.split("_")[1] === "motorcycle") {
                  return {
                    ...b,
                    name: b.name.split("_")[1] + "_1",
                    type: "line",
                    smooth: true,
                    showSymbol: false,
                    lineStyle: {
                      type: "dashed",
                      color: "#FDB022",
                    },
                  };
                }
              });
          } else if (traffic === "Outbound") {
            yAxis3 = repairedData2
              .filter((a) => a.name.split("_")[0] === "Out")
              .map((b) => {
                if (b.name.split("_")[1] === "bustruck") {
                  return {
                    ...b,
                    name: b.name.split("_")[1] + "_1",
                    type: "line",
                    smooth: true,
                    showSymbol: false,
                    lineStyle: {
                      type: "dashed",
                      color: "#625ADF",
                    },
                  };
                } else if (b.name.split("_")[1] === "car") {
                  return {
                    ...b,
                    name: b.name.split("_")[1] + "_1",
                    type: "line",
                    smooth: true,
                    showSymbol: false,
                    lineStyle: {
                      type: "dashed",
                      color: "#7ACAF4",
                    },
                  };
                } else if (b.name.split("_")[1] === "motorcycle") {
                  return {
                    ...b,
                    name: b.name.split("_")[1] + "_1",
                    type: "line",
                    smooth: true,
                    showSymbol: false,
                    lineStyle: {
                      type: "dashed",
                      color: "#FDB022",
                    },
                  };
                }
              });
          } else if (traffic === "Combine") {
            yAxis3 = repairedData2
              .filter((a) => a.name.split("_")[0] === "T")
              .map((b) => {
                if (b.name.split("_")[1] === "bustruck") {
                  return {
                    ...b,
                    name: b.name.split("_")[1] + "_1",
                    type: "line",
                    smooth: true,
                    showSymbol: false,
                    lineStyle: {
                      type: "dashed",
                      color: "#625ADF",
                    },
                  };
                } else if (b.name.split("_")[1] === "car") {
                  return {
                    ...b,
                    name: b.name.split("_")[1] + "_1",
                    type: "line",
                    smooth: true,
                    showSymbol: false,
                    lineStyle: {
                      type: "dashed",
                      color: "#7ACAF4",
                    },
                  };
                } else if (b.name.split("_")[1] === "motorcycle") {
                  return {
                    ...b,
                    name: b.name.split("_")[1] + "_1",
                    type: "line",
                    smooth: true,
                    showSymbol: false,
                    lineStyle: {
                      type: "dashed",
                      color: "#FDB022",
                    },
                  };
                }
              });
          }
          const yAxis4 = filterTransport.map((a) => {
            return yAxis3.filter((b) => b.name.split("_")[0] === a.value)[0];
          });
          addValueWithComparison(xAxis, [...yAxis2, ...yAxis4]);
        } else {
          addValueWithComparison(xAxis, [...yAxis2]);
        }
      } catch (error) {
        console.log(error);
      }
    }
    if (filter[pos] === "Hourly") {
      if (hour1 && filters) {
        if (hour2) {
          withComparison(hour1, hour2);
        } else {
          withoutComparison(hour1);
        }
      }
    } else if (filter[pos] === "Weekly") {
      if (week1 && filters) {
        if (week2) {
          withComparison(week1, week2);
        } else {
          withoutComparison(week1);
        }
      }
    } else if (filter[pos] === "Monthly") {
      if (month1 && filters) {
        if (month2) {
          withComparison(month1, month2);
        } else {
          withoutComparison(month1);
        }
      }
    }
  }, [
    pos,
    isCompare,
    filterTransport,
    traffic,
    hour1,
    hour2,
    week1,
    week2,
    month1,
    month2,
    filters,
  ]);

  function filterByKey(arr, key) {
    try {
      return arr.filter((obj) => key in obj)[0][key];
    } catch (error) {
      return undefined;
    }
  }

  const addValueWithoutComparison = (xAxis, yAxis) => {
    let date1 = "";

    if (filter[pos] === "Hourly")
      date1 = moment(hour1.toString()).format("DD MMM YYYY");
    else date1 = moment(week1[0].toString()).format("DD MMM YYYY");

    const newOption = {
      ...options(date1, null),
      xAxis: {
        ...options(date1, null).xAxis,
        data: xAxis,
      },
    };

    const tryData = {
      ...newOption,
      grid: { top: 10, left: 40, right: 20 },
      legend: {
        data: [`bustruck`, `car`, `motorcycle`],
        selected: {
          bustruck: true,
          car: true,
          motorcycle: true,
        },
        show: false,
      },
      yAxis: {
        type: "value",
        axisLabel: {
          formatter: (val) => (val >= 1000 ? `${val / 1000}K` : val),
        },
      },
      series: yAxis,
    };
    setOption(tryData);
  };
  const addValueWithComparison = (xAxis, yAxis) => {
    let date1 = "";
    let date2 = "";

    if (filter[pos] === "Hourly") {
      date1 = moment(hour1.toString()).format("DD MMM YYYY");
      date2 = moment(hour2.toString()).format("DD MMM YYYY");
    } else {
      date1 = moment(week1[0].toString()).format("DD MMM YYYY");
      date2 = moment(week2[0].toString()).format("DD MMM YYYY");
    }

    const newOption = {
      ...options(date1, date2),
      xAxis: {
        ...options(date1, date2).xAxis,
        data: xAxis,
      },
    };

    const tryData = {
      ...newOption,
      grid: { top: 10, left: 40, right: 20 },
      legend: {
        data: [
          `bustruck`,
          `car`,
          `motorcycle`,
          `bustruck_1`,
          `car_1`,
          `motorcycle_1`,
        ],
        selected: {
          bustruck: true,
          car: true,
          motorcycle: true,
          bustruck_1: true,
          car_1: true,
          motorcycle_1: true,
        },
        show: false,
      },
      series: yAxis,
    };
    setOption(tryData);
  };

  return (
    <div className="mx-4">
      <div className="d-flex mt-4 n border rounded-pill ">
        <SwitchButton items={filter} pos={pos} setPos={setPos} />
      </div>
      <div className=" mt-4 ">
        <div style={{ position: "relative" }}>
          {pos === 0 ? (
            <>
              <span className={`${styles.labelDate}`}>Select Date</span>
              <div
                style={{
                  position: "relative",
                  height: "48px",
                  marginTop: "8px",
                }}
              >
                <DailyDatePicker
                  value={hour1}
                  setValue={setHour1}
                  handleApply={handleDailyPicker}
                />
              </div>
            </>
          ) : pos === 1 ? (
            <>
              <span className={`${styles.labelDate}`}>Select Date Range</span>
              <div
                style={{
                  position: "relative",
                  height: "48px",
                  marginTop: "8px",
                }}
              >
                <WeeklyDatePicker
                  value={week1}
                  setValue={setWeek1}
                  defaultValue={week1}
                />
              </div>
            </>
          ) : (
            <>
              <span className={`${styles.labelDate}`}>Select Year</span>
              <div
                style={{
                  position: "relative",
                  height: "48px",
                  marginTop: "8px",
                }}
              >
                <YearlyDatePicker
                  value={month1}
                  setValue={setMonth1}
                  handleApply={handleYear}
                />
              </div>
            </>
          )}
        </div>

        {isCompare === false ? (
          <span className="text-secondary " style={{ fontSize: 12 }}>
            Add Comparison?{" "}
            <a href="#">
              <span
                className={`${styles.compare}`}
                onClick={() => {
                  setHour2(new DateObject("2023/01/02"));
                  setWeek2([
                    new DateObject("2023/01/02"),
                    new DateObject("2023/01/02").add(6, "day"),
                  ]);
                  setComparison((prevComparison) => [
                    ...prevComparison,
                    `Compare_${
                      comparison[comparison.length - 1] != undefined
                        ? parseInt(
                            comparison[comparison.length - 1].split("_")[1],
                          ) + 1
                        : 1
                    }`,
                  ]);
                  setCount(count + 1);
                  setIsCompare(true);
                }}
              >
                Compare
              </span>
            </a>
          </span>
        ) : (
          <></>
        )}
      </div>
      {isCompare ? (
        <div className=" mt-4">
          <span className={`${styles.labelDate}`}>Compared</span>

          {pos === 0 ? (
            <>
              <span className={`${styles.labelDate}`}> Date</span>
              <div
                style={{
                  position: "relative",
                  height: "48px",
                  marginTop: "8px",
                }}
              >
                <DailyDatePicker
                  value={hour2}
                  setValue={setHour2}
                  handleApply={handleDailyPicker}
                />
              </div>
            </>
          ) : pos === 1 ? (
            <>
              <span className={`${styles.labelDate}`}> Date Range</span>
              <div
                style={{
                  position: "relative",
                  height: "48px",
                  marginTop: "8px",
                }}
              >
                <WeeklyDatePicker value={week2} setValue={setWeek2} />
              </div>
            </>
          ) : (
            <>
              <span className={`${styles.labelDate}`}> Year</span>
              <div
                style={{
                  position: "relative",
                  height: "48px",
                  marginTop: "8px",
                }}
              >
                <YearlyDatePicker
                  value={month2}
                  setValue={setMonth2}
                  handleApply={handleYear}
                />
              </div>
            </>
          )}
          <a href="#">
            <span
              className={`${styles.compare}`}
              onClick={() => {
                setIsCompare(false);
                setHour2();
                setWeek2();
                setMonth2();
              }}
            >
              Remove Comparison
            </span>
          </a>
        </div>
      ) : (
        <></>
      )}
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
          options={volumeOptions}
          filter={[...new Set(filterTransport)]}
          setFilter={setFilterTransport}
        />
      </div>
      <div className={`${styles.chartContainer}`}>
        <div className={`${styles.legend}`}>
          <div className={`${styles.basedLegend}`}>
            {isCompare ? (
              <div
                className={`${styles.labelLegend}`}
                style={{ paddingRight: "16px" }}
              >
                Based:{" "}
              </div>
            ) : (
              <></>
            )}
            <div className={`${styles.legendImage}`}>
              <div
                className={`${styles.lebelImage}`}
                onClick={() => showHideValue("bustruck")}
              >
                <div className={`${styles.icon}`}>
                  <Image
                    alt="/icons/circlepurple.svg"
                    src={"/icons/circlepurple.svg"}
                    width={12}
                    height={12}
                  />
                </div>
                <div className={`${styles.text}`}>Bus</div>
              </div>
            </div>
            <div className={`${styles.legendImage}`}>
              <div
                className={`${styles.lebelImage}`}
                onClick={() => showHideValue("car")}
              >
                <div className={`${styles.icon}`}>
                  <Image
                    alt="/icons/circleblue.svg"
                    src={"/icons/circleblue.svg"}
                    width={12}
                    height={12}
                  />
                </div>
                <div className={`${styles.text}`}>Car</div>
              </div>
            </div>
            <div className={`${styles.legendImage}`}>
              <div
                className={`${styles.lebelImage}`}
                onClick={() => showHideValue("motorcycle")}
              >
                <div className={`${styles.icon}`}>
                  <Image
                    alt="/icons/circleyellow.svg"
                    src={"/icons/circleyellow.svg"}
                    width={12}
                    height={12}
                  />
                </div>
                <div className={`${styles.text}`}>Motorcycle</div>
              </div>
            </div>
          </div>

          {isCompare ? (
            <div className={`${styles.basedLegend}`}>
              <div className={`${styles.labelLegend}`}>Compare: </div>
              <div className={`${styles.legendImage}`}>
                <div
                  className={`${styles.lebelImage}`}
                  onClick={() => showHideValue("bustruck_1")}
                >
                  <div className={`${styles.icon}`}>
                    <Image
                      alt="/icons/circlepurpledashed.svg"
                      src={"/icons/circlepurpledashed.svg"}
                      width={12}
                      height={12}
                    />
                  </div>
                  <div className={`${styles.text}`}>Bus</div>
                </div>
              </div>
              <div className={`${styles.legendImage}`}>
                <div
                  className={`${styles.lebelImage}`}
                  onClick={() => showHideValue("car_1")}
                >
                  <div className={`${styles.icon}`}>
                    <Image
                      alt="/icons/circlebluedashed.svg"
                      src={"/icons/circlebluedashed.svg"}
                      width={12}
                      height={12}
                    />
                  </div>
                  <div className={`${styles.text}`}>Car</div>
                </div>
              </div>
              <div className={`${styles.legendImage}`}>
                <div
                  className={`${styles.lebelImage}`}
                  onClick={() => showHideValue("motorcycle_1")}
                >
                  <div className={`${styles.icon}`}>
                    <Image
                      alt="/icons/circleyellowdashed.svg"
                      src={"/icons/circleyellowdashed.svg"}
                      width={12}
                      height={12}
                    />
                  </div>
                  <div className={`${styles.text}`}>Motorcycle</div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
        <div className={`${styles.chart}`}>
          {option2 && option2.series && option2.series.length > 0 ? (
            <ReactEcharts
              style={{ width: "100%", height: "400px" }}
              option={option2} //real one name option
              notMerge={true}
            />
          ) : (
            <div style={{ textAlign: "center", padding: "40px" }}>
              Loading chart...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
