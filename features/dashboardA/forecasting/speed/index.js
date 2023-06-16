import React, { useEffect, useRef, useState } from "react"
import ReactEcharts from "echarts-for-react"
import { data2, getData, options } from "./options"
import Image from "next/image"

import { SwitchButton } from "../../../../components/inputs/switchButton";
export const Speed = () => {
  const [pos, setPos] = useState(0);
  const filter = ["Daily", "Weekly"];
  const [option, setOption] = useState(options);

  const showHideValue = (key) => {
    console.log(key)
    console.log(option.series)
    setOption((prevData) => ({
      ...prevData,
      legend: {
        ...prevData.legend,
        selected: {
          ...prevData.legend.selected,
          [key]: !option.legend.selected[key],
        },
      },
    }))
  }

  useEffect(() => {
    setOption((prevOption) => ({
      ...prevOption,
      xAxis: {
        ...prevOption.xAxis,
        data: data2().xAxis,
      },
    }))

    const newData = option.series.map((serie) => ({
      ...serie,
      data: data2().yAxis[serie.name],
    }))
    setOption((prevData) => ({
      ...prevData,
      series: newData,
    }))
  }, [])

  const addComparisonValue = () => {
    const data = ["Inbound", "Outbound", "Combine"]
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
      }))
    })
    console.log(option.legend.selected)
  }

  const removeComparisonValue = (item) => {
    const data = [
      `Inbound_${item.split("_")[1]}`,
      `Outbound_${item.split("_")[1]}`,
      `Combine_${item.split("_")[1]}`,
    ]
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
      }))
    })
  }

  const groupByUnderscore = (arr) => {
    const result = {}

    arr.forEach((item) => {
      const parts = item.split("_")
      const index = parts[1] || 0

      if (!result[`group${index}`]) {
        result[`group${index}`] = []
      }

      result[`group${index}`].push(item)
    })
    return result
  }
  return (
    <div className="mx-4">
      <div className="d-flex mt-4 n border rounded-pill ">
        <SwitchButton items={filter} pos={pos} setPos={setPos} />
      </div>
      <div className=" mt-4 text-dark fw-bolder">Central Tendency</div>
      <div className="dropdown mt-2">
        <button
          className="d-flex justify-content-between align-items-center  border btn btn-light dropdown-toggle "
          style={{ width: "100%" }}
          type="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          Average
        </button>
        <ul className="dropdown-menu" style={{ width: "100%" }}>
          <li>
            <a className="dropdown-item" href="#">
              Action
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Another action
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Something else here
            </a>
          </li>
        </ul>
      </div>
      <div className="mt-4">
        <div>
          {/* {getData().toString()} */}
          {Object.keys(groupByUnderscore(option.legend.data)).map((key) => (
            <div className="d-flex align-items-center" key={key}>
              <div
                className="me-3 fw-bolder"
                style={{ width: "80px" }}
                onClick={() =>
                  groupByUnderscore(option.legend.data)[key].map((item) => {
                    console.log(item)
                    showHideValue(item)
                  })
                }
              >
                {key == "group0"
                  ? "Selected: "
                  : `Compared ${key.split("group")[1]}: `}
              </div>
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
          ))}
        </div>
        <ReactEcharts option={option} />
      </div>
    </div>
  )
}
