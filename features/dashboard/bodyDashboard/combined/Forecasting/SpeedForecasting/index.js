import React, { useState } from "react";
import ButtonFilter from "../../../../../../components/input/buttonFilter";
import { DateRange } from "../../../../../../components/input/daterange";
import { DropDown } from "../../../../../../components/input/dropDown";
import ReactEcharts from "echarts-for-react";

export const ForecastingSpeed = () => {
  const [pos, setPos] = useState(0);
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
        <div className="col-7">
          <DateRange size="md" format="dd-MM-yyyy" />
        </div>
        <div className="col-5">
          <DropDown name="Average" />
        </div>
      </div>
      <div className="row mt-2">
        <ReactEcharts option={option} />
      </div>
    </div>
  );
};
