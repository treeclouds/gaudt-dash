import React, { useState } from "react"
import NavItem from "../../../../../components/navitem/index"
import { Speed } from "./Speed"
import { Volume } from "./Volume"
import { Cost } from "./Cost"

export const CongestionTrend = () => {
  // Hook current position
  const [pos, setPos] = useState(0)
  // Static Variable
  const dataNav = ["Speed", "Volume", "Cost"]

  const option = {
    radius: [20, 10],
    xAxis: {
      type: "category",
      data: ["2 AM", "6 AM", "10 AM", "2 PM", "6 PM", "12 AM"],
    },
    yAxis: {
      type: "value",
    },
    legend: {
      data: ["Line 1", "Line 2", "Line 3", "Line 4", "Line 5"],
    },
    series: [
      {
        data: [30, 200, 250, 290, 390, 400, 380],
        type: "line",
      },
    ],
  }

  return (
    <>
      
      <div className="row fw-bold ">
        {dataNav.map((item, index) => (
          <div
            className={`col px-0 border  ${
              pos == index ? "border-bottom-0 " : "text-bg-light"
            }`}
            key={index}
            onClick={() => setPos(index)}
          >
            {index === pos ? (
              <div
                className="col text-center py-3"
                style={{ color: "#625ADF" }}
              >
                {item}
              </div>
            ) : (
              <div className="col text-center py-3 text-secondary">{item}</div>
            )}
          </div>
        ))}
      </div>
      <div className="mx-3">
        {pos === 0 ? <Speed /> : pos === 1 ? <Volume /> : <Cost />}
      </div>
    </>
  )
}
