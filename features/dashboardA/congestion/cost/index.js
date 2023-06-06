import React, { useState } from "react";
import styles from "./cost.module.css";
import { SwitchButton } from "../../../../components/inputs/switchButton";
import { DateRangePicker } from "rsuite";
import ReactEcharts from "echarts-for-react";

export const Cost = () => {
  const [pos, setPos] = useState(0);
  const [datetime, setDatetime] = useState([]);
  const filter = ["Monthly", "Yearly"];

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
      {
        data: [130, 200, 210, 250, 300, 320, 290],
        type: "line",
        lineStyle: {
          color: "#5470C6",
          width: 4,
          type: "dashed",
        },
      },
    ],
  };

  return (
    <>
      <div
        className={`d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder`}
      >
        <SwitchButton items={filter} pos={pos} setPos={setPos} />
      </div>
      <div
        className={`d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder`}
      >
        <div className={`${styles.title}`}>Date range</div>
      </div>
      <div className={`d-flex justify-content-between px-4 pt-2 fw-bolder`}>
        <DateRangePicker
          value={datetime}
          onChange={(data) => setDatetime(data)}
          style={{ width: "100%" }}
          showOneCalendar
          format="dd-MM-yyyy"
          placeholder="select date"
        />
      </div>
      <div
        className={`d-flex justify-content-between px-4 mb-3 pt-2 fw-bolder`}
      >
        <span className="text-secondary " style={{ fontSize: 12 }}>
          <small>
            Add Comparison?{" "}
            <span style={{ color: "#625ADF", cursor: "pointer" }}>Compare</span>
          </small>
        </span>
      </div>
       {/* TODO: Styling Chart, (TO: Leja) */}
      <div className={`justify-content-between px-4 pt-2 fw-bolder`}>
        <ReactEcharts option={option} />
      </div>
    </>
  );
};
