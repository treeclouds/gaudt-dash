import React, { useEffect, useRef, useState } from "react";
import ReactEcharts from "echarts-for-react";
import { data2, getData, options } from "./options";
import Image from "next/image";
import { MultipleSelect } from "../../../../../components/inputs/multipleSelect";
import { MyIcon } from "../../../../../components/icon";
import { SwitchButton } from "../../../../../components/inputs/switchButton";
import styles from "./volume.module.css";
import { DateRangePicker } from "../../../../../components/inputs/dateRange";

export const Volume = () => {
  const [pos, setPos] = useState(0);
  const [count, setCount] = useState(0);
  const [comparison, setComparison] = useState([]);
  const [filterTransport, setFilterTransport] = useState([]);
  const filterTime = ["Hourly", "Weekly", "Monthly"];
  const [startDate, setStartDate] = useState();
  const [endDate, setEndDate] = useState();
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

  const addComparisonValue = () => {
    const data = ["Inbound", "Outbound", "Combine"];
    data.map((item) => {
      setOption((prevOption) => ({
        ...prevOption,
        legend: {
          ...prevOption.legend,
          data: [
            ...prevOption.legend.data,
            `${item}_${
              option.legend.data[option.legend.data.length - 1].split("_")[1]
                ? `${
                    parseInt(
                      option.legend.data[option.legend.data.length - 1].split(
                        "_"
                      )[1]
                    ) + 1
                  }`
                : `1`
            }`,
          ],
          selected: prevOption.legend.selected[item]
            ? {
                ...prevOption.legend.selected,
                [`${item}_${
                  option.legend.data[option.legend.data.length - 1].split(
                    "_"
                  )[1]
                    ? `${
                        parseInt(
                          option.legend.data[
                            option.legend.data.length - 1
                          ].split("_")[1]
                        ) + 1
                      }`
                    : `1`
                }`]: true,
              }
            : {
                ...prevOption.legend.selected,
              },
        },
        series: [
          ...prevOption.series,
          {
            name: `${item}_${
              option.legend.data[option.legend.data.length - 1].split("_")[1]
                ? `${
                    parseInt(
                      option.legend.data[option.legend.data.length - 1].split(
                        "_"
                      )[1]
                    ) + 1
                  }`
                : `1`
            }`,
            areaStyle: {
              opacity: 0.1,
              color:
                item == "Inbound"
                  ? "#625ADF"
                  : item == "Outbound"
                  ? "#7ACAF4"
                  : "#FDB022",
            },
            data: data2().yAxis[item],
            type: "line",
            smooth: true,
            showSymbol: false,
            lineStyle: {
              normal: {
                type: "dashed",
                color:
                  item == "Inbound"
                    ? "#625ADF"
                    : item == "Outbound"
                    ? "#7ACAF4"
                    : "#FDB022",
              },
            },
          },
        ],
      }));
    });
    console.log(option.legend.selected);
  };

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
    <div className={``}>
      <div className={`${styles.containerHeader}`}>
        <div className={`${styles.leftContent}`}>
          <div className={`${styles.switchButton}`}>
            <SwitchButton items={filterTime} pos={pos} setPos={setPos} />
          </div>

          <div className={`${styles.dateRange}`}>
            <DateRangePicker
              startDate={startDate}
              setStartDate={setStartDate}
              endDate={endDate}
              setEndDate={setEndDate}
            />
          </div>
        </div>
        <div className={`${styles.rightContent}`}>
          <div className="dropdown">
            <button
              className="d-flex justify-content-between align-items-center  border btn dropdown-toggle "
              style={{ width: "180px", height: "48px" }}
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
        </div>
      </div>

      <div className={`${styles.chartLegend}`}>
        <div className={`${styles.legendBox}`}>
          {/* Loop based on the Data */}
          <div className={`${styles.legendContent}`}>
            <Image
              alt="/icons/circlepurple.svg"
              src={"/icons/circlepurple.svg"}
              width={12}
              height={12}
            />
            <div className={`${styles.legendText}`}>Inbound</div>
          </div>
          <div className={`${styles.legendContent}`}>
            <Image
              alt="/icons/circleblue.svg"
              src={"/icons/circleblue.svg"}
              width={12}
              height={12}
            />
            <div className={`${styles.legendText}`}>Inbound</div>
          </div>
          <div className={`${styles.legendContent}`}>
            <Image
              alt="/icons/circleyellow.svg"
              src={"/icons/circleyellow.svg"}
              width={12}
              height={12}
            />
            <div className={`${styles.legendText}`}>Inbound</div>
          </div>
        </div>
      </div>
    </div>
    // <div className="mx-4">
    //   <div className="mt-4 d-flex align-items-center justify-content-between">
    //     <div className="d-flex align-items-center justify-content-between">
    //       <div
    //         className="d-flex  align-items-center border rounded-pill "
    //         style={{ width: "264px" }}
    //       >
    //         {filter.map((item, index) => (
    //           <div
    //             className="col px-0 "
    //             key={index}
    //             onClick={() => setPos(index)}
    //           >
    //             {index === pos ? (
    //               <div
    //                 className="text-center py-2 rounded-circle border rounded-pill m-2"
    //                 style={{ backgroundColor: "#625ADF", color: "white" }}
    //               >
    //                 {item}
    //               </div>
    //             ) : (
    //               <div className="text-center py-2  m-2">{item}</div>
    //             )}
    //           </div>
    //         ))}
    //       </div>
    //       <div className="dropdown ms-4">
    //         <button
    //           className="d-flex justify-content-between align-items-center  border btn btn-light dropdown-toggle "
    //           style={{ width: "180px" }}
    //           type="button"
    //           data-bs-toggle="dropdown"
    //           aria-expanded="false"
    //         >
    //           Inbound
    //         </button>
    //         <ul className="dropdown-menu" style={{ width: "100%" }}>
    //           <li>
    //             <a className="dropdown-item" href="#">
    //               Action
    //             </a>
    //           </li>
    //           <li>
    //             <a className="dropdown-item" href="#">
    //               Another action
    //             </a>
    //           </li>
    //           <li>
    //             <a className="dropdown-item" href="#">
    //               Something else here
    //             </a>
    //           </li>
    //         </ul>
    //       </div>
    //       <MultipleSelect
    //         className="ms-4 "
    //         style={{ width: "180px" }}
    //         options={[
    //           { label: "Car", value: "car" },
    //           { label: "Bus", value: "bus" },
    //           { label: "Jet", value: "jet" },
    //         ]}
    //         filter={filterTransport}
    //         setFilter={setFilterTransport}
    //       />
    //     </div>
    //   </div>
    //   {option.legend.data.map((item) =>
    //     `${item}` == `Inbound_${item.split("_")[1]}` ? (
    //       <div className=" mt-4 d-flex align-items-center" key={item}>
    //         <div style={{ width: "264px" }} className="text-center fw-bolder">
    //           Compared {item.split("_")[1]}
    //         </div>
    //         <DateRangePicker
    //           value={datetime}
    //           className="mt-2 mb-1 ms-4"
    //           style={{ width: "180px" }}
    //           onChange={(data) => setDatetime(data)}
    //           showOneCalendar
    //           format="dd-MM-yyyy"
    //           placeholder="select date"
    //           caretAs={MyIcon}
    //         />
    //         <button
    //           style={{ width: "180px", borderColor: "#DBDBDB" }}
    //           type="button"
    //           className="btn ms-4"
    //           onClick={() => {
    //             removeComparisonValue(item)
    //           }}
    //         >
    //           Remove Comparison
    //         </button>
    //       </div>
    //     ) : (
    //       ""
    //     )
    //   )}

    //   <div className="mt-4">
    //     <div>
    //       {/* {getData().toString()} */}
    //       {Object.keys(groupByUnderscore(option.legend.data)).map((key) => (
    //         <div className="d-flex justify-content-center" key={key}>
    //           <div>
    //             <div
    //               className="me-3 fw-bolder text-center"
    //               onClick={() =>
    //                 groupByUnderscore(option.legend.data)[key].map((item) => {
    //                   console.log(item)
    //                   showHideValue(item)
    //                 })
    //               }
    //             >
    //               {key == "group0" ? (
    //                 <div>Selected</div>
    //               ) : (
    //                 <div className="mt-3">Compared {key.split("group")[1]}</div>
    //               )}
    //             </div>
    //             <div className="d-flex align-items-center" key={key}>
    //               {groupByUnderscore(option.legend.data)[key].map((item) => (
    //                 <div
    //                   onClick={() => showHideValue(item)}
    //                   className="d-flex align-items-center"
    //                   key={item}
    //                 >
    //                   <Image
    //                     src={`/icons/${
    //                       key == "group0"
    //                         ? item == "Inbound"
    //                           ? "circlepurple.svg"
    //                           : item == "Outbound"
    //                           ? "circleblue.svg"
    //                           : "circleyellow.svg"
    //                         : item.split("_")[0] == "Inbound"
    //                         ? "circlepurpledashed.svg"
    //                         : item.split("_")[0] == "Outbound"
    //                         ? "circlebluedashed.svg"
    //                         : "circleyellowdashed.svg"
    //                     }`}
    //                     width={15}
    //                     height={15}
    //                     alt={`/icons/${
    //                       key == "group0"
    //                         ? item == "Inbound"
    //                           ? "circlepurple.svg"
    //                           : item == "Outbound"
    //                           ? "circleblue.svg"
    //                           : "circleyellow.svg"
    //                         : item.split("_")[0] == "Inbound"
    //                         ? "circlepurpledashed.svg"
    //                         : item.split("_")[0] == "Outbound"
    //                         ? "circlebluedashed.svg"
    //                         : "circleyellowdashed.svg"
    //                     }`}
    //                     className="me-2"
    //                   />
    //                   <div className="me-3" key={item}>
    //                     {item.split("_")[0]}
    //                   </div>
    //                 </div>
    //               ))}
    //             </div>
    //           </div>
    //         </div>
    //       ))}
    //     </div>
    //     <div style={{ margin: 0, padding: 0 }}>
    //       <ReactEcharts
    //         style={{ margin: 0, padding: 0, width: "100%" }}
    //         option={option}
    //       />
    //     </div>
    //   </div>
    // </div>
  );
};
