import React, { useEffect, useState } from "react"
import ReactEcharts from "echarts-for-react"
import { DateRangePicker } from "rsuite"
import { data1, options } from "./options"

export const Speed = () => {
  const [pos, setPos] = useState(0)
  const [comparison, setComparison] = useState([])
  const filter = ["Hourly", "Weekly", "Monthly"]
  const [datetime, setDatetime] = useState([])
  const [option, setOption] = useState(options)
  function modifyChart() {
    setOption((prevOption) => {
      const updatedData = [...prevOption.legend.data, "Line 3", "Line 4"]
      const updatedSelected = { ...prevOption.legend.selected }
      for (const line in updatedSelected) {
        updatedSelected[line] = true
      }

      const randomData = Array.from({ length: 7 }, () =>
        Math.floor(Math.random() * 500)
      )
      const randomData2 = Array.from({ length: 7 }, () =>
        Math.floor(Math.random() * 500)
      )
      const newSeries = [
        ...prevOption.series,
        {
          data: randomData,
          name: "Line 3",
          type: "line",
        },
        {
          data: randomData2,
          name: "Line 4",
          type: "line",
        },
      ]

      return {
        ...prevOption,
        legend: {
          ...prevOption.legend,
          data: updatedData,
          selected: updatedSelected,
        },
        series: newSeries,
      }
    })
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
    }))
  }
  useEffect(() => {
    setOption((prevOption) => ({
      ...prevOption,
      xAxis: {
        ...prevOption.xAxis,
        data: data1.xAxis,
      },
    }))

    const newData = option.series.map((serie) => ({
      ...serie,
      data: data1.yAxis[serie.name],
    }))
    setOption((prevData) => ({
      ...prevData,
      series: newData,
    }))
  }, [])

  return (
    <>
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
        <span className="text-dark fw-bolder">Date Range</span>
        <DateRangePicker
          value={datetime}
          onChange={(data) => setDatetime(data)}
          style={{ width: "100%" }}
          showOneCalendar
          format="dd-MM-yyyy"
          placeholder="select date"
        />
        <span className="text-secondary" style={{ fontSize: 12 }}>
          Add Comparison?
          <a href="#">
            <span
              className="fw-bolder"
              style={{ color: "#625ADF" }}
              // onClick={() => setComparison(comparison + 1)}
              onClick={() =>
                // setComparison((prevComparison) => [
                //   ...prevComparison,
                //   `Compare ${comparison.length + 1}`,
                // ])
                showHideValue("Combine")
              }
            >
              Compare
            </span>
          </a>
        </span>
      </div>

      {comparison !== [] ? (
        comparison.map((data, index) => (
          <div className=" mt-4 " key={index}>
            <span className="text-dark fw-bolder">{data} Date Range</span>
            <DateRangePicker
              value={datetime}
              onChange={(data) => setDatetime(data)}
              style={{ width: "100%" }}
              showOneCalendar
              format="dd-MM-yyyy"
              placeholder="select date"
            />
            <span
              onClick={() => {
                const updatedComparison = comparison.filter(
                  (_, i) => i !== index
                )
                setComparison(updatedComparison)
              }}
            >
              delete
            </span>
          </div>
        ))
      ) : (
        <></>
      )}

      <div className=" mt-4 text-dark fw-bolder">Central Tendency</div>
      <div className="dropdown">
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
        {comparison}
        <ReactEcharts option={option} />
      </div>
    </>
  )
}
