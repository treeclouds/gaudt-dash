import Image from "next/image"

export const data1 = {
  xAxis: ["2 AM", "6 AM", "10 AM", "2 PM", "6 PM", "12 AM"],
  yAxis: {
    Inbound: Array.from({ length: 7 }, () => Math.floor(Math.random() * 500)),
    Outbound: Array.from({ length: 7 }, () => Math.floor(Math.random() * 500)),
    Combine: Array.from({ length: 7 }, () => Math.floor(Math.random() * 500)),
  },
}
export const data2 = {
  xAxis: ["2 AM", "6 AM", "10 AM", "2 PM", "6 PM", "12 AM"],
  yAxis: {
    Inbound: Array.from({ length: 7 }, () => Math.floor(Math.random() * 500)),
    Outbound: Array.from({ length: 7 }, () => Math.floor(Math.random() * 500)),
    Combine: Array.from({ length: 7 }, () => Math.floor(Math.random() * 500)),
  },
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
          ? (getdata.compared += ` <Image src='/icons/upgreen.svg' width={15} height={15}/> ${
              data.seriesName.split("_")[0]
            }: <b>${data.value}</b> <br />`)
          : (getdata.based += `<Image src='/icons/upgreen.svg' width={15} height={15}/> ${data.seriesName}: <b>${data.value}</b> <br />`)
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
  },
  yAxis: {
    type: "value",
  },
  series: [
    {
      name: "Inbound",
      type: "line",
      smooth: true,
    },
    {
      name: "Outbound",
      type: "line",
      smooth: true,
    },
    {
      name: "Combine",
      type: "line",
      smooth: true,
    },
  ],
}
