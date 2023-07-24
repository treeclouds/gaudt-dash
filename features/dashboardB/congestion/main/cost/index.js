import React, { useEffect, useRef, useState } from "react";
import ReactEcharts from "echarts-for-react";
import { data2, getData, options } from "../../../../../dummy/optionsB";
import Image from "next/image";
import SwitchButton from "../../../../../components/inputs/switchButton";
import { DateRangePicker } from "../../../../../components/inputs/dateRange";
import styles from "./cost.module.css";
import DailyDatePicker from "../../../../../components/daterange/daily";
import WeeklyDatePicker from "../../../../../components/daterange/weekly";
import YearlyDatePicker from "../../../../../components/daterange/yearly";

export const Cost = () => {
  const [pos, setPos] = useState(0);
  const [count, setCount] = useState(0);
  const [comparison, setComparison] = useState([]);
  const filterTime = ["Monthly", "Yearly"];
  // const [startDate, setStartDate] = useState();
  // const [endDate, setEndDate] = useState();
  // const [datetime, setDatetime] = useState([]);
  const [option, setOption] = useState(options);
  const [day, setDay] = useState();
  const [selectYear, setSelectedYear] = useState();
  const [selectedWeekly, setSelectedWeekly] = useState();
  const [dateRange, setDateRange] = useState("");
  // const newData = useRef();
  function handleYear() {
    console.log("YEAR", selectYear);
  }

  function handleDailyPicker() {
    console.log("Tes");
    console.log(day.calendar);
  }
  
  const showHideValue = (key) => {
    console.log(key);
    console.log(option.series);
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

  useEffect(() => {
    setOption((prevOption) => ({
      ...prevOption,
      xAxis: {
        ...prevOption.xAxis,
        data: data2().xAxis,
      },
    }));

    const newData = option.series.map((serie) => ({
      ...serie,
      data: data2().yAxis[serie.name],
    }));
    setOption((prevData) => ({
      ...prevData,
      series: newData,
    }));
  }, []);

  const addComparisonValue = () => {
    const data = ["Inbound", "Outbound", "Combine"];
    data.map((item) => {
      setOption((prevOption) => ({
        ...prevOption,
        legend: {
          ...prevOption.legend,
          data: [
            ...prevOption.legend.data,
            `${item}_${
              option.legend.data[option.legend.data.length - 1].split("_")[1]
                ? `${
                    parseInt(
                      option.legend.data[option.legend.data.length - 1].split(
                        "_"
                      )[1]
                    ) + 1
                  }`
                : `1`
            }`,
          ],
          selected: prevOption.legend.selected[item]
            ? {
                ...prevOption.legend.selected,
                [`${item}_${
                  option.legend.data[option.legend.data.length - 1].split(
                    "_"
                  )[1]
                    ? `${
                        parseInt(
                          option.legend.data[
                            option.legend.data.length - 1
                          ].split("_")[1]
                        ) + 1
                      }`
                    : `1`
                }`]: true,
              }
            : {
                ...prevOption.legend.selected,
              },
        },
        series: [
          ...prevOption.series,
          {
            name: `${item}_${
              option.legend.data[option.legend.data.length - 1].split("_")[1]
                ? `${
                    parseInt(
                      option.legend.data[option.legend.data.length - 1].split(
                        "_"
                      )[1]
                    ) + 1
                  }`
                : `1`
            }`,
            areaStyle: {
              opacity: 0.1,
              color:
                item == "Inbound"
                  ? "#625ADF"
                  : item == "Outbound"
                  ? "#7ACAF4"
                  : "#FDB022",
            },
            data: data2().yAxis[item],
            type: "line",
            smooth: true,
            showSymbol: false,
            lineStyle: {
              normal: {
                type: "dashed",
                color:
                  item == "Inbound"
                    ? "#625ADF"
                    : item == "Outbound"
                    ? "#7ACAF4"
                    : "#FDB022",
              },
            },
          },
        ],
      }));
    });
    console.log(option.legend.selected);
  };

  const removeComparisonValue = (item) => {
    const data = [
      `Inbound_${item.split("_")[1]}`,
      `Outbound_${item.split("_")[1]}`,
      `Combine_${item.split("_")[1]}`,
    ];
    data.map((getItem) => {
      setOption((prevData) => ({
        ...prevData,
        legend: {
          ...prevData.legend,
          data: [...prevData.legend.data.filter((get) => get !== getItem)],
          selected: {
            ...prevData.legend.selected,
            [getItem]: false,
          },
        },
        series: [...prevData.series.filter((get) => get.name !== getItem)],
      }));
    });
  };

  const groupByUnderscore = (arr) => {
    const result = {};

    arr.forEach((item) => {
      const parts = item.split("_");
      const index = parts[1] || 0;

      if (!result[`group${index}`]) {
        result[`group${index}`] = [];
      }

      result[`group${index}`].push(item);
    });
    return result;
  };

  return (
    <div className={``}>
      <div className={`${styles.containerHeader}`}>
        <div className={`${styles.leftContent}`}>
          <div className={`${styles.switchButton}`}>
            <SwitchButton items={filterTime} pos={pos} setPos={setPos} />
          </div>
          {pos === 0 ? (
            <div className={`${styles.dateRange}`}>
              <div style={{ position: "relative", height: "100%" }}>
                <DailyDatePicker
                  value={day}
                  setValue={setDay}
                  handleApply={handleDailyPicker}
                />
              </div>
            </div>
          ) : pos === 1 ? (
            <div className={`${styles.dateRange}`}>
              <WeeklyDatePicker value={selectedWeekly} setValue={setSelectedWeekly}/>
            </div>
          ) : (
            <div className={`${styles.dateRange}`}>
              <div style={{ position: "relative", height: "100%" }}>
                <YearlyDatePicker
                  value={selectYear}
                  setValue={setSelectedYear}
                  handleApply={handleYear}
                />
              </div>
            </div>
          )}
          {/* <div className={`${styles.dateRange}`}>
            <DateRangePicker
              startDate={startDate}
              setStartDate={setStartDate}
              endDate={endDate}
              setEndDate={setEndDate}
            />
          </div> */}
          <div className={`${styles.compare}`}>
            <div className="dropdown">
              <button
                style={{
                  minWidth: "180px",
                  height: "48px",
                  borderColor: "#DBDBDB",
                }}
                className={`btn  d-flex justify-content-between align-items-center`}
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <div>
                  Compare <span className="me-3">{dateRange}</span>
                </div>
                <div>
                  <Image
                    onClick={() => {
                      console.log("test");
                      option.legend.data.map((item) => {
                        if (item === "Inbound_1") {
                          removeComparisonValue(item);
                          setDateRange("");
                        }
                      });
                    }}
                    src={`/icons/${
                      dateRange ? "dropdownExit.svg" : "dropdownIcon.svg"
                    }`}
                    width={dateRange ? 13.33 : 8}
                    height={dateRange ? 13.33 : 8}
                    alt={`/icons/${
                      dateRange ? "dropdownExit.svg" : "dropdownIcon.svg"
                    }`}
                  />
                </div>
              </button>
              <ul className="dropdown-menu">
                <li>
                  <a
                    className="dropdown-item"
                    href="#"
                    onClick={() => {
                      addComparisonValue();
                      setDateRange("to 24 Feb - 30 Dec");
                      setComparison((prevComparison) => [
                        ...prevComparison,
                        `Compare_${
                          comparison[comparison.length - 1] != undefined
                            ? parseInt(
                                comparison[comparison.length - 1].split("_")[1]
                              ) + 1
                            : 1
                        }`,
                      ]);
                      setCount(count + 1);
                    }}
                  >
                    Previous Week
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Previous Month
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Previous Year
                  </a>
                </li>
              </ul>
            </div>

            <a href="#">
              <span className="fw-bolder " style={{ color: "#625ADF" }}></span>
            </a>
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-center mt-4">
        {/* {getData().toString()} */}
        {Object.keys(groupByUnderscore(option.legend.data)).map((key) => (
          <div className="d-flex justify-content-center" key={key}>
            <div className="d-flex">
              {option.legend.data.length > 3 ? (
                <span
                  className="me-3 fw-bolder text-center"
                  onClick={() =>
                    groupByUnderscore(option.legend.data)[key].map((item) => {
                      console.log(item);
                      showHideValue(item);
                    })
                  }
                >
                  {key === "group1" ? (
                    <span className="me-3 text-muted opacity-25">|</span>
                  ) : (
                    ""
                  )}

                  {key == "group0" ? "Selected:" : "Compared"}
                </span>
              ) : (
                ""
              )}
              <div className="d-flex align-items-center" key={key}>
                {groupByUnderscore(option.legend.data)[key].map((item) => (
                  <div
                    onClick={() => showHideValue(item)}
                    className="d-flex align-items-center"
                    key={item}
                  >
                    <Image
                      src={`/icons/${
                        key == "group0"
                          ? item == "Inbound"
                            ? "circlepurple.svg"
                            : item == "Outbound"
                            ? "circleblue.svg"
                            : "circleyellow.svg"
                          : item.split("_")[0] == "Inbound"
                          ? "circlepurpledashed.svg"
                          : item.split("_")[0] == "Outbound"
                          ? "circlebluedashed.svg"
                          : "circleyellowdashed.svg"
                      }`}
                      width={15}
                      height={15}
                      alt={`/icons/${
                        key == "group0"
                          ? item == "Inbound"
                            ? "circlepurple.svg"
                            : item == "Outbound"
                            ? "circleblue.svg"
                            : "circleyellow.svg"
                          : item.split("_")[0] == "Inbound"
                          ? "circlepurpledashed.svg"
                          : item.split("_")[0] == "Outbound"
                          ? "circlebluedashed.svg"
                          : "circleyellowdashed.svg"
                      }`}
                      className="me-2"
                    />

                    <div className="me-3" key={item}>
                      {item.split("_")[0]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ margin: 0, padding: 0 }}>
        <ReactEcharts
          style={{ margin: 0, padding: 0, width: "100%" }}
          option={option}
        />
      </div>
    </div>
  );
};
