import React, { useState } from "react"
import { Container, Filter, FilterComponent, ScrollParent } from "./element"
import WeeklyDatePicker from "../../daterange/weekly"
import Image from "next/image"
import ReactEcharts from "echarts-for-react"
import { Table } from "./Table"
import PeopleMovement from "./Map"


const dummy1 = {
  legend: { data: ["line1", "line2"], icon: "circle" },
  xAxis: {
    type: "category",
    data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
  yAxis: {
    type: "value",
  },
  series: [
    {
      name: "line1",
      data: [820, 932, 901, 934, 1290, 1330, 1320],
      type: "line",
      smooth: true,
      showSymbol: false,
    },
    {
      name: "line2",
      data: [723, 131, 503, 335, 1289, 340, 310],
      type: "line",
      smooth: true,
      showSymbol: false,
    },
  ],
}

const dummy2 = {
  xAxis: {
    type: "category",
    data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
  yAxis: {
    type: "value",
  },
  series: [
    {
      data: [120, 200, 150, 80, 70, 110, 130],
      type: "bar",
      itemStyle: {
        color: "#625ADF",
        barBorderRadius: [3, 3, 0, 0],
      },
    },
  ],
}

const dummy3 = {
  xAxis: {
    type: "value",
    data: [1, 2, 3, 4, 5, 6, 7],
  },
  yAxis: {
    type: "value",
  },
  series: [
    {
      data: [120, 200, 150, 80, 70, 110, 130],
      type: "bar",
      itemStyle: {
        color: "#7ACAF4",
        barBorderRadius: [3, 3, 0, 0],
      },
    },
  ],
}

const data = [
  { value: 1048, name: "Search Engine" },
  { value: 735, name: "Direct" },
  { value: 580, name: "Email" },
  { value: 484, name: "Union Ads" },
]

const dummy4 = {
  tooltip: {
    trigger: "item",
  },
  legend: {
    orient: "vertical",
    bottom: "0%",
    left: "0%",
    icon: "circle",
    formatter: function (name) {
      return `${name}<b>tes</b>`
    },
  },
  grid: {
    bottom: "100%",
  },
  series: [
    {
      label: {
        show: false,
      },
      type: "pie",
      radius: "50%",
      data: [
        {
          value: 1048,
          name: `Search Engine ${(
            (data[0].value /
              data
                .map((a) => a.value)
                .reduce((partialSum, a) => partialSum + a, 0)) *
            100
          ).toFixed(0)}%`,
        },
        {
          value: 735,
          name: `Search Engine ${(
            (data[1].value /
              data
                .map((a) => a.value)
                .reduce((partialSum, a) => partialSum + a, 0)) *
            100
          ).toFixed(0)}%`,
        },
        {
          value: 580,
          name: `Search Engine ${(
            (data[2].value /
              data
                .map((a) => a.value)
                .reduce((partialSum, a) => partialSum + a, 0)) *
            100
          ).toFixed(0)}%`,
        },
        {
          value: 484,
          name: `Search Engine ${(
            (data[3].value /
              data
                .map((a) => a.value)
                .reduce((partialSum, a) => partialSum + a, 0)) *
            100
          ).toFixed(0)}%`,
        },
      ],
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: "rgba(0, 0, 0, 0.5)",
        },
      },
    },
  ],
}

export const CommutingPattern = () => {
  const [selectedWeekly, setSelectedWeekly] = useState()
  const [barStat, setBarStat] = useState(true)
  const [showTable, setShowTable] = useState(true)

  return (
    <Container>
      <div
        style={{
          display: "flex",
        }}
      >
        <div
          style={{
            width: "80%",
            overflowY: "scroll",
          }}
        >
          <FilterComponent>
            <Filter>
              <div className="t14-medium">Layer</div>
              <div style={{ position: "relative" }}>
                <WeeklyDatePicker
                  value={selectedWeekly}
                  setValue={setSelectedWeekly}
                />
              </div>
              <div
                onClick={() => setShowTable(!showTable)}
                style={{
                  width: 152,
                  backgroundColor: "#625ADF",
                  height: 48,
                  borderRadius: 40,
                  fontSize: 16,
                  color: "white",
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {showTable ? "Show as Map" : "Show as Table"}
              </div>
            </Filter>
          </FilterComponent>
          {showTable ? <Table /> : <PeopleMovement />}
        </div>
        <div
          style={{
            width: "20%",
            borderLeft: "1px solid var(--gray-300, #D0D5DD)",
            height: 879,
            padding: 24,
            overflowY: "scroll",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div style={{ fontWeight: 600, fontSize: 18 }}>Summary</div>
            <div>...</div>
          </div>
          <div style={{ marginTop: 20 }}>
            <div style={{ marginBottom: 10, fontWeight: 600, fontSize: 14 }}>
              Origin and Destination
            </div>
            <div
              style={{
                border: "1px solid var(--gray-300, #D0D5DD)",
                borderRadius: 6,
                padding: "16px 14px 16px 14px",
              }}
            >
              <div style={{ marginBottom: 5, fontWeight: 600, fontSize: 12 }}>
                Origin
              </div>
              <div style={{ marginBottom: 5, fontSize: 14 }}>
                Jl. Gatot Subroto No.Kav 40-41
              </div>
              <Image
                src={"icons/arrow.svg"}
                height={24}
                width={17}
                alt={"icons/arrow.svg"}
                style={{ rotate: "90deg", marginBottom: 5 }}
              />
              <div style={{ fontWeight: 600, fontSize: 12, marginBottom: 5 }}>
                Destination
              </div>
              <div style={{ marginBottom: 5, fontSize: 14 }}>
                DKI Jakarta, Jakarta Barat, Kalideres, Kalideres Jalan Bali Raya
              </div>
              <div
                style={{ borderTop: "2px dashed var(--gray-300, #D0D5DD)" }}
              />
              <span
                style={{
                  fontWeight: "bolder",
                  fontSize: 16,
                  color: "#625ADF",
                  alignItems: "center",
                  display: "flex",
                  gap: 5,
                }}
              >
                <Image
                  src={"/icons/circlepurple.svg"}
                  alt={"/icons/circlepurple.svg"}
                  width={16}
                  height={16}
                />
                Age
              </span>
            </div>
          </div>
          <div style={{ marginTop: 20 }}>
            <div style={{ marginBottom: 20, fontWeight: 600, fontSize: 14 }}>
              Peak Travel Time
            </div>
            <ReactEcharts
              style={{
                padding: 0,
                width: "100%",
                display: "flex",
              }}
              option={dummy1}
              notMerge={true}
            />
          </div>
          <div style={{ marginTop: 20 }}>
            <div style={{ marginBottom: 20, fontWeight: 600, fontSize: 14 }}>
              Travel Time Duration
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div
                style={{ cursor: "pointer", margin: "auto" }}
                onClick={() => setBarStat(true)}
              >
                Jakarta
              </div>
              <div
                style={{ cursor: "pointer", margin: "auto" }}
                onClick={() => setBarStat(false)}
              >
                Origin and Destination
              </div>
            </div>
            <ReactEcharts
              style={{
                padding: 0,
                width: "100%",
                display: "flex",
              }}
              option={barStat ? dummy2 : dummy3}
              notMerge={true}
            />
          </div>
          <div style={{ marginTop: 20, position: "relative" }}>
            <div style={{ fontWeight: 600, fontSize: 14 }}>
              Peak Travel Time
            </div>
            <ReactEcharts
              style={{
                marginTop: -120,
                width: "100%",
                height: 400,
              }}
              option={dummy4}
              notMerge={true}
            />
            <div
              style={{
                width: "100%",
                position: "absolute",
                bottom: 100,
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Status</div>
              <div style={{ marginRight: 10 }}>%</div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  )
}
