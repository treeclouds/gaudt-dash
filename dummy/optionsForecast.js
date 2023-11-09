export const data2 = (menu) => {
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
      Inbound: Array.from({ length: 40 }, () =>
        Math.floor(Math.random() * 500)
      ),
      Outbound: Array.from({ length: 40 }, () =>
        Math.floor(Math.random() * 500)
      ),
      Combine: Array.from({ length: 40 }, () =>
        Math.floor(Math.random() * 500)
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
              <span class="d-none">${data.seriesName.split("_")[0]}:</span>
              <b>${data.value} ${
                menu === "speed" ? `km / h` : ``
              }</b></div>`)
            : (getdata.based += `<div><Image src='/icons/${
                data.seriesName.split("_")[0] == "Inbound"
                  ? "circlepurple.svg"
                  : data.seriesName.split("_")[0] == "Outbound"
                  ? "circleblue.svg"
                  : "circleyellow.svg"
              }' width={15} height={15}/> 
              <span class="d-none">${data.seriesName}:</span>
              <b>${
                data.value
              } ${menu === "speed" ? `km / h` : ``}</b></div>`)
        })
        const based = getdata.based
          ? getdata.based.split("<b>")[1].split("</b>")[0]
          : ""
        const compared = getdata.compared.split("<b>")[1].split("</b>")[0]
        return `<div className = "p-2">
        <div>
          <p class="mb-2"><b>${tes[0].axisValue}</b></p>
          ${ getdata.based ? `<p class="mb-1"><b>History:</b></p>` : `` }
        </div>
        ${ getdata.based ? `<div class="tooltip-item__wrapper">`+getdata.based.replace("undefined", "")+`</div>` : `` }
        ${
          compared.split(" ")[0] !== "-"
            ? compared !== based
              ? `<div class="mb-1"><b>Forecast: </b></div>${
                  getdata.compared
                    ? `<div class="tooltip-item__wrapper">`+getdata.compared.replace("undefined", "")+`</div>`
                    : ""
                }`
              : ""
            : ""
        } </div>`
      },
    },
    xAxis: {
      // axisPointer:
      //   middle === undefined
      //     ? {}
      //     : {
      //         value: middle,
      //         snap: true,
      //         lineStyle: {width:5,
      //           color: "#7581BD",
      //           width: 2,
      //         },
      //         label: {
      //           show: true,
      //           backgroundColor: "#7581BD",
      //         },
      //         handle: {
      //           show: true,
      //           color: "#7581BD",
      //         },
      //       },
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
          width: 5,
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
          width: 5,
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
          width: 5,
          normal: {
            color: "#FDB022",
          },
        },
      },
    ],
  }
}
