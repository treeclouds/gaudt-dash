import React, { useState } from "react";
import Image from "next/image";
import NavItem from "../../../../../components/navitem/index";
import { DateRange } from "../../../../../components/input/daterange";
import { DropDown } from "../../../../../components/input/dropDown";
import ReactEcharts from "echarts-for-react";

export const Trend = () => {
  // Hook current position
  const [pos, setPos] = useState(1);
  // Static Variable
  const dataNav = ["Speed", "Volume", "Cost"];
  const filter = ["Hourly", "Weekly", "Monthly"];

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
      },
    ],
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-10 fw-bold">Conegestion Trend</div>
        <div className="col">
          <Image
            alt="/icons/options.svg"
            src={"/icons/options.svg"}
            width={20}
            height={20}
          />
        </div>
      </div>
      <div className="row fw-bold">
        {dataNav.map((item, index) => (
          <div className="col" key={index} onClick={() => setPos(index)}>
            {index === pos ? (
              <div className="col">
                <NavItem item={item} active={true} />
              </div>
            ) : (
              <div className="col">
                <NavItem item={item} active={false} />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="row mt-4 no-gutters">
        <div className="col-7">
          <DateRange size="md" format="dd-MM-yyyy" />
        </div>
        <div className="col-5">
          <DropDown />
        </div>
      </div>
      <div className="row mt-2">
        <ReactEcharts option={option} />
      </div>
    </div>
  );
};
