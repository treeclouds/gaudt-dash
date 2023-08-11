import ReactEcharts from "echarts-for-react";
import { useEffect, useState } from "react";

const ChartComponent = ({ data }) => {
  const [option, setOption] = useState({});

  useEffect(() => {
    console.log("CAL", 72234/1000)
    const temp = {
      xAxis: {
        type: "category",
        data: ["Driving", "Ride Hailing", "Transit"],
      },
      yAxis: {
        type: "value",
        axisLabel: {
          formatter: "{value}K",
        },
      },
      series: [
        {
          data: [
            {
              value: data ? data["T driving"]/1000 : 0 ,
              itemStyle: { color: "#625ADF", barBorderRadius: [10, 10, 0, 0] },
            },
            {
              value: data ? data["T ridehail"]/1000 : 0,
              itemStyle: { color: "#7ACAF4", barBorderRadius: [10, 10, 0, 0] },
            },
            {
              value: data ? data["T transit"]/1000 : 0,
              itemStyle: { color: "#FDB022", barBorderRadius: [10, 10, 0, 0] },
            },
          ],
          type: "bar",
        },
      ],
    };
    setOption(temp);
  }, [data]);

  return (
    <ReactEcharts
      style={{ margin: 0, padding: 0, width: "100%" }}
      option={option}
    />
  );
};

export default ChartComponent;
