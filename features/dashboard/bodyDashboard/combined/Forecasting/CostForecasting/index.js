import React, { useState } from "react";
import ButtonFilter from "../../../../../../components/input/buttonFilter";
import ReactEcharts from "echarts-for-react";

export const CostForecasting = () => {
    const [pos, setPos] = useState(0);
  const filter = ["Day", "Week"];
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
      <div className="row mt-2">
        <ReactEcharts option={option} />
      </div>
    </div>
  );
}