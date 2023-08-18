export const TransferFlowMedian = {
  xAxis: {
    type: "category",
    data: [
      "Train Station",
      "Bus Station",
      "MRT Station",
      "LRT Station",
      "Harbour",
      "Airport",
    ],
    axisLine: {
      show: false,
    },
    axisTick: {
      show: false,
    },
  },
  yAxis: {
    type: "value",
  },
  series: [
    {
      data: [
        {
          value: 120,
          itemStyle: {
            color: "#625ADF",
            barBorderRadius: [10, 10, 0, 0],
          },
        },
        {
          value: 200,
          itemStyle: {
            color: "#7ACAF4",
            barBorderRadius: [10, 10, 0, 0],
          },
        },
        {
          value: 200,
          itemStyle: {
            color: "#FEC84B",
            barBorderRadius: [10, 10, 0, 0],
          },
        },
        {
          value: 200,
          itemStyle: {
            color: "#F79009",
            barBorderRadius: [10, 10, 0, 0],
          },
        },
        {
          value: 200,
          itemStyle: {
            color: "#32D583",
            barBorderRadius: [10, 10, 0, 0],
          },
        },
        {
          value: 200,
          itemStyle: {
            color: "#388EBC",
            barBorderRadius: [10, 10, 0, 0],
          },
        },
      ],
      type: "bar",
    },
  ],
}

export const TransferFlowBreakdown = {
  xAxis: {
    type: "category",
    data: [
      "Manggarai ",
      "Manggarai ",
      "Manggarai ",
      "Manggarai ",
      "Manggarai ",
      "Manggarai ",
    ],
    axisLine: {
      show: false,
    },
    axisTick: {
      show: false,
    },
  },
  yAxis: {
    type: "value",
  },
  series: [
    {
      data: [
        {
          value: 120,
          itemStyle: {
            color: "#625ADF",
            barBorderRadius: [10, 10, 0, 0],
          },
        },
        {
          value: 200,
          itemStyle: {
            color: "#625ADF",
            barBorderRadius: [10, 10, 0, 0],
          },
        },
        {
          value: 200,
          itemStyle: {
            color: "#625ADF",
            barBorderRadius: [10, 10, 0, 0],
          },
        },
        {
          value: 200,
          itemStyle: {
            color: "#625ADF",
            barBorderRadius: [10, 10, 0, 0],
          },
        },
        {
          value: 200,
          itemStyle: {
            color: "#625ADF",
            barBorderRadius: [10, 10, 0, 0],
          },
        },
        {
          value: 200,
          itemStyle: {
            color: "#625ADF",
            barBorderRadius: [10, 10, 0, 0],
          },
        },
      ],
      type: "bar",
    },
  ],
}

export const listTranferFlowBreakdown = [
  "Train Station",
  "Bus Station",
  "MRT Station",
]
export const listTranferFlowBreakdownSt = ["Manggarai St", "Depok St"]
export const listTranferFlowAscDsc = ["Highest-Lowest", "Lowest-Highest"]
