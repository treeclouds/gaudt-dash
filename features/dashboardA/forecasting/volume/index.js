import React, { useEffect, useRef, useState } from "react";
import ReactEcharts from "echarts-for-react";
import { data2, getData, options } from "./options";
import Image from "next/image";
import { MultipleSelect } from "../../../../components/inputs/multipleSelect";
import { SwitchButton } from "../../../../components/inputs/switchButton";

export const Volume = () => {
  const [pos, setPos] = useState(0);
  const [count, setCount] = useState(0);
  const [comparison, setComparison] = useState([]);
  const filter = ["Daily", "Weekly"];
  const [datetime, setDatetime] = useState([]);
  const [filterTransport, setFilterTransport] = useState([]);
  const [option, setOption] = useState(options);
  const newData = useRef();

  const showHideValue = (key) => {
    console.log(key);
    console.log(option.series);
    setOption((prevData) => ({
      ...prevData,
      legend: {
        ...prevData.legend,
        selected: {
          ...prevData.legend.selected,
          [key]: !option.legend.selected[key],
        },
      },
    }));
  };

  useEffect(() => {
    setOption((prevOption) => ({
      ...prevOption,
      xAxis: {
        ...prevOption.xAxis,
        data: data2().xAxis,
      },
    }));

    const newData = option.series.map((serie) => ({
      ...serie,
      data: data2().yAxis[serie.name],
    }));
    setOption((prevData) => ({
      ...prevData,
      series: newData,
    }));
  }, []);

  const removeComparisonValue = (item) => {
    const data = [
      `Inbound_${item.split("_")[1]}`,
      `Outbound_${item.split("_")[1]}`,
      `Combine_${item.split("_")[1]}`,
    ];
    data.map((getItem) => {
      setOption((prevData) => ({
        ...prevData,
        legend: {
          ...prevData.legend,
          data: [...prevData.legend.data.filter((get) => get !== getItem)],
          selected: {
            ...prevData.legend.selected,
            [getItem]: false,
          },
        },
        series: [...prevData.series.filter((get) => get.name !== getItem)],
      }));
    });
  };

  const groupByUnderscore = (arr) => {
    const result = {};

    arr.forEach((item) => {
      const parts = item.split("_");
      const index = parts[1] || 0;

      if (!result[`group${index}`]) {
        result[`group${index}`] = [];
      }

      result[`group${index}`].push(item);
    });
    return result;
  };
  return (
    <div className="mx-4">
      <div className="d-flex mt-4 n border rounded-pill ">
        <SwitchButton items={filter} pos={pos} setPos={setPos} />
      </div>
      
      <div className=" mt-4 text-dark fw-bolder">Traffic</div>
      <div className="dropdown mt-2">
        <button
          className="d-flex justify-content-between align-items-center  border btn btn-light dropdown-toggle "
          style={{ width: "100%" }}
          type="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          Inbound
        </button>
        <ul className="dropdown-menu" style={{ width: "100%" }}>
          <li>
            <a className="dropdown-item" href="#">
              Outbound
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Combine
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Something else here
            </a>
          </li>
        </ul>
      </div>
      <div className=" mt-4 text-dark fw-bolder">Transportation</div>
      <div className="mt-2">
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
      <div className="mt-4">
       {/* TODO: Echart */}
      </div>
    </div>
  );
};
