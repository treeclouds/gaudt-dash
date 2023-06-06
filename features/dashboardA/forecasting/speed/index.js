import React, { useEffect, useState } from "react";
import ReactEcharts from "echarts-for-react";
import styles from "./speed.module.css";
import { SwitchButton } from "../../../../components/inputs/switchButton";
import { DropDown } from "../../../../components/inputs/dropdown";
import { data1, options } from "./options";

export const Speed = () => {
  const [pos, setPos] = useState(0);
  const filter = ["Daily", "Monthly"];
  const [speedFilter, setSpeedFilter] = useState("Average");
  const [option, setOption] = useState(options);

  useEffect(() => {
    setOption((prevOption) => ({
      ...prevOption,
      xAxis: {
        ...prevOption.xAxis,
        data: data1.xAxis,
      },
    }));

    const newData = option.series.map((serie) => ({
      ...serie,
      data: data1.yAxis[serie.name],
    }));
    setOption((prevData) => ({
      ...prevData,
      series: newData,
    }));
  }, []);

  return (
    <>
      <div
        className={`d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder`}
      >
        <SwitchButton items={filter} pos={pos} setPos={setPos} />
      </div>
      <div
        className={`d-flex justify-content-between px-4 mb-1  pt-2 fw-bolder`}
      >
        <div className={`${styles.title}`}>Central Tendency</div>
      </div>
      <div
        className={`d-flex justify-content-between px-4 mb-1 pt-2 fw-bolder`}
      >
        <DropDown
          name={speedFilter}
          items={["Average", "Mean", "Sum"]}
          setValue={setSpeedFilter}
        />
      </div>
       {/* TODO: Styling Chart, (TO: Leja) */}
      <div className={`justify-content-between px-4 pt-2 fw-bolder`}>
        <ReactEcharts option={option} />
      </div>
    </>
  );
};
