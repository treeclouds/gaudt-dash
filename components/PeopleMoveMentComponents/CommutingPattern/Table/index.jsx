import React, { useEffect, useState, useRef } from "react";
import ReactEcharts from "echarts-for-react";
import { getCountHeatMapFunction } from "../../../../api/saga";
import { TableWrapper, LoadingWrapper } from "./element";
import UniversalCookie from "universal-cookie";
import Image from "next/image";
import Loading from "react-loading";


export const Table = ({ transport, setSelectedOrigin, setSelectedDestination, setTotalTrip, allData, locationsData, setIsSearchDestination, setFullData }) => {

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



  useEffect(() => {
    if (transport === "LRT") {
      setXAxisEnd(100);
      setYAxisEnd(100);
    } else if (transport === "TJ") {
      setXAxisEnd(80);
      setYAxisEnd(80);
    } else if (transport === "MRT") {
      setXAxisEnd(80);
      setYAxisEnd(80);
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
        type: "slider",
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
        data: data ,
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
