import React, { useEffect, useState } from "react";
import ReactEcharts from "echarts-for-react";
import Image from "next/image";
import styles from "./cost.module.css";
import SwitchButton from "../../../../components/inputs/switchButton";
import YearlyDatePicker from "../../../../components/daterange/yearly";
import moment from "moment/moment";
import { useRecoilState } from "recoil";
import {
  timecostMonth1,
  timecostMonth2,
  timecostYear1,
  timecostYear2,
} from "../../atom";
import { options } from "./optionsCost";
import { BASE_URL_DEV } from "@/api/saga";

export const Cost = ({ isCompare, setIsCompare, pos, setPos, filters }) => {
  const [count, setCount] = useState(0);
  const [comparison, setComparison] = useState([]);
  const filter = ["Monthly", "Yearly"];
  const [option, setOption] = useState(options("cost"));

  const [month1, setMonth1] = useRecoilState(timecostMonth1);
  const [month2, setMonth2] = useRecoilState(timecostMonth2);
  const [year1, setYear1] = useRecoilState(timecostYear1);
  const [year2, setYear2] = useRecoilState(timecostYear2);

  // TODO: change validation compare with the API data
  const [option2, setOption2] = useState({
    tooltip: {
      trigger: "axis",
      valueFormatter: (value) => `$ ${value.toLocaleString("en-US")}`,
    },
    legend: {
      data: ["Inbound", "Outbound", "Combined"],
      textStyle: { color: "#333" },
    },
    grid: { left: "3%", right: "4%", bottom: "3%", containLabel: true },
    xAxis: {
      type: "category",
      data: [], // default kosong
    },
    yAxis: {
      type: "value",
      axisLabel: {
        formatter: (value) => `$ ${value.toLocaleString("en-US")}`,
      },
    },
    series: [], // default kosong
  });

  useEffect(() => {
    function rand(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function generateMockCost(type) {
      if (type === "Monthly") {
        const labels = moment.monthsShort(); // ["Jan","Feb",...]
        const inbound = labels.map(() => rand(1000, 5000));
        const outbound = labels.map(() => rand(800, 4000));
        const total = inbound.map((v, i) => v + outbound[i]);
        return { labels, inbound, outbound, total };
      }

      // Yearly
      const currentYear = moment().year();
      const labels = Array.from({ length: 5 }, (_, i) =>
        String(currentYear - 4 + i),
      );
      const inbound = labels.map(() => rand(5000, 30000));
      const outbound = labels.map(() => rand(4000, 25000));
      const total = inbound.map((v, i) => v + outbound[i]);
      return { labels, inbound, outbound, total };
    }

    const inboundColor = "#4F81BD";
    const outboundColor = "#C0504D";
    const combinedColor = "#9BBB59";

    function buildSeriesBlock(prefix, dataSet, isCompareBlock) {
      const opacity = isCompareBlock ? 0.35 : 1;
      const dashed = isCompareBlock ? "dashed" : "solid";
      return [
        {
          name: prefix === "main" ? "Inbound" : "Inbound (Compare)",
          type: "line",
          smooth: true,
          showSymbol: false,
          data: dataSet.inbound,
          lineStyle: { color: inboundColor, type: dashed, opacity },
          itemStyle: { color: inboundColor, opacity },
        },
        {
          name: prefix === "main" ? "Outbound" : "Outbound (Compare)",
          type: "line",
          smooth: true,
          showSymbol: false,
          data: dataSet.outbound,
          lineStyle: { color: outboundColor, type: dashed, opacity },
          itemStyle: { color: outboundColor, opacity },
        },
        {
          name: prefix === "main" ? "Combined" : "Combined (Compare)",
          type: "line",
          smooth: true,
          showSymbol: false,
          data: dataSet.total,
          lineStyle: { color: combinedColor, type: dashed, opacity },
          itemStyle: { color: combinedColor, opacity },
        },
      ];
    }

    // === Dummy update sesuai filter dan compare ===
    if (filter[pos] === "Monthly") {
      if (!month1) return;

      if (isCompare && month2) {
        const m1 = generateMockCost("Monthly");
        const m2 = generateMockCost("Monthly");
        setOption2((prev) => ({
          ...prev,
          xAxis: { ...prev.xAxis, data: m1.labels },
          series: [
            ...buildSeriesBlock("main", m1, false),
            ...buildSeriesBlock("cmp", m2, true),
          ],
          legend: {
            ...prev.legend,
            data: [
              "Inbound",
              "Outbound",
              "Combined",
              "Inbound (Compare)",
              "Outbound (Compare)",
              "Combined (Compare)",
            ],
          },
        }));
      } else {
        const m = generateMockCost("Monthly");
        setOption2((prev) => ({
          ...prev,
          xAxis: { ...prev.xAxis, data: m.labels },
          series: buildSeriesBlock("main", m, false),
          legend: { ...prev.legend, data: ["Inbound", "Outbound", "Combined"] },
        }));
      }
    }

    if (filter[pos] === "Yearly") {
      if (!year1) return;

      if (isCompare && year2) {
        const y1 = generateMockCost("Yearly");
        const y2 = generateMockCost("Yearly");
        setOption2((prev) => ({
          ...prev,
          xAxis: { ...prev.xAxis, data: y1.labels },
          series: [
            ...buildSeriesBlock("main", y1, false),
            ...buildSeriesBlock("cmp", y2, true),
          ],
          legend: {
            ...prev.legend,
            data: [
              "Inbound",
              "Outbound",
              "Combined",
              "Inbound (Compare)",
              "Outbound (Compare)",
              "Combined (Compare)",
            ],
          },
        }));
      } else {
        const y = generateMockCost("Yearly");
        setOption2((prev) => ({
          ...prev,
          xAxis: { ...prev.xAxis, data: y.labels },
          series: buildSeriesBlock("main", y, false),
          legend: { ...prev.legend, data: ["Inbound", "Outbound", "Combined"] },
        }));
      }
    }
  }, [pos, isCompare, month1, month2, year1, year2, filters]);

  useEffect(() => {
    async function getDataLineWithoutComparison(getTime) {
      try {
        const res = await fetch(
          filter[pos] === "Monthly"
            ? `${BASE_URL_DEV}/tcnf/tcnfgetcost?location=${encodeURIComponent(
                filters[0].value,
              )}&direction=all&starttime=${getTime.format(
                "YYYY",
              )}-01-01&endtime=${getTime.format(
                "YYYY",
              )}-12-31&type=cost&x_axis=monthly`
            : `${BASE_URL_DEV}/tcnf/tcnfgetcost?location=${encodeURIComponent(
                filters[0].value,
              )}&direction=all&starttime=${getTime.format(
                "YYYY",
              )}&endtime=${getTime.format("YYYY")}&type=cost&x_axis=yearly`,
        );

        const data = await res.json();
        function makeArrayUnique(arr) {
          const uniqueArray = [];
          const seen = new Set();

          for (const subArray of arr) {
            const subArrayString = JSON.stringify(subArray);

            if (!seen.has(subArrayString)) {
              uniqueArray.push(subArray);
              seen.add(subArrayString);
            }
          }

          return uniqueArray;
        }
        const dataDistinct = makeArrayUnique(data.dataset.source);
        let day = 0;
        const xAxis = dataDistinct.slice(1).map((a) => {
          day = day + 1;
          return filter[pos] === "Monthly"
            ? moment(a[0]).format("MMM")
            : moment(a[0]).format("MMM");
        });
        const inbound = dataDistinct.slice(1).map((a) => a[2]);
        const outbound = dataDistinct.slice(1).map((a) => a[3]);
        const total = dataDistinct.slice(1).map((a) => a[4]);

        addValueWithoutComparison({
          xAxis,
          inbound,
          outbound,
          total,
        });
      } catch (error) {
        console.log(error);
      }
    }
    async function getDataLineWithComparison(getTime, getTime2) {
      try {
        //data 1
        const res = await fetch(
          filter[pos] === "Monthly"
            ? `${BASE_URL_DEV}/tcnf/tcnfgetcost?location=${encodeURIComponent(
                filters[0].value,
              )}&direction=all&starttime=${getTime.format(
                "YYYY",
              )}-01-01&endtime=${getTime.format(
                "YYYY",
              )}-12-31&type=cost&x_axis=monthly`
            : `${BASE_URL_DEV}/tcnf/tcnfgetcost?location=${encodeURIComponent(
                filters[0].value,
              )}&direction=all&starttime=${getTime.format(
                "YYYY",
              )}&endtime=${getTime.format("YYYY")}&type=cost&x_axis=yearly`,
        );

        const data = await res.json();
        function makeArrayUnique(arr) {
          const uniqueArray = [];
          const seen = new Set();

          for (const subArray of arr) {
            const subArrayString = JSON.stringify(subArray);

            if (!seen.has(subArrayString)) {
              uniqueArray.push(subArray);
              seen.add(subArrayString);
            }
          }

          return uniqueArray;
        }
        const dataDistinct = makeArrayUnique(data.dataset.source);
        const xAxis = dataDistinct.slice(1).map((a) => a[1]);
        // const xAxis = dataDistinct.slice(1).map((a) => {
        //   return filter[pos] === "Monthly"
        //     ? moment(a[0]).format("MMM")
        //     : moment(a[0]).format("MMM")
        // })
        const inbound = dataDistinct.slice(1).map((a) => a[2]);
        const outbound = dataDistinct.slice(1).map((a) => a[3]);
        const total = dataDistinct.slice(1).map((a) => a[4]);

        // addValueWithoutComparison({})

        //data2
        const res2 = await fetch(
          filter[pos] === "Monthly"
            ? `${BASE_URL_DEV}/tcnf/tcnfgetcost?location=${encodeURIComponent(
                filters[0].value,
              )}&direction=all&starttime=${getTime2.format(
                "YYYY",
              )}-01-01&endtime=${getTime.format(
                "YYYY",
              )}-12-31&type=cost&x_axis=monthly`
            : `${BASE_URL_DEV}/tcnf/tcnfgetcost?location=${encodeURIComponent(
                filters[0].value,
              )}&direction=all&starttime=${getTime2.format(
                "YYYY",
              )}&endtime=${getTime.format("YYYY")}&type=cost&x_axis=yearly`,
        );

        const data2 = await res2.json();

        const dataDistinct2 = makeArrayUnique(data2.dataset.source);
        const xAxis2 = dataDistinct2
          .slice(1)
          .map((a) =>
            filter[pos] === "Hourly"
              ? convertToAMPM(a[0].split(" ")[1].slice(0, 2))
              : moment(a[0]).format("ddd"),
          );
        const inbound2 = dataDistinct2.slice(1).map((a) => a[2]);
        const outbound2 = dataDistinct2.slice(1).map((a) => a[3]);
        const total2 = dataDistinct2.slice(1).map((a) => a[4]);

        addValue3WithComparison({
          xAxis,
          inbound,
          outbound,
          total,
          xAxis2,
          inbound2,
          outbound2,
          total2,
        });
      } catch (error) {
        console.log(error);
      }
    }

    if (filter[pos] === "Monthly") {
      if (month1 && filters) {
        if (month2) {
          getDataLineWithComparison(month1, month2);
        } else {
          getDataLineWithoutComparison(month1);
        }
      }
    }
    if (filter[pos] === "Yearly") {
      if (year1 && filters) {
        if (year2) {
          getDataLineWithComparison(year1, year2);
        } else {
          getDataLineWithoutComparison(year1);
        }
      }
    }
  }, [pos, isCompare, month1, month2, year1, year2, filters]);

  const addValueWithoutComparison = (costData) => {
    const newOption = {
      grid: { top: 10 },
      ...options("cost"),
      xAxis: {
        ...options("cost").xAxis,
        data: costData.xAxis,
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
          data: costData.inbound,
          type: "line",
          smooth: true,
          showSymbol: false,
          lineStyle: {
            normal: {
              color: "#625ADF",
            },
          },
        },
        {
          name: `Outbound`,
          data: costData.outbound,
          type: "line",
          smooth: true,
          showSymbol: false,
          lineStyle: {
            normal: {
              color: "#7ACAF4",
            },
          },
        },
        {
          name: `Combine`,

          data: costData.total,
          type: "line",
          smooth: true,
          showSymbol: false,
          lineStyle: {
            normal: {
              color: "#FDB022",
            },
          },
        },
      ],
    };
    setOption(tryData);
  };

  const addValue3WithComparison = (costData) => {
    const newOption = {
      grid: { top: 10 },
      ...options("cost"),
      xAxis: {
        ...options("cost").xAxis,
        data: costData.xAxis,
      },
    };

    const tryData = {
      ...newOption,
      legend: {
        data: [
          `Inbound`,
          `Outbound`,
          `Combine`,
          `Inbound_1`,
          `Outbound_1`,
          `Combine_1`,
        ],
        selected: {
          Inbound: true,
          Outbound: true,
          Combine: true,
          Inbound_1: true,
          Outbound_1: true,
          Combine_1: true,
        },
        show: false,
      },
      series: [
        {
          name: `Inbound`,
          data: costData.inbound,
          type: "line",
          smooth: true,
          showSymbol: false,
          lineStyle: {
            normal: {
              color: "#625ADF",
            },
          },
        },
        {
          name: `Outbound`,
          data: costData.outbound,
          type: "line",
          smooth: true,
          showSymbol: false,
          lineStyle: {
            normal: {
              color: "#7ACAF4",
            },
          },
        },
        {
          name: `Combine`,

          data: costData.total,
          type: "line",
          smooth: true,
          showSymbol: false,
          lineStyle: {
            normal: {
              color: "#FDB022",
            },
          },
        },
        {
          name: `Inbound_1`,

          // data: ComparedCongestionData.cost[1]["Inbound"],
          data: costData.inbound2,
          type: "line",
          smooth: true,
          showSymbol: false,
          lineStyle: {
            normal: {
              type: "dashed",
              color: "#625ADF",
            },
          },
        },
        {
          name: `Outbound_1`,

          // data: ComparedCongestionData.cost[1]["Outbound"],
          data: costData.outbound2,
          type: "line",
          smooth: true,
          showSymbol: false,
          lineStyle: {
            normal: {
              type: "dashed",
              color: "#7ACAF4",
            },
          },
        },
        {
          name: `Combine_1`,

          // data: ComparedCongestionData.cost[1]["Combine"],
          data: costData.total2,
          type: "line",
          smooth: true,
          showSymbol: false,
          lineStyle: {
            normal: {
              type: "dashed",
              color: "#FDB022",
            },
          },
        },
      ],
    };
    setOption(tryData);
  };

  return (
    <div className="mx-4">
      <div className="d-flex mt-4 n border rounded-pill ">
        <SwitchButton items={filter} pos={pos} setPos={setPos} />
      </div>

      <div className=" mt-4 ">
        {pos === 0 ? (
          <>
            <span className={`${styles.labelDate}`}>Select Year</span>
            <div
              style={{ position: "relative", height: "48px", marginTop: "8px" }}
            >
              <YearlyDatePicker
                value={month1}
                setValue={setMonth1}
                handleApply={handleYear}
              />
            </div>
          </>
        ) : (
          <>
            <span className={`${styles.labelDate}`}>Select Year</span>
            <div
              style={{ position: "relative", height: "48px", marginTop: "8px" }}
            >
              <YearlyDatePicker
                value={year1}
                setValue={setYear1}
                handleApply={handleYear}
              />
            </div>
          </>
        )}
        {isCompare === false ? (
          <span className="text-secondary " style={{ fontSize: 12 }}>
            Add Comparison?{" "}
            <a href="#">
              <span
                className={`${styles.compare}`}
                onClick={() => {
                  // addComparisonValue()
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
                  handleApply={handleYear2}
                />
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
                  value={year2}
                  setValue={setYear2}
                  handleApply={handleYear2}
                />
              </div>
            </>
          )}

          <a href="#">
            <span
              className={`${styles.compare}`}
              onClick={() => {
                setIsCompare(false);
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
                onClick={() => showHideValue("Inbound")}
              >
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
              <div
                className={`${styles.lebelImage}`}
                onClick={() => showHideValue("Outbound")}
              >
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
              <div
                className={`${styles.lebelImage}`}
                onClick={() => showHideValue("Combine")}
              >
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

          {isCompare ? (
            <div className={`${styles.basedLegend}`}>
              <div className={`${styles.labelLegend}`}>Compared: </div>
              <div className={`${styles.legendImage}`}>
                <div
                  className={`${styles.lebelImage}`}
                  onClick={() => showHideValue("Inbound_1")}
                >
                  <div className={`${styles.icon}`}>
                    <Image
                      alt="/icons/circlepurpledashed.svg"
                      src={"/icons/circlepurpledashed.svg"}
                      width={12}
                      height={12}
                    />
                  </div>
                  <div className={`${styles.text}`}>Inbound</div>
                </div>
              </div>
              <div className={`${styles.legendImage}`}>
                <div
                  className={`${styles.lebelImage}`}
                  onClick={() => showHideValue("Outbound_1")}
                >
                  <div className={`${styles.icon}`}>
                    <Image
                      alt="/icons/circlebluedashed.svg"
                      src={"/icons/circlebluedashed.svg"}
                      width={12}
                      height={12}
                    />
                  </div>
                  <div className={`${styles.text}`}>Outbound</div>
                </div>
              </div>
              <div className={`${styles.legendImage}`}>
                <div
                  className={`${styles.lebelImage}`}
                  onClick={() => showHideValue("Combine_1")}
                >
                  <div className={`${styles.icon}`}>
                    <Image
                      alt="/icons/circleyellowdashed.svg"
                      src={"/icons/circleyellowdashed.svg"}
                      width={12}
                      height={12}
                    />
                  </div>
                  <div className={`${styles.text}`}>Combine</div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
        <div className={`${styles.chart}`}>
          <ReactEcharts
            style={{
              margin: 0,
              padding: 0,
              width: "150%",
              height: "100%",
              scale: ".75",
              left: "-75%",
              transform: "translateX(50%)",
            }}
            option={option2}
            notMerge={true}
          />
        </div>
      </div>
    </div>
  );
  function handleDailyPicker() {
    // try {
    //   const con = filter[pos].split("ly")[0].toLowerCase()
    //   async function getDataLineWithoutComparison() {
    //     const data = await Promise.all([
    //       getEchartsDummy("vol", con),
    //       getEchartsDummy("cost", con),
    //       getEchartsDummy("cost", con),
    //       volumeData("vol", con),
    //     ])
    //     if (data) {
    //       const cobaData = data[3].dataset.source[0].map((a, i) => {
    //         return { [a]: data[3].dataset.source.map((a) => a[i]).slice(1) }
    //       })
    //       setCongestionData({
    //         volume: [
    //           data[0].dataset.source.map((a) => a[0]).slice(1),
    //           {
    //             Inbound: data[0].dataset.source.map((a) => a[1]).slice(1),
    //             Outbound: data[0].dataset.source.map((a) => a[2]).slice(1),
    //             Combine: data[0].dataset.source.map((a) => a[3]).slice(1),
    //           },
    //         ],
    //         cost: [
    //           data[1].dataset.source.map((a) => a[0]).slice(1),
    //           {
    //             Inbound: data[1].dataset.source.map((a) => a[1]).slice(1),
    //             Outbound: data[1].dataset.source.map((a) => a[2]).slice(1),
    //             Combine: data[1].dataset.source.map((a) => a[3]).slice(1),
    //           },
    //         ],
    //         cost: [
    //           data[2].dataset.source.map((a) => a[0]).slice(1),
    //           {
    //             Inbound: data[2].dataset.source.map((a) => a[1]).slice(1),
    //             Outbound: data[2].dataset.source.map((a) => a[2]).slice(1),
    //             Combine: data[2].dataset.source.map((a) => a[3]).slice(1),
    //           },
    //         ],
    //         volumeTest: [
    //           cobaData[0].Time,
    //           {
    //             ...cobaData[1],
    //             ...cobaData[2],
    //             ...cobaData[3],
    //             ...cobaData[4],
    //             ...cobaData[5],
    //             ...cobaData[6],
    //             ...cobaData[7],
    //             ...cobaData[8],
    //             ...cobaData[9],
    //           },
    //         ],
    //       })
    //     }
    //   }
    //   getDataLineWithoutComparison()
    // } catch (error) {
    //   console.log(error)
    // }
  }

  function handleYear() {
    console.log("tes");
  }
  function handleYear2() {
    console.log("tes");
  }

  function showHideValue(key) {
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
  }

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
};
