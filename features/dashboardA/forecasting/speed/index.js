import React, { useEffect, useRef, useState } from "react";
import ReactEcharts from "echarts-for-react";
import { options } from "../../../../dummy/optionsForecast";
import Image from "next/image";
import styles from "./speed.module.css";
import moment from "moment/moment";

import SwitchButton from "../../../../components/inputs/switchButton";
import { BASE_URL_DEV } from "@/api/saga";

export const Speed = ({ time, filterName }) => {
  const [poss, setPoss] = useState(0);
  const filter = ["Hourly", "Monthly", "Weekly"];
  const [option, setOption] = useState(options("speed"));
  const [filterCentral, setFilterCentral] = useState("Median");
  const COLORS = {
    inbound: "#625ADF", // purple
    outbound: "#7ACAF4", // blue
    combine: "#FDB022", // orange
  };

  const initialOption2 = {
    color: [COLORS.inbound, COLORS.outbound, COLORS.combine],
    colorBy: "series",
    legend: { show: false, data: ["Inbound", "Outbound", "Combine"] },
    tooltip: { trigger: "axis" },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: [
        "2025-08-01",
        "2025-08-02",
        "2025-08-03",
        "2025-08-04",
        "2025-08-05",
      ],
      axisLabel: { showMinLabel: false, fontWeight: "bolder" },
      axisTick: { show: false },
      axisLine: { show: false },
    },
    yAxis: { type: "value" },
    series: [
      {
        id: "inbound",
        name: "Inbound",
        type: "line",
        smooth: true,
        showSymbol: false,
        data: [120, 150, 170, 160, 180],
        itemStyle: { color: COLORS.inbound },
        lineStyle: { color: COLORS.inbound },
      },
      {
        id: "outbound",
        name: "Outbound",
        type: "line",
        smooth: true,
        showSymbol: false,
        data: [180, 200, 220, 210, 230],
        itemStyle: { color: COLORS.outbound },
        lineStyle: { color: COLORS.outbound },
      },
      {
        id: "combine",
        name: "Combine",
        type: "line",
        smooth: true,
        showSymbol: false,
        data: [300, 350, 390, 370, 410],
        itemStyle: { color: COLORS.combine },
        lineStyle: { color: COLORS.combine },
      },
    ],
  };
  const [option2, setOption2] = useState(initialOption2);

  // TODO: change validation compare with the API data
  useEffect(() => {
    function generateMockData(filterType) {
      let xAxis = [];
      let inbound = [];
      let outbound = [];
      let combine = [];

      if (filterType === "Hourly") {
        xAxis = Array.from({ length: 24 }, (_, i) => `${i}:00`);
        inbound = xAxis.map(() => Math.floor(Math.random() * 100) + 100);
        outbound = xAxis.map(() => Math.floor(Math.random() * 120) + 120);
      } else if (filterType === "Weekly") {
        xAxis = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
        inbound = xAxis.map(() => Math.floor(Math.random() * 500) + 200);
        outbound = xAxis.map(() => Math.floor(Math.random() * 500) + 200);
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
        inbound = xAxis.map(() => Math.floor(Math.random() * 1000) + 500);
        outbound = xAxis.map(() => Math.floor(Math.random() * 1000) + 500);
      }

      combine = inbound.map((v, i) => v + outbound[i]);
      return { xAxis, inbound, outbound, combine };
    }

    const mock = generateMockData(filter[poss]);

    setOption2((prev) => ({
      ...prev,
      color: [COLORS.inbound, COLORS.outbound, COLORS.combine],
      colorBy: "series",
      xAxis: { ...prev.xAxis, data: mock.xAxis },
      series: [
        {
          ...(prev.series.find((s) => s.id === "inbound") || {}),
          id: "inbound",
          name: "Inbound",
          type: "line",
          smooth: true,
          showSymbol: false,
          data: mock.inbound,
          itemStyle: { color: COLORS.inbound },
          lineStyle: { color: COLORS.inbound },
        },
        {
          ...(prev.series.find((s) => s.id === "outbound") || {}),
          id: "outbound",
          name: "Outbound",
          type: "line",
          smooth: true,
          showSymbol: false,
          data: mock.outbound,
          itemStyle: { color: COLORS.outbound },
          lineStyle: { color: COLORS.outbound },
        },
        {
          ...(prev.series.find((s) => s.id === "combine") || {}),
          id: "combine",
          name: "Combine",
          type: "line",
          smooth: true,
          showSymbol: false,
          data: mock.combine,
          itemStyle: { color: COLORS.combine },
          lineStyle: { color: COLORS.combine },
        },
      ],
    }));
  }, [time, poss, filterName, filterCentral]);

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

  useEffect(() => {
    async function getDataLine() {
      try {
        const res =
          filter[poss] === filter[0]
            ? await fetch(
                `${BASE_URL_DEV}/tcnf/forecastspeed?location=${encodeURIComponent(
                  filterName[0].value,
                )}&direction=all&starttime=${getTime.format(
                  "YYYY-MM-DD",
                )}T00:00:00-04:00&endtime=${getTime.format(
                  "YYYY-MM-DD",
                )}T23:59:59-04:00&type=speed&x_axis=hourly`,
              )
            : filter[poss] === filter[1]
              ? await fetch(
                  `${BASE_URL_DEV}/tcnf/forecastspeed?location=${encodeURIComponent(
                    filterName[0].value,
                  )}&direction=all&starttime=${getTime[0].format(
                    "YYYY-MM-DD",
                  )}&endtime=${getTime[1].format(
                    "YYYY-MM-DD",
                  )}&type=speed&x_axis=weekly`,
                )
              : await fetch(
                  `${BASE_URL_DEV}/tcnf/forecastspeed?location=${encodeURIComponent(
                    filterName[0].value,
                  )}&direction=all&starttime=${getTime[0].format(
                    "YYYY-MM-DD",
                  )}&endtime=${getTime[1].format(
                    "YYYY-MM-DD",
                  )}&type=speed&x_axis=monthly`,
                );

        const data = await res.json();
        const dataOnly = data;
        const name = data.dataset.source[0];
        const AllData = name.map((a, i) => {
          return {
            [a]: dataOnly
              .slice(1)
              .map((b) => b[i])
              .filter((c) => c !== "-"),
          };
        });
        addValueForecastingSpeed(AllData, filter[poss]);
      } catch (error) {
        console.log(error);
      }
    }
    getDataLine();
  }, [time, poss, filterName, filterCentral]);

  function addValueForecastingSpeed(getData, type) {
    var arr = time.map((a) => {
      return convertToAMPM(a.slice(11, 13));
    });
    var uniqueSigns = [];
    var countDict = {};

    for (var i = 0; i < arr.length; i++) {
      var elem = arr[i];
      if (countDict.hasOwnProperty(elem)) {
        countDict[elem] += 1;
        uniqueSigns.push(elem + "_" + countDict[elem]);
      } else {
        countDict[elem] = 0;
        uniqueSigns.push(elem);
      }
    }

    let timeLabel = getData[1].Short_time;

    if (type == "Monthly") {
      timeLabel = getData[0].Time;
      console.log(timeLabel.length);
      for (var i = 0; i < timeLabel.length; i++) {
        timeLabel[i] = moment(timeLabel[i].toString()).format(
          "dddd (DD MMM YYYY)",
        );
      }
    }

    const newOption = {
      ...options("speed"),
      xAxis: {
        ...options("speed").xAxis,
        data: timeLabel,
        boundaryGap: false,
        axisLabel: {
          formatter: function (value) {
            return type == "Monthly" ? value.substring(0, 3) : value;
          },
          interval: 1, // Show only 5 labels
        },
      },
    };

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
              getData[2].Inbound.length - 1,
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
              getData[3].Outbound.length - 1,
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
              getData[4].Total.length - 1,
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
    };
    setOption(tryData);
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
            option={option2}
          />
        </div>
      </div>
    </div>
  );
};
