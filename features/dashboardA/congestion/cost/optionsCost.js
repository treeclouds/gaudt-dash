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

export const options = (menu) => {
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
            ? (getdata.compared += `<div><Image src='/icons/${
                data.seriesName.split("_")[0] == "Inbound"
                  ? "circlepurpledashed.svg"
                  : data.seriesName.split("_")[0] == "Outbound"
                  ? "circlebluedashed.svg"
                  : "circleyellowdashed.svg"
              }' width={15} height={15}/> 
              <span class="d-none">${ data.seriesName.split("_")[0] }: </span>
              <b>${menu === "cost" ? `Rp` : ``}${data.value} ${
                menu === "speed" ? `km / h` : ``
              }</b></div>`)
            : (getdata.based += `<div><Image src='/icons/${
                data.seriesName.split("_")[0] == "Inbound"
                  ? "circlepurple.svg"
                  : data.seriesName.split("_")[0] == "Outbound"
                  ? "circleblue.svg"
                  : "circleyellow.svg"
              }' width={15} height={15}/> 
              <span class="d-none">${data.seriesName}: </span> 
              <b>${
                menu === "cost" ? `Rp` : ``
              }${data.value} ${
                menu === "speed" ? `km / h` : ``
              }</b></div>`)
        })
        return `<div className = "p-2">
          <div>
            <p class="mb-2"><b>${tes[0].axisValue}</b></p>
            <p class="mb-1"><b>Selected:</b></p>
          </div>
          <div class="tooltip-item__wrapper">${getdata.based.replace("undefined", "")}</div>
          ${
            getdata.compared
              ? `<div class="mt-2 py-1"><b>Compared:</b></div>
                ${
                  getdata.compared
                    ? `<div class="tooltip-item__wrapper">`+getdata.compared.replace("undefined", "")+`</div>`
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
