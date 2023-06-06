import React, { useEffect, useState } from "react";
import ReactEcharts from "echarts-for-react";
import Image from "next/image";
import styles from "./speed.module.css";
import { SwitchButton } from "../../../../components/inputs/switchButton";
import { data2, getData, options } from "./options";
import { DateRangePicker } from "rsuite";
import { DropDown } from "../../../../components/inputs/dropdown";

const filter = ["Hourly", "Weekly", "Monthly"];

export const Speed = () => {
  const [pos, setPos] = useState(0);
  const [datetime, setDatetime] = useState([]);
  const [comparison, setComparison] = useState([]);
  const [option, setOption] = useState(options);
  const [speedFilter, setSpeedFilter] = useState("Average");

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
    console.log(option.legend.data);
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
          selected: {
            ...prevOption.legend.selected,
            [`${item}_${
              option.legend.data[option.legend.data.length - 1].split("_")[1]
                ? `${
                    parseInt(
                      option.legend.data[option.legend.data.length - 1].split(
                        "_"
                      )[1]
                    ) + 1
                  }`
                : `1`
            }`]: true,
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
              opacity: 0.3,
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
  };

  const groupByUnderscore = (arr) => {
    const result = {};

    arr.forEach((item) => {
      const parts = item.split("_");
      // const key = parts[0]
      const index = parts[1] || 0;

      if (!result[`group${index}`]) {
        result[`group${index}`] = [];
      }

      result[`group${index}`].push(item);
    });
    return result;
  };
  return (
    <>
      <div
        className={`d-flex justify-content-between px-4 mb-1  pt-2 fw-bolder`}
      >
        <SwitchButton items={filter} pos={pos} setPos={setPos} />
      </div>
      <div
        className={`d-flex justify-content-between px-4 mb-1  pt-2 fw-bolder`}
      >
        <div className={`${styles.title}`}>Date range</div>
      </div>
      <div className={`d-flex justify-content-between px-4  pt-2 fw-bolder`}>
        <DateRangePicker
          value={datetime}
          onChange={(data) => setDatetime(data)}
          style={{ width: "100%" }}
          showOneCalendar
          format="dd-MM-yyyy"
          placeholder="select date"
        />
      </div>
      {/* TODO: Change the logic for Add Comparison */}
      <div
        className={`d-flex justify-content-between px-4 mb-1  pt-2 fw-bolder`}
      >
        <span className="text-secondary " style={{ fontSize: 12 }}>
          Add Comparison?{" "}
          <a href="#">
            <span
              className="fw-bolder "
              style={{ color: "#625ADF", textDecoration: "underline" }}
              onClick={() => {
                addComparisonValue();
                setComparison((prevComparison) => [
                  ...prevComparison,
                  `Compare ${comparison.length + 1}`,
                ]);
              }}
            >
              Compare
            </span>
          </a>
        </span>
      </div>
      {/* Compare Date Range */}
      {comparison !== [] ? (
        comparison.map((data, index) => (
          <div
            key={index}
            className={`d-flex justify-content-between px-4 mb-4  pt-2 fw-bolder`}
          >
            <div>
              <span className="text-dark fw-bolder">{data} Date Range</span>
              <DateRangePicker
                value={datetime}
                className="mt-2 mb-1"
                onChange={(data) => setDatetime(data)}
                style={{ width: "100%" }}
                showOneCalendar
                format="dd-MM-yyyy"
                placeholder="select date"
              />
              <span
                className="fw-bolder "
                style={{
                  color: "#625ADF",
                  fontSize: "12px",
                  lineHeight: "16px",
                }}
                onClick={() => {
                  let getOption = option;
                  getOption.legend.data.map((item) => {});
                  const updatedComparison = comparison.filter(
                    (_, i) => i !== index
                  );
                  setComparison(updatedComparison);
                }}
              >
                Remove Comparison
              </span>
            </div>
          </div>
        ))
      ) : (
        <></>
      )}
      <div
        className={`d-flex justify-content-between px-4 mb-1  pt-2 fw-bolder`}
      >
        <div className={`${styles.title}`}>Central Tendency</div>
      </div>
      <div className={`d-flex justify-content-between px-4 mb-1  pt-2`}>
        <DropDown
          name={speedFilter}
          items={["Average", "Mean", "Sum"]}
          setValue={setSpeedFilter}
        />
      </div>
      {/* Graph */}
      <div>
        <div className={`px-4  pt-2`}>
          {Object.keys(groupByUnderscore(option.legend.data)).map((key) => (
            <div className="d-flex align-items-center" key={key}>
              <div
                className="fw-bolder"
                style={{ width: "80px", fontSize: "10px" }}
                onClick={() =>
                  groupByUnderscore(option.legend.data)[key].map((item) => {
                    console.log(item);
                    showHideValue(item);
                  })
                }
              >
                {`Compared ${key.split("group")[1]}: `}
              </div>
              {groupByUnderscore(option.legend.data)[key].map((item) => (
                <div
                  style={{ fontSize: "10px" }}
                  onClick={() => showHideValue(item)}
                  className="d-flex align-items-center"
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
                    width={5}
                    height={5}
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
          ))}
        </div>
         {/* TODO: Styling Chart, (TO: Leja) */}
        <div className={`px-4`}>
          <ReactEcharts option={option} />
        </div>
      </div>
    </>
  );
};
