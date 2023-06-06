import React, { useState } from "react";
import styles from "./volume.module.css";
import { SwitchButton } from "../../../../components/inputs/switchButton";
import { DateRangePicker } from "rsuite";
import { DropDown } from "../../../../components/inputs/dropdown";
import { MultipleSelect } from "../../../../components/inputs/multipleSelect";
import ReactEcharts from "echarts-for-react";

export const Volume = () => {
  const [pos, setPos] = useState(0);
  const filter = ["Hourly", "Weekly", "Monthly"];
  const [datetime, setDatetime] = useState([]);
  const [speedFilter, setSpeedFilter] = useState("Inbound");
  const [filterTransport, setFilterTransport] = useState([]);
  const option = {
    radius: [20, 10],
    xAxis: {
      type: "category",
    },
    yAxis: {
      type: "value",
    },
    legend: {
      data: ["Line 1", "Line 2", "Line 3", "Line 4", "Line 5", "Line 6"],
    },
    series: [
      {
        name: "Direct",
        type: "bar",
        barWidth: "60%",
        data: [10, 52, 200, 334, 390, 330, 220],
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

      <div className={`d-flex justify-content-between px-4 pt-2 fw-bolder`}>
        <div className={`${styles.title}`}>Traffic</div>
      </div>
      <div className={`d-flex justify-content-between px-4 pt-2 mb-3`}>
        <DropDown
          name={speedFilter}
          items={["Inbound", "Outbound", "Combine"]}
          setValue={setSpeedFilter}
        />
      </div>
      <div className={`d-flex justify-content-between px-4 pt-2 fw-bolder`}>
        <div className={`${styles.title}`}>Transportation</div>
      </div>
      <div className={`d-flex justify-content-between px-4 pt-2 fw-bolder`}>
        {/* TODO: Change Style */}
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
       {/* TODO: Styling Chart, (TO: Leja) */}
      <div className={`justify-content-between px-4 pt-2 fw-bolder`}>
        <ReactEcharts option={option} />
      </div>
    </>
  );
};
