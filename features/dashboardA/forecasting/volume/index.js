import React, { useEffect, useRef, useState } from "react";
import ReactEcharts from "echarts-for-react";
import { MultipleSelect } from "../../../../components/inputs/multipleSelect";
import SwitchButton from "../../../../components/inputs/switchButton";
import styles from "./volume.module.css";
import { DropDown } from "../../../../components/inputs/dropdown";
import moment from "moment/moment";
import { BASE_URL_DEV } from "@/api/saga";

export const Volume = ({ filterName }) => {
  const [poss, setPoss] = useState(0);
  const filter = ["Hourly", "Monthly", "Weekly"];
  const [filterTransport, setFilterTransport] = useState([
    { label: "Bus/Truck", value: "bustruck", check: true },
    { label: "Car", value: "car", check: true },
    { label: "Motorcycle", value: "motorcycle", check: true },
  ]);
  const [traffic, setTraffic] = useState("Inbound");
  const [dataLineVolume, setDataLineVolume] = useState();

  useEffect(() => {
    async function getDataLine() {
      try {
        const res =
          filter[poss] === filter[0]
            ? await fetch(
                `${BASE_URL_DEV}/tcnf/forecastvolume?location=${encodeURIComponent(
                  filterName[0].value,
                )}&direction=all&starttime=${getTime.format(
                  "YYYY-MM-DD",
                )}T00:00:00-04:00&endtime=${getTime.format(
                  "YYYY-MM-DD",
                )}T23:59:59-04:00&type=vol&x_axis=hourly`,
              )
            : filter[poss] === filter[1]
              ? await fetch(
                  `${BASE_URL_DEV}/tcnf/forecastvolume?location=${encodeURIComponent(
                    filterName[0].value,
                  )}&direction=all&starttime=${getTime[0].format(
                    "YYYY-MM-DD",
                  )}&endtime=${getTime[1].format(
                    "YYYY-MM-DD",
                  )}&type=vol&x_axis=monthly`,
                )
              : await fetch(
                  `${BASE_URL_DEV}/tcnf/forecastvolume?location=${encodeURIComponent(
                    filterName[0].value,
                  )}&direction=all&starttime=${getTime[0].format(
                    "YYYY-MM-DD",
                  )}&endtime=${getTime[1].format(
                    "YYYY-MM-DD",
                  )}&type=vol&x_axis=weekly`,
                );

        const data = await res.json();
        const dataOnly = data.dataset.source;
        const name = data.dataset.source[0];
        const AllData = name.map((a, i) => {
          return {
            [a]: dataOnly
              .slice(1)
              .map((b) => b[i])
              .filter((c) => c !== "-"),
          };
        });
        let time = AllData[1].Short_time;

        if (filter[poss] == "Monthly") {
          time = AllData[0].Time;

          for (var i = 0; i < time.length; i++) {
            time[i] = moment(time[i].toString()).format("dddd (DD MMM YYYY)");
          }
        }

        const inbound = [
          {
            name: "Car",
            showSymbol: false,
            type: "line",
            smooth: true,
            data: AllData[2].In_car,
            markLine: {
              symbol: "none",
              lineStyle: { color: "red" },
              silent: true,
              label: { show: false },
              data: [
                {
                  type: "max",
                  name: "Line Marker",
                  valueIndex: 0,
                },
              ],
            },
          },
          {
            name: "Car",
            showSymbol: false,
            type: "line",
            smooth: true,
            lineStyle: {
              type: "dashed",
            },
            data: [
              ...AllData[2].In_car.map((a) => "").slice(0, -1),
              AllData[2].In_car[AllData[2].In_car.length - 1],
              ...AllData[11].In_car_forecast,
            ],
          },
          {
            name: "Motorcycle",
            showSymbol: false,
            type: "line",
            smooth: true,
            markLine: {
              symbol: "none",
              lineStyle: { color: "red" },
              silent: true,
              label: { show: false },
              data: [
                {
                  type: "max",
                  name: "Line Marker",
                  valueIndex: 0,
                },
              ],
            },
            data: AllData[3].In_motorcycle,
          },
          {
            name: "Motorcycle",
            showSymbol: false,
            type: "line",
            smooth: true,
            lineStyle: {
              type: "dashed",
            },
            data: [
              ...AllData[3].In_motorcycle.map((a) => "").slice(0, -1),
              AllData[3].In_motorcycle[AllData[3].In_motorcycle.length - 1],
              ...AllData[12].In_motorcycle_forecast,
            ],
          },
          {
            name: "Bus/Truck",
            showSymbol: false,
            type: "line",
            smooth: true,
            markLine: {
              symbol: "none",
              lineStyle: { color: "red" },
              silent: true,
              label: { show: false },
              data: [
                {
                  type: "max",
                  name: "Line Marker",
                  valueIndex: 0,
                },
              ],
            },
            data: AllData[4].In_bustruck,
          },
          {
            name: "Bus/Truck",
            showSymbol: false,
            type: "line",
            smooth: true,
            lineStyle: {
              type: "dashed",
            },
            data: [
              ...AllData[4].In_bustruck.map((a) => "").slice(0, -1),
              AllData[4].In_bustruck[AllData[4].In_bustruck.length - 1],
              ...AllData[13].In_bustruck_forecast,
            ],
          },
        ];

        const outbound = [
          {
            name: "Car",
            showSymbol: false,
            type: "line",
            smooth: true,
            data: AllData[5].Out_car,
            markLine: {
              symbol: "none",
              lineStyle: { color: "red" },
              silent: true,
              label: { show: false },
              data: [
                {
                  type: "max",
                  name: "Line Marker",
                  valueIndex: 0,
                },
              ],
            },
          },
          {
            name: "Car",
            showSymbol: false,
            type: "line",
            smooth: true,
            lineStyle: {
              type: "dashed",
            },
            data: [
              ...AllData[5].Out_car.map((a) => "").slice(0, -1),
              AllData[5].Out_car[AllData[5].Out_car.length - 1],
              ...AllData[14].Out_car_forecast,
            ],
          },
          {
            name: "Motorcycle",
            showSymbol: false,
            type: "line",
            smooth: true,
            markLine: {
              symbol: "none",
              lineStyle: { color: "red" },
              silent: true,
              label: { show: false },
              data: [
                {
                  type: "max",
                  name: "Line Marker",
                  valueIndex: 0,
                },
              ],
            },
            data: AllData[6].Out_motorcycle,
          },
          {
            name: "Motorcycle",
            showSymbol: false,
            type: "line",
            smooth: true,
            lineStyle: {
              type: "dashed",
            },
            data: [
              ...AllData[6].Out_motorcycle.map((a) => "").slice(0, -1),
              AllData[6].Out_motorcycle[AllData[6].Out_motorcycle.length - 1],
              ...AllData[15].Out_motorcycle_forecast,
            ],
          },
          {
            name: "Bus/Truck",
            showSymbol: false,
            type: "line",
            smooth: true,
            markLine: {
              symbol: "none",
              lineStyle: { color: "red" },
              silent: true,
              label: { show: false },
              data: [
                {
                  type: "max",
                  name: "Line Marker",
                  valueIndex: 0,
                },
              ],
            },
            data: AllData[7].Out_bustruck,
          },
          {
            name: "Bus/Truck",
            showSymbol: false,
            type: "line",
            smooth: true,
            lineStyle: {
              type: "dashed",
            },
            data: [
              ...AllData[7].Out_bustruck.map((a) => "").slice(0, -1),
              AllData[7].Out_bustruck[AllData[7].Out_bustruck.length - 1],
              ...AllData[16].Out_bustruck_forecast,
            ],
          },
        ];
        const combine = [
          {
            name: "Car",
            showSymbol: false,
            type: "line",
            smooth: true,
            data: AllData[8].T_car,
            markLine: {
              symbol: "none",
              lineStyle: { color: "red" },
              silent: true,
              label: { show: false },
              data: [
                {
                  type: "max",
                  name: "Line Marker",
                  valueIndex: 0,
                },
              ],
            },
          },
          {
            name: "Car",
            showSymbol: false,
            type: "line",
            smooth: true,
            lineStyle: {
              type: "dashed",
            },
            data: [
              ...AllData[8].T_car.map((a) => "").slice(0, -1),
              AllData[8].T_car[AllData[8].T_car.length - 1],
              ...AllData[17].T_car_forecast,
            ],
          },
          {
            name: "Motorcycle",
            showSymbol: false,
            type: "line",
            smooth: true,
            markLine: {
              symbol: "none",
              lineStyle: { color: "red" },
              silent: true,
              label: { show: false },
              data: [
                {
                  type: "max",
                  name: "Line Marker",
                  valueIndex: 0,
                },
              ],
            },
            data: AllData[9].T_motorcycle,
          },
          {
            name: "Motorcycle",
            showSymbol: false,
            type: "line",
            smooth: true,
            lineStyle: {
              type: "dashed",
            },
            data: [
              ...AllData[9].T_motorcycle.map((a) => "").slice(0, -1),
              AllData[9].T_motorcycle[AllData[9].T_motorcycle.length - 1],
              ...AllData[18].T_motorcycle_forecast,
            ],
          },
          {
            name: "Bus/Truck",
            showSymbol: false,
            type: "line",
            smooth: true,
            markLine: {
              symbol: "none",
              lineStyle: { color: "red" },
              silent: true,
              label: { show: false },
              data: [
                {
                  type: "max",
                  name: "Line Marker",
                  valueIndex: 0,
                },
              ],
            },
            data: AllData[10].T_bustruck,
          },
          {
            name: "Bus/Truck",
            showSymbol: false,
            type: "line",
            smooth: true,
            lineStyle: {
              type: "dashed",
            },
            data: [
              ...AllData[10].T_bustruck.map((a) => "").slice(0, -1),
              AllData[10].T_bustruck[AllData[10].T_bustruck.length - 1],
              ...AllData[19].T_bustruck_forecast,
            ],
          },
        ];

        const getData =
          traffic === "Inbound"
            ? inbound
            : traffic === "Outbound"
              ? outbound
              : combine;
        const transport = filterTransport.map((a) => a.label);
        const get = [];
        transport.map((a) => get.push(...getData.filter((b) => a === b.name)));
        const getData2 = {
          color: ["#625ADF", "#FDB022", "#7ACAF4"].reverse(),
          xAxis: {
            type: "category",
            data: time,
            axisLabel: {
              formatter: function (value) {
                return filter[poss] == "Monthyl"
                  ? value.substring(0, 3)
                  : value;
              },
              position: "bottom", // Position can be 'top', 'bottom', 'middle'
              offset: 0, // You can adjust this value to move the label closer or farther from the tick
              interval: Math.floor(time.length / 5) - 1, // Show only 5 labels
            },
          },
          yAxis: {
            type: "value",
          },
          legend: {
            data: ["Bus/Truck", "Car", "Motorcycle"],
            icon: "circle",
          },
          tooltip: {
            trigger: "axis",
            formatter: (a) => {
              function makeArrayUnique(arr) {
                const uniqueArray = [];
                const seen = new Set();

                for (const subArray of arr) {
                  const subArrayString = JSON.stringify(subArray);

                  if (!seen.has(subArrayString)) {
                    uniqueArray.push(subArray);
                    seen.add(subArrayString);
                  }
                }

                return uniqueArray;
              }
              const data = a.map((b) => [
                b.seriesName.replace("", ""),
                b.value,
                b.marker,
                b.axisValue,
              ]);
              const data2 = makeArrayUnique(data).filter((a) => a[1] !== "");
              let string = "";
              data2.map((a) => {
                string += `<div>${a[2]} ${a[0]}: <b>${a[1]}</b></div>`;
              });
              return `<div class="mb-1"><b>${data2[0][3]}</b></div><div class="tooltip-item__wrapper">${string}</div>`;
            },
          },
          series: get,
        };
        setDataLineVolume(getData2);
      } catch (error) {
        console.log(error);
      }
    }
    getDataLine();
  }, [filterName, poss, traffic, filterTransport]);

  const initialOptionVolume = {
    legend: { show: false, data: ["Bus", "Car", "Motorcyclesss"] },
    tooltip: { trigger: "axis" },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: [],
      axisLabel: { showMinLabel: false, fontWeight: "bolder" },
      axisTick: { show: false },
      axisLine: { show: false },
    },
    yAxis: { type: "value" },
    series: [
      {
        name: "Bus",
        type: "line",
        smooth: true,
        showSymbol: false,
        data: [],
        lineStyle: { color: "#625ADF" },
      },
      {
        name: "Car",
        type: "line",
        smooth: true,
        showSymbol: false,
        data: [],
        lineStyle: { color: "#7ACAF4" },
      },
      {
        name: "Motorcycle",
        type: "line",
        smooth: true,
        showSymbol: false,
        data: [],
        lineStyle: { color: "#FDB022" },
      },
    ],
  };
  const [option2, setOptionVolume] = useState(initialOptionVolume);
  useEffect(() => {
    function generateMockVolumeData(filterType) {
      let xAxis = [];
      let bus = [];
      let car = [];
      let motorcycle = [];

      if (filterType === "Hourly") {
        xAxis = Array.from({ length: 24 }, (_, i) => `${i}:00`);
        bus = xAxis.map(() => Math.floor(Math.random() * 30) + 10);
        car = xAxis.map(() => Math.floor(Math.random() * 200) + 100);
        motorcycle = xAxis.map(() => Math.floor(Math.random() * 150) + 50);
      } else if (filterType === "Weekly") {
        xAxis = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
        bus = xAxis.map(() => Math.floor(Math.random() * 100) + 50);
        car = xAxis.map(() => Math.floor(Math.random() * 1000) + 400);
        motorcycle = xAxis.map(() => Math.floor(Math.random() * 800) + 300);
      } else {
        xAxis = [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ];
        bus = xAxis.map(() => Math.floor(Math.random() * 500) + 200);
        car = xAxis.map(() => Math.floor(Math.random() * 3000) + 1000);
        motorcycle = xAxis.map(() => Math.floor(Math.random() * 2000) + 800);
      }

      return { xAxis, bus, car, motorcycle };
    }

    const mock = generateMockVolumeData(filter[poss]);

    const colorMap = {
      bustruck: "#5A46F6", // purple
      car: "#4BC0C0", // blue
      motorcycle: "#FFB100", // orange
    };

    const seriesData = [];
    filterTransport.forEach((item) => {
      if (item.check) {
        let dataArr = [];
        if (item.value === "bustruck") dataArr = mock.bus;
        if (item.value === "car") dataArr = mock.car;
        if (item.value === "motorcycle") dataArr = mock.motorcycle;

        seriesData.push({
          name: item.label,
          type: "line",
          smooth: true,
          data: dataArr,
          lineStyle: { width: 3, color: colorMap[item.value] },
          itemStyle: { color: colorMap[item.value] },
        });
      }
    });

    setOptionVolume((prev) => ({
      ...prev,
      xAxis: { ...prev.xAxis, data: mock.xAxis },
      series: seriesData,
      legend: {
        ...prev.legend,
        data: filterTransport
          .filter((item) => item.check)
          .map((item) => item.label),
      },
    }));
  }, [filterName, poss, traffic, filterTransport]);

  return (
    <div className="mx-4">
      <div className="d-flex mt-4 n border rounded-pill ">
        <SwitchButton items={filter} pos={poss} setPos={setPoss} />
      </div>

      <br />
      <div className={`${styles.labelDate}`}>Traffic</div>
      <div className="mt-2" style={{ position: "relative" }}>
        <DropDown
          name={traffic}
          items={["Inbound", "Outbound", "Combine"]}
          setValue={setTraffic}
        />
      </div>
      <br />
      <div className={`${styles.labelDate}`}>Transportation</div>
      <div className="mt-2" style={{ position: "relative" }}>
        <MultipleSelect
          congestion={true}
          options={[
            { label: "Bus/Truck", value: "bustruck", check: true },
            { label: "Car", value: "car", check: true },
            { label: "Motorcycle", value: "motorcycle", check: true },
          ]}
          filter={filterTransport}
          setFilter={setFilterTransport}
        />
      </div>
      <div className={`${styles.chartContainer}`}>
        <div className={`${styles.chart}`}>
          {dataLineVolume || option2 ? (
            <ReactEcharts
              style={{
                margin: 0,
                padding: 0,
                width: "150%",
                height: "100%",
                scale: ".75",
                left: "-73%",
                transform: "translateX(50%)",
              }}
              // option={dataLineVolume}
              option={option2}
              notMerge={true}
            />
          ) : (
            <>no data</>
          )}
        </div>
      </div>
    </div>
  );
};
