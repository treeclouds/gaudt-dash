import React, { useEffect, useRef, useState } from "react"
import ReactEcharts from "echarts-for-react"
import { DateRangePicker } from "rsuite"
import { data2, getData, options } from "./options"
import Image from "next/image"
import { MultipleSelect } from "../../../../components/inputs/multipleSelect"
import { MyIcon } from "../../../../components/icon"
export const Volume = () => {
  const [pos, setPos] = useState(0)
  const [count, setCount] = useState(0)
  const [comparison, setComparison] = useState([])
  const filter = ["Hourly", "Weekly", "Monthly"]
  const [datetime, setDatetime] = useState([])
  const [filterTransport, setFilterTransport] = useState([])
  const [option, setOption] = useState(options)
  const newData = useRef()
  console.log("test")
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
        {filter.map((item, index) => (
          <div className="col px-0 " key={index} onClick={() => setPos(index)}>
            {index === pos ? (
              <div
                className="text-center py-2 rounded-circle border rounded-pill m-2"
                style={{ backgroundColor: "#625ADF", color: "white" }}
              >
                {item}
              </div>
            ) : (
              <div className="text-center py-2  m-2">{item}</div>
            )}
          </div>
        ))}
      </div>
      <div className=" mt-4 ">
        <span className="text-dark fw-bolder ">Date Range</span>
        <DateRangePicker
          className="mt-2 mb-1"
          value={datetime}
          onChange={(data) => setDatetime(data)}
          style={{ width: "100%" }}
          showOneCalendar
          format="dd-MM-yyyy"
          placeholder="select date"
          caretAs={MyIcon}
        />
        <span className="text-secondary " style={{ fontSize: 12 }}>
          Add Comparison?{" "}
          <a href="#">
            <span
              className="fw-bolder "
              style={{ color: "#625ADF" }}
              onClick={() => {
                addComparisonValue()
                setComparison((prevComparison) => [
                  ...prevComparison,
                  `Compare_${
                    comparison[comparison.length - 1] != undefined
                      ? parseInt(
                          comparison[comparison.length - 1].split("_")[1]
                        ) + 1
                      : 1
                  }`,
                ])
                setCount(count + 1)
              }}
            >
              Compare
            </span>
          </a>
        </span>
      </div>
      {option.legend.data.map((item) =>
        `${item}` == `Inbound_${item.split("_")[1]}` ? (
          <div className="mt-4" key={item}>
            <span className="text-dark fw-bolder">
              Compared {item.split("_")[1]} Date Range
            </span>
            <DateRangePicker
              value={datetime}
              className="mt-2 mb-1"
              onChange={(data) => setDatetime(data)}
              style={{ width: "100%" }}
              showOneCalendar
              format="dd-MM-yyyy"
              placeholder="select date"
              caretAs={MyIcon}
            />
            <a href="#">
              <span
                className="fw-bolder "
                style={{ color: "#625ADF", fontSize: 12 }}
                onClick={() => {
                  removeComparisonValue(item)
                }}
              >
                Remove Comparison
              </span>
            </a>
          </div>
        ) : (
          ""
        )
      )}

      <div className=" mt-4 text-dark fw-bolder">Traffic</div>
      <div className="dropdown mt-2">
        <button
          className="d-flex justify-content-between align-items-center  border btn btn-light dropdown-toggle "
          style={{ width: "100%" }}
          type="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          Inbound
        </button>
        <ul className="dropdown-menu" style={{ width: "100%" }}>
          <li>
            <a className="dropdown-item" href="#">
              Outbound
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Combine
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Something else here
            </a>
          </li>
        </ul>
      </div>
      <div className=" mt-4 text-dark fw-bolder">Transportation</div>
      <div className="mt-2">
        <MultipleSelect
          options={[
            { label: "Car", value: "car" },
            { label: "Bus", value: "bus" },
            { label: "Jet", value: "jet" },
          ]}
          filter={filterTransport}
          setFilter={setFilterTransport}
        />
      </div>
      <div className="mt-4">
        <div>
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
