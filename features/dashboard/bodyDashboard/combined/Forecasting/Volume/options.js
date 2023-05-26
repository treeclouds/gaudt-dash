export const data1 = {
  xAxis: ["2 AM", "6 AM", "10 AM", "2 PM", "6 PM", "12 AM"],
  yAxis: {
    Inbound: Array.from({ length: 7 }, () => Math.floor(Math.random() * 500)),
    Outbound: Array.from({ length: 7 }, () => Math.floor(Math.random() * 500)),
    Combine: Array.from({ length: 7 }, () => Math.floor(Math.random() * 500)),
  },
};

export const options = {
  legend: {
    show: true,
    x: "left",
    y: "top",
    data: ["Inbound", "Outbound", "Combine"],
    // data: ["Inbound", "Outbound", "Combine"],
    selected: {
      Inbound: true,
      Outbound: true,
    },
  },
  radius: [20, 10],
  tooltip: {
    trigger: "axis",
    formatter: (tes, tes2) => {
      return `${tes[0].seriesName} <br/> ${tes[0].value} `;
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
    },
    {
      name: "Outbound",
      type: "line",
    },
    {
      name: "Combine",

      type: "line",
    },
  ],
};
