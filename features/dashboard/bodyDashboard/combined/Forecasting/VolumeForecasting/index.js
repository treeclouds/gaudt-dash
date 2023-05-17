import React, { useState } from "react";
import ButtonFilter from "../../../../../../components/input/buttonFilter";
import { DateRange } from "../../../../../../components/input/daterange";
import { DropDown } from "../../../../../../components/input/dropDown";
import ReactEcharts from "echarts-for-react";

export const VolumeForecasting = () => {
  const [pos, setPos] = useState(0);
  const filter = ["Hourly", "Weekly", "Monthly"];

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
    <div>
      <div className="row mt-3">Filters and Date Range</div>
      <div className="row mt-4 no-gutters">
        {filter.map((item, index) => (
          <div className="col px-0" key={index} onClick={() => setPos(index)}>
            {index === pos ? (
              <ButtonFilter name={item} active={true} />
            ) : (
              <ButtonFilter name={item} active={false} />
            )}
          </div>
        ))}
      </div>
      <div className="row mt-4 no-gutters">
        <DateRange size="lg" format="dd-MM-yyyy" />
      </div>
      <div className="row mt-4">
        <div className="col-6 me-auto">
          <DropDown name="Inbound" />
        </div>
        <div className="col-5 ms-auto">
          <DropDown name="Mode, all" />
        </div>
      </div>
      <div className="row mt-2">
        <ReactEcharts option={option} />
      </div>
    </div>
  );
};
