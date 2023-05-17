import React, { useState } from "react";
import Image from "next/image";
import NavItem from "../../../../../components/navitem/index";
import { Speed } from "./Speed";
import { Volume } from "./Volume";
import { Cost } from "./Cost";

export const Trend = () => {
  // Hook current position
  const [pos, setPos] = useState(0);
  // Static Variable
  const dataNav = ["Speed", "Volume", "Cost"];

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
      {
        pos === 0 ? <Speed/>
        : pos === 1 ? <Volume/>
        : <Cost/>
      }
    </div>
  );
};
