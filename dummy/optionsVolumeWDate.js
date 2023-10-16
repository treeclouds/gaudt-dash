import moment from "moment/moment"

export const options = (date1, date2) => {
  return {
    legend: {
      show: false,
      data: ["bustruck", "car", "motorcycle"],
      selected: {
        bustruck: true,
        car: true,
        motorcycle: true,
      },
    },
    radius: [20, 10],
    tooltip: {
      trigger: "axis",
      formatter: (tes) => {
        let getdata = {}
        tes.map((data) => {
          data.seriesName.split("_")[1]
            ? (getdata.compared += ` <Image src='/icons/${
                data.seriesName.split("_")[0] == "bustruck"
                  ? "circlepurpledashed.svg"
                  : data.seriesName.split("_")[0] == "car"
                  ? "circlebluedashed.svg"
                  : "circleyellowdashed.svg"
              }' width={15} height={15}/> ${data.seriesName.split("_")[0]}: <b>${
                data.value
              }</b> <br />`)
            : (getdata.based += `<Image src='/icons/${
                data.seriesName == "bustruck"
                  ? "circlepurple.svg"
                  : data.seriesName == "car"
                  ? "circleblue.svg"
                  : "circleyellow.svg"
              }' width={15} height={15}/> ${data.seriesName}: <b>${
                data.value
              }</b> <br />`)
        })
        return `<div className = "p-2">
          ${tes[0].axisValue.split(";")[0].includes("D")
              ? "Day "+tes[0].axisValue.split(";")[0].substring(1)
              : tes[0].axisValue.split(";")[0]}<br/>
          <b>Selected <span style="font-weight: 400;">
          (${tes[0].axisValue.split(";")[0].includes("D") 
            ? moment(tes[0].axisValue.split(";")[1]).format("DD MMM YYYY") 
            : tes[0].axisValue.split(";")[0]})
          </span> : </b><br/>${getdata.based.replace("undefined", "")}${
          getdata.compared
            ? `<b>Compared <span style="font-weight: 400;">
                (${tes[0].axisValue.split(";")[0].includes("D") 
                  ? moment(tes[0].axisValue.split(";")[2]).format("DD MMM YYYY") 
                  : tes[0].axisValue.split(";")[0]})
              </span> : </b><br/>${getdata.compared.replace("undefined", "")}`
            : ""
        } </div>`
      },
    },
    xAxis: {
      axisLabel: {
        formatter: (value) => {
          return (value.split(";")[0].includes("D") ? "Day "+value.split(";")[0].substring(1) : value.split(";")[0]);
        },
        showMinLabel: false,
        fontWeight: "bolder",
      },
      type: "category",
      boundaryGap: false,
      // splitLine: { show: true, interval: 0 },
      axisTick: {
        show: false,
      },
      axisLine: {
        show: false,
      },
    },
    yAxis: {
      type: "value",
    },
    series: [
      {
        name: "bustruck",
        type: "line",
  
        smooth: true,
        showSymbol: false,
        lineStyle: {
          normal: {
            color: "#625ADF",
          },
        },
      },
      {
        name: "car",
        type: "line",
        smooth: true,
        showSymbol: false,
        lineStyle: {
          normal: {
            color: "#7ACAF4",
          },
        },
      },
      {
        name: "motorcycle",
        type: "line",
        smooth: true,
        showSymbol: false,
        lineStyle: {
          normal: {
            color: "#FDB022",
          },
        },
      },
    ],
  }
}
