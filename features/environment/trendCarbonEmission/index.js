import { useState } from "react";
import SwitchButton from "../../../components/inputs/switchButton";
import styles from "./trendCarbonEmission.module.css";
import ReactEcharts from "echarts-for-react";
import DailyDatePicker from "../../../components/daterange/daily";
import WeeklyDatePicker from "../../../components/daterange/weekly";
import YearlyDatePicker from "../../../components/daterange/yearly";
import { useEffect } from "react";
import DateObject from "react-date-object";
import Image from "next/image";
import {
  compareEnv,
  timeenvHour1,
  timeenvHour2,
  timeenvMonth1,
  timeenvMonth2,
  timeenvWeek1,
  timeenvWeek2,
} from "../atom";
import { useRecoilState } from "recoil";
import moment from "moment";

function Legend({ line, setLine, label, svg, isData }) {
  return (
    <div
      onClick={() => {
        setLine(!line);
      }}
      style={{ display: "flex", alignItems: "center" }}
    >
      <Image
        src={`/icons/${svg}.svg`}
        alt={`/icons/${svg}.svg`}
        width={15}
        height={15}
        style={{ marginRight: "5px" }}
      />
      {label}
    </div>
  );
}

const TrendCarbonEmission = ({ layer1, layer2 }) => {
  const option = (
    day1,
    getDataLineLayer1,
    compared,
    day2,
    getDataLineLayer2,
    layer,
    line1,
    line2,
    line3,
    line4,
  ) => {
    const getSeries = [
      layer?.layer2 !== undefined
        ? compared
          ? [
              {
                name: layer?.layer1,
                type: "line",
                data: getDataLineLayer1 ? getDataLineLayer1.yAxis1 : ["null"],
                showSymbol: false,

                smooth: true,
                lineStyle: {
                  color: "#625ADF",
                },
              },
              {
                name: layer?.layer1 + " dashed",
                type: "line",
                data: totalDataLineLayer1_compared
                  ? totalDataLineLayer1_compared.yAxis1
                  : ["null"],
                showSymbol: false,

                smooth: true,
                lineStyle: {
                  type: "dashed",
                  color: "#625ADF",
                },
              },
              {
                name: layer?.layer2,
                type: "line",
                data: getDataLineLayer2 ? getDataLineLayer2.yAxis1 : ["null"],
                showSymbol: false,

                smooth: true,
                lineStyle: {
                  color: "#64B6E1",
                },
              },
              {
                name: layer?.layer2 + " dashed",
                type: "line",
                data: totalDataLineLayer2_compared
                  ? totalDataLineLayer2_compared.yAxis1
                  : ["null"],
                showSymbol: false,

                smooth: true,
                lineStyle: {
                  type: "dashed",
                  color: "#64B6E1",
                },
              },
            ]
          : [
              {
                name: layer?.layer1,
                type: "line",
                data: layer?.layer1
                  ? getDataLineLayer1
                    ? getDataLineLayer1.yAxis1
                    : ["null"]
                  : ["null"],
                showSymbol: false,

                smooth: true,
                lineStyle: {
                  color: "#525ADF",
                },
              },
              {
                name: layer?.layer2,
                type: "line",
                data: layer?.layer2
                  ? getDataLineLayer2
                    ? getDataLineLayer2.yAxis1
                    : ["null"]
                  : ["null"],
                showSymbol: false,

                smooth: true,
                lineStyle: {
                  color: "#64B6E1",
                },
              },
            ]
        : compared
          ? [
              {
                name: day1,
                type: "line",
                data: getDataLineLayer1 ? getDataLineLayer1.yAxis1 : ["null"],
                showSymbol: false,

                smooth: true,
                lineStyle: {
                  color: "#625ADF",
                },
              },
              {
                name: day2 + " compared",
                type: "line",
                data: totalDataLineLayer1_compared
                  ? totalDataLineLayer1_compared.yAxis1
                  : ["null"],
                showSymbol: false,

                smooth: true,
                lineStyle: {
                  type: "dashed",
                  color: "#625ADF",
                },
              },
            ]
          : [
              {
                name: day1,
                type: "line",
                data: getDataLineLayer1 ? getDataLineLayer1.yAxis1 : ["null"],
                showSymbol: false,

                smooth: true,
                lineStyle: {
                  normal: {
                    color: "#625ADF",
                  },
                },
              },
            ],
    ];
    // setAvail(getSeries)

    const getLegend = [
      layer?.layer2
        ? compared
          ? [
              layer?.layer1,
              layer?.layer1 + " dashed",
              layer?.layer2,
              layer?.layer2 + " dashed",
            ]
          : [layer?.layer1, layer?.layer2]
        : compared
          ? [day1, day2 + " compared"]
          : [day1],
    ];

    const getLegendSelected = [
      layer?.layer2
        ? compared
          ? {
              [layer?.layer1]: line1,
              [layer?.layer1 + " dashed"]: line2,
              [layer?.layer2]: line3,
              [layer?.layer2 + " dashed"]: line4,
            }
          : { [layer?.layer1]: line1, [layer?.layer2]: line3 }
        : compared
          ? { [day1]: line1, [day2 + " compared"]: line2 }
          : { [day1]: line1 },
    ];
    let getX = [];
    // console.log(getDataLineLayer1?.xAxis.length, getDataLineLayer2?.xAxis.length)
    if (totalDataLineLayer1_compared && totalDataLineLayer1) {
      if (
        totalDataLineLayer1.xAxis.length <
        totalDataLineLayer1_compared.xAxis.length
      ) {
        getX.push(...totalDataLineLayer1_compared.xAxis);
      } else if (
        totalDataLineLayer1.xAxis.length >=
        totalDataLineLayer1_compared.xAxis.length
      ) {
        getX.push(...totalDataLineLayer1_compared.xAxis);
        // getX.push(...totalDataLineLayer1.xAxis)
      }
    } else if (totalDataLineLayer1) {
      getX.push(...totalDataLineLayer1.xAxis);
    } else if (totalDataLineLayer1_compared) {
      getX.push(...totalDataLineLayer1_compared.xAxis);
    }
    const data = {
      grid: {
        top: 0,
      },
      tooltip: {
        trigger: "axis",
        formatter: (a) => {
          function GetTooltip(a) {
            if (a?.length === 1) {
              return `<div style="margin-right:20px;"><b>${a[0].axisValue}</b><br/>(*g per passenger per trip)<br/><br/><b>Selected:<br/></b>
              <div style="display:flex;align-items:center;">
              <Image
              src="/icons/circlepurple.svg"
              alt="/icons/circlepurple.svg"
              width={15}
              height={15}
              style="margin-right: 5px;"
            />${a[0].seriesName}: <b> <span style="visibility: hidden;">t</span> ${a[0].value}g CO&#178;</b></div></div>`;
            } else if (
              (a.length === 2) &
              (a[1].seriesName.split(" ")[
                a[1].seriesName.split(" ").length - 1
              ] ===
                "compared")
            ) {
              let axisValueDate = a[0].axisValue.split(";");
              return `<div style="margin-right:20px;"><b>${
                axisValueDate[0]
              }</b><br/>(*g per passenger per trip)</br><div style="display: grid; row-gap: .25rem; margin-top: 1rem;"><b>Selected <span style="font-weight: 400;">
                  ${axisValueDate.length > 1 ? "(" + moment(axisValueDate[1]).format("DD MMM YYYY") + ")" : " :"}
                </span> <br/></b>  <div style="display:flex;align-items:center;">
                <Image
                src="/icons/circlepurple.svg"
                alt="/icons/circlepurple.svg"
                width={15}
                height={15}
              /> <b><span style="visibility: hidden;">t</span> ${
                a[0].value
              }g CO&#178;</div></div></b><div style="display: grid; row-gap: .25rem; margin-top: 1rem;"><b>Compared <span style="font-weight: 400;">
                ${axisValueDate.length > 1 ? "(" + moment(axisValueDate[2]).format("DD MMM YYYY") + ")" : " :"}
              </span> <br/></b> <div style="display:flex;align-items:center;">
                <Image
                src="/icons/circlepurpledashed.svg"
                alt="/icons/circlepurpledashed.svg"
                width={15}
                height={15}
                style="margin-right: 5px;"
              />${a[1].seriesName.replace(
                " compared",
                "",
              )} <span style="visibility: hidden;">t</span><b>  ${
                a[1].value
              }g CO&#178;</div></div></b></div>`;
            } else if (a.length === 2) {
              return `<div style="margin-right:20px;"><b>${
                a[0].axisValue
              }</b><br/>(*g per passenger per trip)<br/><br/><b>Selected:<br/></b>
              <div style="display:flex;align-items:center;">
              <Image
              src="/icons/circlepurple.svg"
              alt="/icons/circlepurple.svg"
              width={15}
              height={15}
              style="margin-right: 5px;"
            />${a[0].seriesName.replace(
              " dashed",
              "",
            )}:<b> <span style="visibility: hidden;">t</span> ${
              a[0].value
            }g CO&#178;</b></div><div style="display:flex;align-items:center;">
            <Image
            src="/icons/circleblue.svg"
            alt="/icons/circleblue.svg"
            width={15}
            height={15}
            style="margin-right: 5px;"
          />${a[1].seriesName.replace(
            " dashed",
            "",
          )}:<b> <span style="visibility: hidden;">t</span> ${
            a[1].value
          }g CO&#178;</b></div></div>`;
            } else if (a.length === 3) {
              if (
                a[0].seriesName.split(" ")[
                  a[0].seriesName.split(" ").length - 1
                ] === "dashed"
              ) {
                return `<div style="margin-right:20px;"><b>${
                  a[0].axisValue
                }</b><br/>(*g per passenger per trip)<br/><br/><b>Selected:<br/><div style="display:flex;align-items:center;">
              <Image
              src="/icons/circleblue.svg"
              alt="/icons/circleblue.svg"
              width={15}
              height={15}
              style="margin-right: 5px;"
            /></b>${a[1].seriesName.replace(
              " dashed",
              "",
            )}:<b> <span style="visibility: hidden;">t</span> ${
              a[1].value
            }g CO&#178;</b></b></div><br/><b>Compared:<br/></b>
                <div style="display:flex;align-items:center;">
                <Image
                src="/icons/circlepurpledashed.svg"
                alt="/icons/circlepurpledashed.svg"
                width={15}
                height={15}
                style="margin-right: 5px;"
              />${a[0].seriesName.replace(
                " dashed",
                "",
              )}:<b><span style="visibility: hidden;">t</span>  ${
                a[0].value
              }g CO&#178;</b></div><div style="display:flex;align-items:center;">
                <Image
                src="/icons/circlebluedashed.svg"
                alt="/icons/circlebluedashed.svg"
                width={15}
                height={15}
                style="margin-right: 5px;"
              />${a[2].seriesName.replace(
                " dashed",
                "",
              )}:<b><span style="visibility: hidden;">t</span>  ${
                a[2].value
              }g CO&#178;</b></div></div>`;
              }
              return "tes";
            } else if (a.length === 4) {
              return `<div style="margin-right:20px;"><b>${
                a[0].axisValue
              }</b><br/>(*g per passenger per trip)<br/><br/><b>Selected:<br/><div style="display:flex;align-items:center;">
              <Image
              src="/icons/circlepurple.svg"
              alt="/icons/circlepurple.svg"
              width={15}
              height={15}
              style="margin-right: 5px;"
            /></b>${a[0].seriesName.replace(
              " dashed",
              "",
            )}:<b><span style="visibility: hidden;">t</span>  ${
              a[0].value
            }g CO&#178;</div><div style="display:flex;align-items:center;">
            <Image
            src="/icons/circleblue.svg"
            alt="/icons/circleblue.svg"
            width={15}
            height={15}
            style="margin-right: 5px;"
          /></b>${a[2].seriesName.replace(
            " dashed",
            "",
          )}:<b> <span style="visibility: hidden;">t</span> ${
            a[2].value
          }g CO&#178;</b></b></div><br/><b>Compared:<br/></b>
              <div style="display:flex;align-items:center;">
              <Image
              src="/icons/circlepurpledashed.svg"
              alt="/icons/circlepurpledashed.svg"
              width={15}
              height={15}
              style="margin-right: 5px;"
            />${a[1].seriesName.replace(
              " dashed",
              "",
            )}:<b><span style="visibility: hidden;">t</span>  ${
              a[1].value
            }g CO&#178;</b></div><div style="display:flex;align-items:center;">
              <Image
              src="/icons/circlebluedashed.svg"
              alt="/icons/circlebluedashed.svg"
              width={15}
              height={15}
              style="margin-right: 5px;"
            />${a[3].seriesName.replace(
              " dashed",
              "",
            )}:<b><span style="visibility: hidden;">t</span>  ${
              a[3].value
            }g CO&#178;</b></div></div>`;
            }
          }
          return `${GetTooltip(a)}`;
        },
      },
      legend: {
        data: getLegend[0],
        show: false,
        icon: "circle",
        selected: getLegendSelected[0],
      },
      grid: {
        left: "3%",
        right: "4%",
        bottom: "3%",
        containLabel: true,
      },
      toolbox: {
        feature: {
          saveAsImage: {},
        },
      },
      xAxis: {
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          formatter: (value) => {
            value = value.split(";");
            return value[0].includes("D") ? value[0] : value[0];
          },
          showMinLabel: false,
          fontWeight: "bolder",
        },
        type: "category",
        boundaryGap: false,
        data: getX,
      },
      yAxis: {
        type: "value",
      },
      series: getSeries[0],
    };
    return data;
  };
  const listFilter = ["Hourly", "Daily", "Monthly"];
  // const [comparison, setComparison] = useState()
  const [filter, setfilter] = useState(0);

  // Use this state to change and get Date Range!
  const [day2, setDay2] = useState();
  const [totalDataLineLayer1, setTotalDataLineLayer1] = useState();
  const [totalDataLineLayer1_compared, setTotalDataLineLayer1_compared] =
    useState();
  const [totalDataLineLayer2, setTotalDataLineLayer2] = useState();
  const [totalDataLineLayer2_compared, setTotalDataLineLayer2_compared] =
    useState();
  const [isData1, SetisData1] = useState(true);
  const [isData1_compared, SetisData1_compared] = useState(true);
  const [isData2, SetisData2] = useState(true);
  const [isData2_compared, SetisData2_compared] = useState(true);
  const [isCompare, setIsCompare] = useRecoilState(compareEnv);
  const [line1, setLine1] = useState(true);
  const [line2, setLine2] = useState(true);
  const [line3, setLine3] = useState(true);
  const [line4, setLine4] = useState(true);

  const [hour1, setHour1] = useRecoilState(timeenvHour1);
  const [hour2, setHour2] = useRecoilState(timeenvHour2);
  const [week1, setWeek1] = useRecoilState(timeenvWeek1);
  const [week2, setWeek2] = useRecoilState(timeenvWeek2);
  const [month1, setMonth1] = useRecoilState(timeenvMonth1);
  const [month2, setMonth2] = useRecoilState(timeenvMonth2);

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

  function handleDailyPicker1() {}

  function handleDailyPicker2() {
    setIsCompare({ compare: true, showCompareDate: true });
  }

  function handleYear() {}
  function handleYear2() {
    setIsCompare({ compare: true, showCompareDate: true });
  }
  function handleWeek() {
    // setIsCompare({ compare: true, showCompareDate: true })
  }

  function handleWeek2() {
    setIsCompare({ compare: true, showCompareDate: true });
  }

  async function getDataLineLayer1(params) {
    try {
      const api = "api";
      const data = await fetch(
        params.period === "Hourly"
          ? `https://${api}.gaudt.org/tcnf/getdata?location=${params.layer.replace(
              " ",
              "%20",
            )}&direction=all&starttime=${params.time.format(
              "YYYY-MM-DD",
            )}%2000:00:00%2B07:00&endtime=${params.time.format(
              "YYYY-MM-DD",
            )}%2023:59:59%2B07:00&type=co2e&period=hour`
          : params.period === "Daily"
            ? `https://${api}.gaudt.org/tcnf/getdata?location=${params.layer.replace(
                " ",
                "%20",
              )}&direction=all&starttime=${params.time[0].format(
                "YYYY-MM-DD",
              )}%2000:00:00%2B07:00&endtime=${params.time[1].format(
                "YYYY-MM-DD",
              )}%2023:59:59%2B07:00&type=co2e&period=day`
            : `https://${api}.gaudt.org/tcnf/getdata?location=${params.layer.replace(
                " ",
                "%20",
              )}&direction=all&starttime=${params.time.format(
                "YYYY",
              )}-01-01%2000:00:00%2B07:00&endtime=${params.time.format(
                "YYYY",
              )}-12-31%2023:59:59%2B07:00&type=co2e&period=month`,
      );

      const dataJson1 = await data.json();
      let xAxisData = [];
      let arrData1 = dataJson1.dataset.source.slice(2);

      if (listFilter[filter] === "Daily") {
        for (let i = 0; i < arrData1.length; i++) {
          xAxisData[i] = "Day " + (i + 1) + ";" + arrData1[i][0];
        }
      } else {
        xAxisData = dataJson1.dataset.source
          .map((a, i) =>
            a[0].slice(11, 13)
              ? listFilter[filter] === "Hourly"
                ? convertToAMPM(a[0].slice(11, 13))
                : listFilter[filter] === "Daily"
                  ? `Day ${i}`
                  : moment(a[0]).format("MMM")
              : "null",
          )
          .slice(1);
      }

      const data1 = {
        xAxis: xAxisData,
        yAxis1: dataJson1.dataset.source.map((a) => a[4]).slice(1),
      };

      if (data1.yAxis1.length < 1) {
        SetisData1(false);
      } else {
        SetisData1(true);
      }

      if (data1.xAxis.length > 7) {
        data1.xAxis = data1.xAxis.slice(0, -1);
      }

      setTotalDataLineLayer1(data1);
      if (params.time2) {
        const data = await fetch(
          params.period === "Hourly"
            ? `https://${api}.gaudt.org/tcnf/getdata?location=${params.layer.replace(
                " ",
                "%20",
              )}&direction=all&starttime=${params.time2.format(
                "YYYY-MM-DD",
              )}%2000:00:00%2B07:00&endtime=${params.time2.format(
                "YYYY-MM-DD",
              )}%2023:59:59%2B07:00&type=co2e&period=hour`
            : params.period === "Daily"
              ? `https://${api}.gaudt.org/tcnf/getdata?location=${params.layer.replace(
                  " ",
                  "%20",
                )}&direction=all&starttime=${params.time2[0].format(
                  "YYYY-MM-DD",
                )}%2000:00:00%2B07:00&endtime=${params.time2[1].format(
                  "YYYY-MM-DD",
                )}%2023:59:59%2B07:00&type=co2e&period=day`
              : `https://${api}.gaudt.org/tcnf/getdata?location=${params.layer.replace(
                  " ",
                  "%20",
                )}&direction=all&starttime=${params.time2.format(
                  "YYYY",
                )}-01-01%2000:00:00%2B07:00&endtime=${params.time2.format(
                  "YYYY",
                )}-12-31%2023:59:59%2B07:00&type=co2e&period=month`,
        );

        const res = await data.json();
        let arrData2 = res.dataset.source.slice(2);
        xAxisData = [];

        if (listFilter[filter] === "Daily") {
          for (let i = 0; i < arrData1.length; i++) {
            xAxisData[i] =
              "Day " + (i + 1) + ";" + arrData1[i][0] + ";" + arrData2[i][0];
          }
        } else {
          xAxisData = res.dataset.source
            .map((a, i) =>
              a[0].slice(11, 13)
                ? listFilter[filter] === "Hourly"
                  ? convertToAMPM(a[0].slice(11, 13))
                  : `Day ${i}`
                : "null",
            )
            .slice(1);
        }

        const data1 = {
          xAxis: xAxisData,
          yAxis1: res.dataset.source.map((a) => a[4]).slice(1),
        };

        if (data1.yAxis1.length < 1) {
          SetisData1_compared(false);
        } else {
          SetisData1_compared(true);
        }

        if (data1.xAxis.length > 7) {
          data1.xAxis = data1.xAxis.slice(0, -1);
        }

        setTotalDataLineLayer1_compared(data1);
      }
    } catch (error) {
      console.log("error di trend carbon emission", error);
    }
  }
  async function getDataLineLayer2(params) {
    try {
      const api = "api";
      const data = await fetch(
        params.period === "Hourly"
          ? `https://${api}.gaudt.org/tcnf/getdata?location=${params.layer.replace(
              " ",
              "%20",
            )}&direction=all&starttime=${params.time.format(
              "YYYY-MM-DD",
            )}%2000:00:00%2B07:00&endtime=${params.time.format(
              "YYYY-MM-DD",
            )}%2023:59:59%2B07:00&type=co2e&period=hour`
          : params.period === "Daily"
            ? `https://${api}.gaudt.org/tcnf/getdata?location=${params.layer.replace(
                " ",
                "%20",
              )}&direction=all&starttime=${params.time[0].format(
                "YYYY-MM-DD",
              )}%2000:00:00%2B07:00&endtime=${params.time[1].format(
                "YYYY-MM-DD",
              )}%2023:59:59%2B07:00&type=co2e&period=day`
            : `https://${api}.gaudt.org/tcnf/getdata?location=${params.layer.replace(
                " ",
                "%20",
              )}&direction=all&starttime=${params.time.format(
                "YYYY",
              )}-01-01%2000:00:00%2B07:00&endtime=${params.time.format(
                "YYYY",
              )}-12-31%2023:59:59%2B07:00&type=co2e&period=month`,
      );

      const res = await data.json();
      const data1 = {
        xAxis: res.dataset.source
          .map((a, i) =>
            a[0].slice(11, 13)
              ? listFilter[filter] === "Hourly"
                ? convertToAMPM(a[0].slice(11, 13))
                : listFilter[filter] === "Daily"
                  ? `D ${i}`
                  : moment(a[0]).format("MMM")
              : "null",
          )
          .slice(1),
        yAxis1: res.dataset.source.map((a) => a[4]).slice(1),
      };

      if (data1.yAxis1.length < 1) {
        SetisData2(false);
      } else {
        SetisData2(true);
      }
      setTotalDataLineLayer2(data1);
      if (params.time2) {
        const data = await fetch(
          params.period === "Hourly"
            ? `https://${api}.gaudt.org/tcnf/getdata?location=${params.layer.replace(
                " ",
                "%20",
              )}&direction=all&starttime=${params.time2.format(
                "YYYY-MM-DD",
              )}%2000:00:00%2B07:00&endtime=${params.time2.format(
                "YYYY-MM-DD",
              )}%2023:59:59%2B07:00&type=co2e&period=hour`
            : params.period === "Daily"
              ? `https://${api}.gaudt.org/tcnf/getdata?location=${params.layer.replace(
                  " ",
                  "%20",
                )}&direction=all&starttime=${params.time2[0].format(
                  "YYYY-MM-DD",
                )}%2000:00:00%2B07:00&endtime=${params.time2[1].format(
                  "YYYY-MM-DD",
                )}%2023:59:59%2B07:00&type=co2e&period=day`
              : `https://${api}.gaudt.org/tcnf/getdata?location=${params.layer.replace(
                  " ",
                  "%20",
                )}&direction=all&starttime=${params.time2.format(
                  "YYYY",
                )}-01-01%2000:00:00%2B07:00&endtime=${params.time2.format(
                  "YYYY",
                )}-12-31%2023:59:59%2B07:00&type=co2e&period=month`,
        );

        const res = await data.json();
        const data1 = {
          xAxis: res.dataset.source
            .map((a, i) =>
              a[0].slice(11, 13)
                ? listFilter[filter] === "Hourly"
                  ? convertToAMPM(a[0].slice(11, 13))
                  : `Day ${i}`
                : "null",
            )
            .slice(1),
          yAxis1: res.dataset.source.map((a) => a[4]).slice(1),
        };
        if (data1.yAxis1.length < 1) {
          SetisData2_compared(false);
        } else {
          SetisData2_compared(true);
        }

        setTotalDataLineLayer2_compared(data1);
      }
    } catch (error) {
      console.log("error di trend carbon emission", error);
    }
  }

  useEffect(() => {
    if (layer1) {
      if (listFilter[filter] === "Hourly") {
        if (hour2 && hour1) {
          getDataLineLayer1({
            layer: layer1,
            period: listFilter[filter],
            time: hour1,
            time2: hour2,
          });
          setIsCompare({ compare: true, showCompareDate: true });
        } else if (hour1) {
          getDataLineLayer1({
            layer: layer1,
            period: listFilter[filter],
            time: hour1,
          });
          setIsCompare({ compare: true, showCompareDate: false });
          SetisData1_compared(true);
          setTotalDataLineLayer1_compared();
        }
      } else if (listFilter[filter] === "Daily") {
        if (week2 && week1) {
          getDataLineLayer1({
            layer: layer1,
            period: listFilter[filter],
            time: week1,
            time2: week2,
          });
          setIsCompare({ compare: true, showCompareDate: true });
        } else if (week1) {
          getDataLineLayer1({
            layer: layer1,
            period: listFilter[filter],
            time: week1,
          });
          setTotalDataLineLayer1_compared();
          setIsCompare({ compare: true, showCompareDate: false });
          SetisData1_compared(true);
        }
      } else if (listFilter[filter] === "Monthly") {
        if (month2 && month1) {
          getDataLineLayer1({
            layer: layer1,
            period: listFilter[filter],
            time: month1,
            time2: month2,
          });
          setIsCompare({ compare: true, showCompareDate: true });
        } else if (month1) {
          getDataLineLayer1({
            layer: layer1,
            period: listFilter[filter],
            time: month1,
          });
          setTotalDataLineLayer1_compared();
          SetisData1_compared(true);
          setIsCompare({ compare: true, showCompareDate: false });
        }
      }
    } else {
      setTotalDataLineLayer1();
    }

    if (layer2) {
      if (listFilter[filter] === "Hourly") {
        if (hour2 && hour1) {
          getDataLineLayer2({
            layer: layer2,
            period: listFilter[filter],
            time: hour1,
            time2: hour2,
          });
        } else if (hour1) {
          getDataLineLayer2({
            layer: layer2,
            period: listFilter[filter],
            time: hour1,
          });
          SetisData2_compared(true);
          setTotalDataLineLayer2_compared();
        }
      } else if (listFilter[filter] === "Daily") {
        if (week2 && week1) {
          getDataLineLayer2({
            layer: layer2,
            period: listFilter[filter],
            time: week1,
            time2: week2,
          });
        } else if (week1) {
          getDataLineLayer2({
            layer: layer2,
            period: listFilter[filter],
            time: week1,
          });
          SetisData2_compared(true);
          setTotalDataLineLayer2_compared();
        }
      } else if (listFilter[filter] === "Monthly") {
        if (month2 && month1) {
          getDataLineLayer2({
            layer: layer2,
            period: listFilter[filter],
            time: month1,
            time2: month2,
          });
        } else if (month1) {
          getDataLineLayer2({
            layer: layer2,
            period: listFilter[filter],
            time: month1,
          });
          SetisData2_compared(true);
          setTotalDataLineLayer2_compared();
        }
      }
    } else {
      setTotalDataLineLayer2();
    }
    console.log(totalDataLineLayer1, totalDataLineLayer1_compared, isCompare);
  }, [
    layer1,
    layer2,
    filter,
    line1,
    line2,
    line3,
    hour1,
    hour2,
    week1,
    week2,
    month1,
    month2,
  ]);

  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.filterBox}`}>
        <div className={`${styles.filter}`}>
          <SwitchButton items={listFilter} pos={filter} setPos={setfilter} />
        </div>
        {filter === 0 ? (
          <>
            <div className={`${styles.dateRangeBox}`}>
              <DailyDatePicker
                value={hour1}
                setValue={setHour1}
                handleApply={handleDailyPicker1}
              />
            </div>
            <div className={`${styles.dateRangeBox}`}>
              <DailyDatePicker
                value={hour2}
                setValue={setHour2}
                handleApply={handleDailyPicker2}
                isCompare={isCompare}
              />
            </div>
          </>
        ) : filter === 1 ? (
          <>
            <div className={`${styles.dateRangeBox}`}>
              <WeeklyDatePicker
                value={week1}
                setValue={setWeek1}
                handleApply={handleWeek}
              />
            </div>
            <div className={`${styles.dateRangeBox}`}>
              <WeeklyDatePicker
                value={week2}
                setValue={setWeek2}
                handleApply={handleWeek2}
                isCompare={isCompare}
              />
            </div>
          </>
        ) : (
          <>
            <div className={`${styles.dateRangeBox}`}>
              <YearlyDatePicker
                value={month1}
                setValue={setMonth1}
                handleApply={handleYear}
              />
            </div>
            <div className={`${styles.dateRangeBox}`}>
              <YearlyDatePicker
                value={month2}
                setValue={setMonth2}
                handleApply={handleYear2}
                isCompare={isCompare}
              />
            </div>
          </>
        )}
      </div>
      <div style={{ display: "flex" }}>
        <div
          style={{
            display:
              !isData1 || !isData2 || !isData1_compared || !isData2_compared
                ? "initial"
                : "none",
            padding: "10px 14px 10px 14px",
            border: "1px dashed #DC6803",
            color: "#DC6803",
            borderRadius: 6,
            backgroundColor: "#FFFCF5",
          }}
        >
          Data not available for <b>selected range date</b> in this area. Please
          select another date or area.
        </div>
      </div>
      <div className={`${styles.chartBox}`}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          {layer1 ? (
            totalDataLineLayer2 ? (
              isCompare?.showCompareDate ? (
                <>
                  <span style={{ fontWeight: "bolder" }}> Selected:</span>
                  <div style={{ width: "10px" }} />
                  <div style={{ color: isData1 ? "" : "#DC6803" }}>
                    <Legend
                      svg={`circlepurple`}
                      line={line1}
                      setLine={setLine1}
                      label={layer1}
                    />
                  </div>
                  <div style={{ width: "10px" }} />{" "}
                  <div style={{ color: isData2 ? "" : "#DC6803" }}>
                    <Legend
                      svg={`circleblue`}
                      line={line3}
                      setLine={setLine3}
                      label={layer2}
                    />
                  </div>
                  <div style={{ width: "10px" }} />|
                  <div style={{ width: "10px" }} />
                  <span style={{ fontWeight: "bolder" }}> Compared:</span>
                  <div style={{ width: "10px" }} />
                  <div style={{ color: isData1_compared ? "" : "#DC6803" }}>
                    <Legend
                      svg={`circlepurpledashed`}
                      line={line2}
                      setLine={setLine2}
                      label={layer1}
                    />
                  </div>
                  <div style={{ width: "10px" }} />
                  <div style={{ color: isData2_compared ? "" : "#DC6803" }}>
                    <Legend
                      svg={`circlebluedashed`}
                      line={line4}
                      setLine={setLine4}
                      label={layer2}
                    />
                  </div>
                </>
              ) : (
                <>
                  <div style={{ color: isData1 ? "" : "#DC6803" }}>
                    <Legend
                      svg={`circlepurple`}
                      line={line1}
                      setLine={setLine1}
                      label={layer1}
                    />
                  </div>
                  <div style={{ width: "10px" }} />
                  <div style={{ color: isData2 ? "" : "#DC6803" }}>
                    <Legend
                      svg={`circleblue`}
                      line={line3}
                      setLine={setLine3}
                      label={layer2}
                    />
                  </div>
                </>
              )
            ) : isCompare?.showCompareDate ? (
              <>
                <span style={{ fontWeight: "bolder" }}> Selected:</span>
                <div style={{ width: "10px" }} />
                <div style={{ color: isData1 ? "" : "#DC6803" }}>
                  <Legend
                    svg={`circlepurple`}
                    line={line1}
                    setLine={setLine1}
                    label={
                      listFilter[filter] === "Hourly"
                        ? hour1
                          ? hour1.format("DD MM YYYY")
                          : new DateObject().format("DD MM YYYY")
                        : listFilter[filter] === "Daily"
                          ? `${
                              !week1
                                ? "week data"
                                : week1[0].format("DD MMM YYYY")
                            } - ${
                              !week1
                                ? "week data"
                                : week1[1].format("DD MMM YYYY")
                            }`
                          : month1
                            ? month1.format("YYYY")
                            : new DateObject().format("YYYY")
                    }
                  />
                </div>
                <div style={{ width: "10px" }} />|
                <div style={{ width: "10px" }} />
                <span style={{ fontWeight: "bolder" }}> Compared:</span>
                <div
                  style={{
                    width: "10px",
                  }}
                />
                <div style={{ color: isData1_compared ? "" : "#DC6803" }}>
                  <Legend
                    svg={`circlepurpledashed`}
                    line={line2}
                    setLine={setLine2}
                    label={
                      listFilter[filter] === "Hourly"
                        ? hour2
                          ? hour2.format("DD MM YYYY")
                          : new DateObject().format("DD MM YYYY")
                        : listFilter[filter] === "Daily"
                          ? `${
                              !week2
                                ? "week data"
                                : week2[0].format("DD MMM YYYY")
                            } - ${
                              !week2
                                ? "week data"
                                : week2[1].format("DD MMM YYYY")
                            }`
                          : month2
                            ? month2.format("YYYY")
                            : new DateObject().format("YYYY")
                    }
                  />
                </div>
              </>
            ) : (
              <></>
            )
          ) : (
            <></>
          )}
        </div>
        <>
          {layer1 ? (
            <ReactEcharts
              notMerge={true}
              option={
                totalDataLineLayer2
                  ? isCompare?.showCompareDate
                    ? option(
                        listFilter[filter] === "Hourly"
                          ? hour1
                            ? hour1.format("DD MM YYYY")
                            : new DateObject().format("DD MM YYYY")
                          : `${
                              !week1
                                ? "week data"
                                : week1[0].format("DD MMM YYYY")
                            } - ${
                              !week1
                                ? "week data"
                                : week1[1].format("DD MMM YYYY")
                            }`,
                        totalDataLineLayer1,
                        true,
                        day2 ? day2.format("DD MM YYYY") : "",
                        totalDataLineLayer2,
                        { layer1: layer1, layer2: layer2 },
                        line1,
                        line2,
                        line3,
                        line4,
                        // setAvail
                      )
                    : option(
                        listFilter[filter] === "Hourly"
                          ? hour1
                            ? hour1.format("DD MM YYYY")
                            : new DateObject().format("DD MM YYYY")
                          : `${
                              !week1
                                ? "week data"
                                : week1[0].format("DD MMM YYYY")
                            } - ${
                              !week1
                                ? "week data"
                                : week1[0].format("DD MMM YYYY")
                            }`,
                        totalDataLineLayer1,
                        undefined,
                        undefined,
                        totalDataLineLayer2,
                        { layer1: layer1, layer2: layer2 },
                        line1,
                        undefined,
                        line3,
                        undefined,
                        // setAvail
                      )
                  : isCompare?.showCompareDate
                    ? option(
                        listFilter[filter] === "Hourly"
                          ? hour1
                            ? hour1.format("DD MM YYYY")
                            : new DateObject().format("DD MM YYYY")
                          : `${
                              !week1
                                ? "week data"
                                : week1[0].format("DD MMM YYYY")
                            } - ${
                              !week1
                                ? "week data"
                                : week1[1].format("DD MMM YYYY")
                            }`,
                        totalDataLineLayer1,
                        true,
                        day2 ? day2.format("DD MM YYYY") : "",
                        undefined,
                        undefined,
                        line1,
                        line2,
                        undefined,
                        undefined,
                        // setAvail
                      )
                    : option(
                        listFilter[filter] === "Hourly"
                          ? hour1
                            ? hour1.format("DD MM YYYY")
                            : new DateObject().format("DD MM YYYY")
                          : `${
                              !week1
                                ? "week data"
                                : week1[0].format("DD MMM YYYY")
                            } - ${
                              !week1
                                ? "week data"
                                : week1[1].format("DD MMM YYYY")
                            }`,
                        totalDataLineLayer1,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        line1,
                        undefined,
                        undefined,
                        undefined,
                        // setAvail
                      )
              }
              style={{ height: "100%" }}
            />
          ) : (
            <></>
          )}
        </>
      </div>
    </div>
  );
};

export default TrendCarbonEmission;
