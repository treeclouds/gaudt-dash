export const getData = () => {
  const data = fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then((response) => response.json())
    .then((json) => {
      json
    })
  return data
}

export const data1 = {
  xAxis: [, , "6 AM", "10 AM", "2 PM", "6 PM", "12 AM", "13 AM"],
  yAxis: {
    Inbound: Array.from({ length: 8 }, () => Math.floor(Math.random() * 500)),
    Outbound: Array.from({ length: 8 }, () => Math.floor(Math.random() * 500)),
    Combine: Array.from({ length: 8 }, () => Math.floor(Math.random() * 500)),
  },
}

export const data2 = (length) => {
  var hours = []
  for (var hour = 1; hour <= 12; hour++) {
    hours.push(hour + " AM")
  }

  for (var hour = 1; hour <= 12; hour++) {
    hours.push(hour + " PM")
  }
  const array = []

  for (let i = 1; i <= 40; i++) {
    const str = `${i} kph`
    array.push(str)
  }

  const data = {
    xAxis: array,
    yAxis: {
      Inbound: Array.from({ length: length ? length : 40 }, () =>
        Math.floor(Math.random() * (40 - 30) + 30)
      ),
      Outbound: Array.from({ length: length ? length : 40 }, () =>
        Math.floor(Math.random() * (40 - 30) + 30)
      ),
      Combine: Array.from({ length: length ? length : 40 }, () =>
        Math.floor(Math.random() * (40 - 30) + 30)
      ),
    },
  }
  return data
}

export const options = (menu, date1, date2) => {
  return {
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
              }' width={15} height={15}/> ${
                data.seriesName.split("_")[0]
              }: <b>${menu === "cost" ? `Rp` : ``}${data.value} ${
                menu === "speed" ? `km / hours` : ``
              }</b> <br />`)
            : (getdata.based += `<Image src='/icons/${
                data.seriesName.split("_")[0] == "Inbound"
                  ? "circlepurple.svg"
                  : data.seriesName.split("_")[0] == "Outbound"
                  ? "circleblue.svg"
                  : "circleyellow.svg"
              }' width={15} height={15}/> ${data.seriesName}: <b>${
                menu === "cost" ? `Rp` : ``
              }${data.value} ${
                menu === "speed" ? `km / hours` : ``
              }</b> <br />`)
        })
        return `<div className = "p-2"><b>${tes[0].axisValue.includes("D") ? "Day "+tes[0].axisValue.substring(1) : tes[0].axisValue}<br/>
        Selected <span style="font-weight: 400;">(${date1})</span> : </b><br/>${
          getdata.based ? getdata.based.replace("undefined", "") : ""
        }${
          getdata.compared
            ? `<b>Compared: <span style="font-weight: 400;">(${date2})</span></b><br/>${
                getdata.compared
                  ? getdata.compared.replace("undefined", "")
                  : ""
              }`
            : ""
        } </div>`
      },
    },
    xAxis: {
      axisLabel: {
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
        name: "Inbound",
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
        name: "Outbound",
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
        name: "Combine",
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
