import React, { useEffect, useState } from "react"
import ReactEcharts from "echarts-for-react"

export const Charting = ({
  day1,
  getData1,
  compared,
  day2,
  getData2,
  layer1,
  layer2,
}) => {
  console.log(day1, getData1, day2, day2, getData2, layer1, layer2)
  const [options1, setOptions1] = useState()
  const [options2, setOptions2] = useState()
  useEffect(() => {
    const getSeries = []
    const line1 = {
      name: day1,
      type: "line",
      data: getData1 ? getData1.yAxis1 : ["null"],
      showSymbol: false,

      smooth: true,
      lineStyle: {
        normal: {
          // color: "#625ADF",
        },
      },
    }
    const line2 = {
      name: day2,
      type: "line",
      data: getData1 ? getData1.yAxis1 : ["null"],
      showSymbol: false,

      smooth: true,
      lineStyle: {
        normal: {
          type: "dashed",

          // color: "#625ADF",
        },
      },
    }

    const line3 = {
      name: layer1,
      type: "line",
      data: getData1 ? getData1.yAxis1 : ["null"],
      showSymbol: false,

      smooth: true,
      lineStyle: {
        normal: {
          // color: "#525ADF",
        },
      },
    }
    const line4 = {
      name: layer2,
      type: "line",
      data: getData2 ? getData2.yAxis1 : ["null"],
      showSymbol: false,

      smooth: true,
      lineStyle: {
        normal: {
          // color: "#525ADF",
        },
      },
    }
    if (layer2) {
      if (day2.length > 0) {
      } else {
        getSeries.push(line3)
        getSeries.push(line4)
      }
    } else {
      setOptions2()
      if (day2.length > 0) {
        getSeries.push(line1)
        getSeries.push(line2)
      } else {
        console.log("tak")
        getSeries.push(line1)
        console.log(getSeries)
      }
    }
    const getLegend = [
      layer2
        ? day2
          ? [layer1, layer1 + " dashed", layer2, layer2 + " dashed"]
          : [layer1, layer2]
        : day2
        ? [day1, day2]
        : [day1],
    ]

    const data = {
      tooltip: {
        trigger: "axis",
      },
      legend: {
        data: getLegend[0],
        // show: false,
      },
      grid: {
        left: "3%",
        right: "4%",
        bottom: "3%",
        containLabel: true,
      },
      toolbox: {
        feature: {
          saveAsImage: {},
        },
      },
      xAxis: {
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          showMinLabel: false,
          fontWeight: "bolder",
        },
        type: "category",
        boundaryGap: false,
        data: getData1 ? getData1.xAxis : ["null"],
      },
      yAxis: {
        type: "value",
      },
      series: getSeries,
    }

    layer2 ? setOptions2(data) : setOptions1(data)
  }, [layer1, layer2, getData1, getData2, day2, day1, day2])

  return (
    <>
      {getData1 ? (
        <ReactEcharts
          notMerge={true}
          option={options2 ? options2 : options1}
          style={{ height: "100%" }}
        />
      ) : (
        <></>
      )}
    </>
  )
}
