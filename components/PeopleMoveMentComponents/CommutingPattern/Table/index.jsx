import React, { useEffect, useState, useRef } from "react";
import ReactEcharts from "echarts-for-react";
import { getCountHeatMapFunction } from "../../../../api/saga";
import { TableWrapper, LoadingWrapper } from "./element";
import UniversalCookie from "universal-cookie";
import Image from "next/image";
import Loading from "react-loading";


export const Table = ({ transport, setSelectedOrigin, setSelectedDestination, setTotalTrip, allData, locationsData, setIsSearchDestination }) => {

  const cookies = new UniversalCookie();

  const cookieName = "firstWarning";
  const cookieValue = "first";

  const expirationDate = new Date();
  expirationDate.setTime(expirationDate.getTime() + 60 * 60 * 1000);

  const [data, setData] = useState(null);
  const [origin, setOrigin] = useState(null);
  const [destination, setDestination] = useState(null);
  const [maxCount, setMaxCount] = useState(100);
  const [minCount, setMinCount] = useState(0);
  const [xAxisEnd, setXAxisEnd] = useState(1000);
  const [yAxisEnd, setYAxisEnd] = useState(1000);
  const [close, setClose] = useState(false);
  const [cookieAvailable, setCookieAvailable] = useState(false);
  const [initialLoading, setInitialLoading] = useState(false);

  useEffect(() => {
    setInitialLoading(true);

    const transformArray = (inputArray, transport) => {
      let transformedArray;

      if (transport === "TJ") {
        transformedArray = inputArray.map((item) => {
          return item?.replace(/HALTE|- NONBRT|- BRT/g, "").trim();
        });
      } else if (transport === "MRT") {
        transformedArray = inputArray.map((item) => {
          return item?.replace(/MRT|STASIUN/g, "").trim();
        });
      } else if (transport === "LRT") {
        transformedArray = inputArray.map((item) => {
          return item?.replace(/STASIUN|LRTJ/g, "").trim();
        });
      } else {
        transformedArray = inputArray.map((item) => {
          return item;
        });
      }

      return transformedArray;
    };

    const HeatMap = async function () {

      const results = await getCountHeatMapFunction(transport);
      if (results.status === 200) {
        setInitialLoading(false);
        if (results?.data?.dataset?.source.length > 0) {
          results?.data?.dataset?.source?.shift();
          setFullData(results);
          const sortedSource = results.data.dataset.source.sort((a, b) => a[0] - b[0]);
          const uniqueOrigins = [
            ...new Set(sortedSource.map((entry) => `${entry[0]}-${entry[1]}`)),
          ];
          const uniqueDestinations = [
            ...new Set(sortedSource.map((entry) => `${entry[2]}-${entry[3]}`)),
          ];

          const uniqueOriginNames = [
            ...new Set(sortedSource.map((entry) => entry[0])),
          ];
          const uniqueDestinationNames = [
            ...new Set(sortedSource.map((entry) => entry[2])),
          ];

          const originLookup = Object.fromEntries(
            uniqueOrigins.map((key, index) => [key, index])
          );
          const destinationLookup = Object.fromEntries(
            uniqueDestinations.map((key, index) => [key, index])
          );

          const highestCount = results.data.dataset.source.reduce(
            (max, item) => {
              const count = item[4]; // Access the fifth element (index 4)
              return count > max ? count : max;
            },
            -Infinity
          ); 

          const lowestCount = results.data.dataset.source.reduce(
            (min, item) => {
              const count = item[4]; // Access the fifth element (index 4)
              return count < min ? count : min;
            },
            Infinity
          ); 

          const transformedData = sortedSource.map((value) => {
            const originKey = `${value[0]}-${value[1]}`;
            const destinationKey = `${value[2]}-${value[3]}`;
            const indexOrigin = originLookup[originKey];
            const indexDestination = destinationLookup[destinationKey];
            const count = value[4];
            return [indexOrigin, indexDestination, count];
          }); 

          setData(transformedData);
          setMinCount(lowestCount);
          setMaxCount(highestCount);
          setOrigin(transformArray(uniqueOriginNames, transport));
          setDestination(transformArray(uniqueDestinationNames, transport));
        } else {
          return;
        }

      }
    };
    HeatMap();
  }, [transport]);

  useEffect(() => {
    if (cookies.get(cookieName)) {
      setCookieAvailable(true);
    }
  }, []);

  const hours = [
    "12a",
    "1a",
    "2a",
    "3a",
    "4a",
    "5a",
    "6a",
    "7a",
    "8a",
    "9a",
    "10a",
    "11a",
    "12p",
    "1p",
    "2p",
    "3p",
    "4p",
    "5p",
    "6p",
    "7p",
    "8p",
    "9p",
    "10p",
    "11p",
  ];
  const days = [
    "Saturday",
    "Friday",
    "Thursday",
    "Wednesday",
    "Tuesday",
    "Monday",
    "Sunday",
  ];
  const dataDummy = [
    [0, 0, 5],
    [0, 1, 1],
    [0, 2, 15],
    [0, 3, 0],
    [0, 4, 0],
    [0, 5, 0],
    [0, 6, 0],
    [0, 7, 0],
    [0, 8, 0],
    [0, 9, 0],
    [0, 10, 0],
    [0, 11, 2],
    [0, 12, 4],
    [0, 13, 1],
    [0, 14, 1],
    [0, 15, 3],
    [0, 16, 4],
    [0, 17, 6],
    [0, 18, 4],
    [0, 19, 4],
    [0, 20, 3],
    [0, 21, 3],
    [0, 22, 2],
    [0, 23, 5],
    [1, 0, 7],
    [1, 1, 0],
    [1, 2, 0],
    [1, 3, 0],
    [1, 4, 0],
    [1, 5, 0],
    [1, 6, 0],
    [1, 7, 0],
    [1, 8, 0],
    [1, 9, 0],
    [1, 10, 5],
    [1, 11, 2],
    [1, 12, 2],
    [1, 13, 6],
    [1, 14, 9],
    [1, 15, 11],
    [1, 16, 6],
    [1, 17, 7],
    [1, 18, 8],
    [1, 19, 12],
    [1, 20, 5],
    [1, 21, 5],
    [1, 22, 7],
    [1, 23, 2],
    [2, 0, 1],
    [2, 1, 1],
    [2, 2, 0],
    [2, 3, 0],
    [2, 4, 0],
    [2, 5, 0],
    [2, 6, 0],
    [2, 7, 0],
    [2, 8, 0],
    [2, 9, 0],
    [2, 10, 3],
    [2, 11, 2],
    [2, 12, 1],
    [2, 13, 9],
    [2, 14, 8],
    [2, 15, 10],
    [2, 16, 6],
    [2, 17, 5],
    [2, 18, 5],
    [2, 19, 5],
    [2, 20, 7],
    [2, 21, 4],
    [2, 22, 2],
    [2, 23, 4],
    [3, 0, 7],
    [3, 1, 3],
    [3, 2, 0],
    [3, 3, 0],
    [3, 4, 0],
    [3, 5, 0],
    [3, 6, 0],
    [3, 7, 0],
    [3, 8, 1],
    [3, 9, 0],
    [3, 10, 5],
    [3, 11, 4],
    [3, 12, 7],
    [3, 13, 14],
    [3, 14, 13],
    [3, 15, 12],
    [3, 16, 9],
    [3, 17, 5],
    [3, 18, 5],
    [3, 19, 10],
    [3, 20, 6],
    [3, 21, 4],
    [3, 22, 4],
    [3, 23, 1],
    [4, 0, 1],
    [4, 1, 3],
    [4, 2, 0],
    [4, 3, 0],
    [4, 4, 0],
    [4, 5, 1],
    [4, 6, 0],
    [4, 7, 0],
    [4, 8, 0],
    [4, 9, 2],
    [4, 10, 4],
    [4, 11, 4],
    [4, 12, 2],
    [4, 13, 4],
    [4, 14, 4],
    [4, 15, 14],
    [4, 16, 12],
    [4, 17, 1],
    [4, 18, 8],
    [4, 19, 5],
    [4, 20, 3],
    [4, 21, 7],
    [4, 22, 3],
    [4, 23, 0],
    [5, 0, 2],
    [5, 1, 1],
    [5, 2, 0],
    [5, 3, 3],
    [5, 4, 0],
    [5, 5, 0],
    [5, 6, 0],
    [5, 7, 0],
    [5, 8, 2],
    [5, 9, 0],
    [5, 10, 4],
    [5, 11, 1],
    [5, 12, 5],
    [5, 13, 10],
    [5, 14, 5],
    [5, 15, 7],
    [5, 16, 11],
    [5, 17, 6],
    [5, 18, 0],
    [5, 19, 5],
    [5, 20, 3],
    [5, 21, 4],
    [5, 22, 2],
    [5, 23, 0],
    [6, 0, 1],
    [6, 1, 0],
    [6, 2, 0],
    [6, 3, 0],
    [6, 4, 0],
    [6, 5, 0],
    [6, 6, 0],
    [6, 7, 0],
    [6, 8, 0],
    [6, 9, 0],
    [6, 10, 1],
    [6, 11, 0],
    [6, 12, 2],
    [6, 13, 1],
    [6, 14, 3],
    [6, 15, 4],
    [6, 16, 0],
    [6, 17, 0],
    [6, 18, 0],
    [6, 19, 0],
    [6, 20, 1],
    [6, 21, 2],
    [6, 22, 2],
    [6, 23, 44],
  ].map(function (item) {
    return [item[1], item[0], item[2] || "-"];
  });

  useEffect(() => {
    if (transport === "LRT") {
      setXAxisEnd(100);
      setYAxisEnd(100);
    } else if (transport === "TJ") {
      setXAxisEnd(100);
      setYAxisEnd(100);
    } else if (transport === "MRT") {
      setXAxisEnd(100);
      setYAxisEnd(100);
    } else {
      setXAxisEnd(100);
      setYAxisEnd(100);
    }
  }, [transport]);

  const dummy5 = {
    tooltip: {
      position: "right",
      formatter: function (params) {
        const originIndex = params?.value?.[0];
        const destinationIndex = params?.value?.[1]; // Get the Y-axis value
        return `Origin: ${origin?.[originIndex]}<br>Destination: ${destination?.[destinationIndex]}`;
      },
    },
    grid: {
      height: "45%",
      top: "5%", // Adjust the top margin
      left: "10%", // Adjust the left margin
      containLabel: false,
      bottom: 100,
    },
    xAxis: {
      type: "category",
      data: origin || [],
      splitArea: {
        show: true,
      },
      axisLabel: {
        fontWeight: "bold",
        show: true,
        interval: 0,
        // rotate: 45,
        fontSize: 12,
        formatter: function (value) {
          const maxLength = 10;
          if (value?.length > maxLength) {
            return value?.substring(0, maxLength) + "...";
          }
          return value;
        },
      },
      position: "top",
      axisPointer: {
        type: "shadow",
      },
    },
    yAxis: {
      inverse: true,
      axisLabel: {
        show: true,
        interval: 0,
        fontWeight: "bold",
        textAlign: "left",
        fontSize: 12,
        formatter: function (value) {
          const maxLength = 8;
          if (value?.length > maxLength) {
            return value?.substring(0, maxLength) + "...";
          }
          return value;
        },
      },
      type: "category",
      data: destination || [],
      axisPointer: {
        type: "shadow", // Make Y-axis labels sticky
      },
      splitArea: {
        show: true,
      },
    },
    visualMap: {
      min: minCount,
      max: maxCount,
      calculable: true,
      orient: "horizontal",
      left: "center",
      bottom: origin?.length > 100 ? "40%" : "35%",
      inRange: {
        color: ["#D3B5FF", "#B488F2", "#9A7BFE", "#6E63E5"],
      },
    },
    dataZoom: [
      {
        type: "inside",
        xAxisIndex: [0], // Apply to the X-axis
        start: 0,
        end: xAxisEnd,
        zoomOnMouseWheel: false,
      },
      {
        type: "inside",
        yAxisIndex: [0], // Apply to the Y-axis
        zoomOnMouseWheel: false,
        start: 0,
        end: yAxisEnd,
      },
    ],
    series: [
      {
        name: "Punch Card",
        type: "heatmap",
        data: data || dataDummy,
        label: {
          textStyle: {
            color: "white", // Set the label text color to white
          },
          show: true, // Display values inside the boxes
          formatter: function (params) {
            return params?.value[2]; // Display the third value (your data value) inside the box
          },
        },
        itemStyle: {
          width: 94, // Set the box width to 94 pixels
          height: 34, // Set the box height to 34 pixels
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowColor: "rgba(0, 0, 0, 0.5)",
          },
        },
      },
    ],
  };

  const handleChartClick = (param, echarts) => {
    if (param.componentType === "series") {

      // const originIndex = param?.value[0];
      // const destinationIndex = param?.value[1]; // Get the Y-axis value
      const originIndex = locationsData.findIndex(subArray => 
        subArray.some(item => 
            typeof item === 'string' && item.includes(origin[param?.value[0]])
        )
      );
      setSelectedOrigin(locationsData[originIndex])
      const destinationIndex = locationsData.findIndex(subArray => 
        subArray.some(item => 
            typeof item === 'string' && item.includes(destination[param?.value[1]])
        )
      );
      setSelectedDestination(locationsData[destinationIndex])
      setTotalTrip(param.value[2])
      setIsSearchDestination(false);
      // const result = {
      //   origin: {
      //     name: origin[originIndex],
      //   },
      //   dest: {
      //     name: destination[destinationIndex],
      //   },
      //   count: param.value[2],
      // };
      // setSelectedSummary(result);

    }
  };

  const handleClose = () => {
    cookies.set(cookieName, cookieValue, { expires: expirationDate });
    setClose(true);
  };
  const handleMouseEnter = () => {
    if (!cookies.get(cookieName)) {
      setClose(true);
      cookies.set(cookieName, cookieValue, { expires: expirationDate });
    }
  };
  return (
    <>
      {initialLoading ? (
        <LoadingWrapper>
          <Loading type={"bars"} color={"#625ADF"} />
        </LoadingWrapper>
      ) : (
        <TableWrapper onMouseEnter={handleMouseEnter}>
          {!close && !cookieAvailable && (
            <div className="drag-warning">
              <Image src="/icons/drag.svg" alt="Icon" width={20} height={20} />
              Drag the table horizontally or vertically to see origin and
              destination details
              <Image
                className="cursor-pointer"
                src="/icons/heat_cancel.svg"
                alt="Icon"
                width={20}
                height={20}
                onClick={handleClose}
              />
            </div>
          )}
          <ReactEcharts
            style={{
              height: "920px",
              width: "100%",
            }}
            option={dummy5}
            notMerge={true}
            onEvents={{
              click: handleChartClick,
            }}
          />
        </TableWrapper>
      )}
    </>
  );
};
