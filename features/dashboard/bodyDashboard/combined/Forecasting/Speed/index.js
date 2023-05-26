import React, { useEffect, useState } from "react";
import ReactEcharts from "echarts-for-react";
import { data1, options } from "./options";

export const Speed = () => {
  const [pos, setPos] = useState(0);
  const filter = ["Daily", "Weekly"];
  const [comparison, setComparison] = useState([])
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
    <div>
      <div className="d-flex mt-4 n border rounded-pill ">
        {filter.map((item, index) => (
          <div className="col px-0 " key={index} onClick={() => setPos(index)}>
            {index === pos ? (
              <div
                className="text-center py-2 rounded-circle border rounded-pill m-2"
                style={{ backgroundColor: "#625ADF", color: "white" }}
              >
                {item}
              </div>
            ) : (
              <div className="text-center py-2  m-2">{item}</div>
            )}
          </div>
        ))}
      </div>
      <div className="my-2 text-dark fw-bolder">Central Tendency</div>
      <div className="dropdown">
        <button
          className="d-flex justify-content-between align-items-center  border btn btn-light dropdown-toggle "
          style={{ width: "100%" }}
          type="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          Average
        </button>
        <ul className="dropdown-menu" style={{ width: "100%" }}>
          <li>
            <a className="dropdown-item" href="#">
              Action
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Another action
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Something else here
            </a>
          </li>
        </ul>
      </div>
      <div className="mt-4">
        {comparison}
        <ReactEcharts option={option} />
      </div>
    </div>
  );
};
