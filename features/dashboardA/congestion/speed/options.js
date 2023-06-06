export const getData = () => {
  const data = fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then((response) => response.json())
    .then((json) => {
      json
    })
  return data
}

export const data1 = {
  xAxis: [, , "6 AM", "10 AM", "2 PM", "6 PM", "12 AM"],
  yAxis: {
    Inbound: Array.from({ length: 7 }, () => Math.floor(Math.random() * 500)),
    Outbound: Array.from({ length: 7 }, () => Math.floor(Math.random() * 500)),
    Combine: Array.from({ length: 7 }, () => Math.floor(Math.random() * 500)),
  },
}

export const data2 = () => {
  const data = {
    xAxis: [
      new Date(new Date().getTime() - 1 * 60 * 60 * 1000).getHours(),
      new Date(new Date().getTime() - 2 * 60 * 60 * 1000).getHours(),
      new Date(new Date().getTime() - 3 * 60 * 60 * 1000).getHours(),
      new Date(new Date().getTime() - 4 * 60 * 60 * 1000).getHours(),
      new Date(new Date().getTime() - 5 * 60 * 60 * 1000).getHours(),
      new Date(new Date().getTime() - 6 * 60 * 60 * 1000).getHours(),
    ],
    yAxis: {
      Inbound: Array.from({ length: 7 }, () => Math.floor(Math.random() * 500)),
      Outbound: Array.from({ length: 7 }, () =>
        Math.floor(Math.random() * 500)
      ),
      Combine: Array.from({ length: 7 }, () => Math.floor(Math.random() * 500)),
    },
  }
  return data
}

export const options = {
  legend: {
    show: false,
    data: ["Inbound", "Outbound", "Combine"],
    selected: {
      Inbound: true,
      Outbound: true,
      Combine: true,
    },
  },
  radius: [20, 10],
  tooltip: {
    trigger: "axis",
    formatter: (tes, tes2) => {
      let getdata = {}
      tes.map((data) => {
        data.seriesName.split("_")[1]
          ? (getdata.compared += ` <Image src='/icons/${
              data.seriesName.split("_")[0] == "Inbound"
                ? "circlepurpledashed.svg"
                : data.seriesName.split("_")[0] == "Outbound"
                ? "circlebluedashed.svg"
                : "circleyellowdashed.svg"
            }' width={15} height={15}/> ${data.seriesName.split("_")[0]}: <b>${
              data.value
            }</b> <br />`)
          : (getdata.based += `<Image src='/icons/${
              data.seriesName.split("_")[0] == "Inbound"
                ? "circlepurple.svg"
                : data.seriesName.split("_")[0] == "Outbound"
                ? "circleblue.svg"
                : "circleyellow.svg"
            }' width={15} height={15}/> ${data.seriesName}: <b>${
              data.value
            }</b> <br />`)
      })
      return `<div className = "p-2">${
        tes[0].axisValue
      }<br/><b>Selected: </b><br/>${getdata.based.replace("undefined", "")}${
        getdata.compared
          ? `<b>Compared: </b><br/>${getdata.compared.replace("undefined", "")}`
          : ""
      } </div>`
    },
  },
  xAxis: {
    type: "category",
    boundaryGap: false,
    splitLine: { show: true, interval: 0 },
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
      name: "Inbound",
      type: "line",

      smooth: true,
      showSymbol: false,
      areaStyle: { opacity: 0.3, color: "#625ADF" },
      lineStyle: {
        normal: {
          color: "#625ADF",
        },
      },
    },
    {
      name: "Outbound",
      type: "line",
      smooth: true,
      showSymbol: false,
      areaStyle: { opacity: 0.3, color: "#7ACAF4" },
      lineStyle: {
        normal: {
          color: "#7ACAF4",
        },
      },
    },
    {
      name: "Combine",
      type: "line",
      smooth: true,
      showSymbol: false,
      areaStyle: { opacity: 0.3, color: "#FDB022" },
      lineStyle: {
        normal: {
          color: "#FDB022",
        },
      },
    },
  ],
}
