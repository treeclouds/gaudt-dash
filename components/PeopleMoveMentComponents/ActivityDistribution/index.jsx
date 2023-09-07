import { useState } from "react"
import WeeklyDatePicker from "../../daterange/weekly"
import {
  Body,
  ChartsContainer,
  Container,
  Content,
  DistributionContent,
  Divider,
  Filter,
  FilterComponent,
  Header,
  PesonaContainer,
} from "./element"
import Image from "next/image"
import CardChart from "../../CardChart"
import { DropDown } from "../../inputs/dropdown"
import { useEffect } from "react"
import {
  getActivityDiagram,
  getClusterDistribution,
  getPersonaGroups,
  getTripChain,
  getTripPurpose,
} from "./getAPI"

const dummyOption1 = {
  legend: {
    data: ["Inbound", "Outbound", "Combine"],
  },
  xAxis: {},
  yAxis: {},
  series: [
    {
      name: "Outbound",
      symbolSize: 20,
      data: [
        [10.0, 8.04],
        [8.07, 6.95],
        [13.0, 7.58],
        [9.05, 8.81],
        [11.0, 8.33],
        [14.0, 7.66],
        [13.4, 6.81],
        [10.0, 6.33],
        [14.0, 8.96],
        [12.5, 6.82],
        [9.15, 7.2],
        [11.5, 7.2],
        [3.03, 4.23],
        [12.2, 7.83],
        [2.02, 4.47],
        [1.05, 3.33],
        [4.05, 4.96],
        [6.03, 7.24],
        [12.0, 6.26],
        [12.0, 8.84],
        [7.08, 5.82],
        [5.02, 5.68],
      ],
      type: "scatter",
    },
    {
      name: "Inbound",
      symbolSize: 20,
      data: [
        [20.0, 8.04],
        [8.07, 6.95],
        [23.0, 7.58],
        [9.05, 8.81],
        [21.0, 8.33],
        [24.0, 7.66],
        [23.4, 6.81],
        [20.0, 6.33],
        [24.0, 8.96],
        [22.5, 6.82],
        [9.15, 7.2],
        [21.5, 7.2],
        [3.03, 4.23],
        [22.2, 7.83],
        [2.02, 4.47],
        [2.05, 3.33],
        [4.05, 4.96],
        [6.03, 7.24],
        [22.0, 6.26],
        [22.0, 8.84],
        [7.08, 5.82],
        [5.02, 5.68],
      ],
      type: "scatter",
    },
    {
      name: "Combine",
      symbolSize: 20,
      data: [
        [30.0, 8.04],
        [8.07, 6.95],
        [33.0, 7.58],
        [9.05, 8.81],
        [31.0, 8.33],
        [34.0, 7.66],
        [33.4, 6.81],
        [30.0, 6.33],
        [34.0, 8.96],
        [32.5, 6.82],
        [9.15, 7.2],
        [31.5, 7.2],
        [3.03, 4.23],
        [32.2, 7.83],
        [3.02, 4.47],
        [3.05, 3.33],
        [4.05, 4.96],
        [6.03, 7.24],
        [32.0, 6.26],
        [32.0, 8.84],
        [7.08, 5.82],
        [5.02, 5.68],
      ],
      type: "scatter",
    },
  ],
}

const dummyOption2 = {
  // color: ['#3398DB', '#5528DB', '#ff00DB', '#3300DB', '#de3423'],

  yAxis: [
    {
      type: "category",
      data: [
        "Cluster 1",
        "Cluster 2",
        "Cluster 3",
        "Cluster 4",
        "Cluster 5",
        "Cluster 6",
      ].reverse(),
    },
  ],
  legend: {
    data: [
      "Cluster 1",
      "Cluster 2",
      "Cluster 3",
      "Cluster 4",
      "Cluster 5",
      "Cluster 6",
    ],
  },
  xAxis: [
    {
      type: "value",
    },
  ],
  series: [
    {
      name: "Cluster 6",
      type: "bar",
      stack: "stack",
      data: [10, , , , , "-", "-"],
    },
    {
      name: "Cluster 5",
      type: "bar",
      stack: "stack",
      data: [, 22, , , , "-", "-"],
    },
    {
      name: "Cluster 4",
      type: "bar",
      stack: "stack",
      data: [, , 35, , , "-", "-"],
    },
    {
      name: "Cluster 3",
      type: "bar",
      stack: "stack",
      data: [, , , 70, , "-", "-"],
    },
    {
      name: "Cluster 2",
      type: "bar",
      stack: "stack",
      data: [, , , , 155, "-", "-"],
    },
    {
      name: "Cluster 1",
      type: "bar",
      stack: "stack",
      data: [, , , , , 40, ,],
    },
  ],
}

const dummyOption3 = {
  yAxis: {
    type: "category",
    data: [
      "Office",
      "Transit",
      "Sport",
      "Travel",
      "Education",
      "Leisure",
      "Eat",
      "Work",
      "Shop",
    ],
  },
  xAxis: {
    type: "value",
    boundaryGap: [0, 0.01],
  },
  series: [
    {
      data: [100, 230, 300, 370, 410, 460, 500, 680, 700],
      type: "bar",
      showBackground: true,
      backgroundStyle: {
        color: "rgba(180, 180, 180, 0.2)",
      },
    },
  ],
}

const dummyOption4 = {
  tooltip: {
    trigger: "item",
  },
  series: [
    {
      name: "Access From",
      type: "pie",
      radius: ["40%", "70%"],
      // center: ['50%', '70%'],
      // adjust the start angle
      // startAngle: 180,
      labelLine: {
        show: false,
      },
      label: {
        // show: false,
        position: "inner",
        // fontSize: 10
        color: "white",
      },
      data: [
        { value: 1048, name: "Search Engine" },
        { value: 735, name: "Direct" },
        { value: 580, name: "Email" },
        { value: 484, name: "Union Ads" },
        { value: 300, name: "Video Ads" },
        {
          // make an record to fill the bottom 50%
          value: 300,
          itemStyle: {
            // stop the chart from rendering this piece
            color: "none",
            decal: {
              symbol: "none",
            },
          },
          label: {
            show: false,
          },
        },
      ],
    },
    {
      name: "Access From 2",
      type: "pie",
      radius: [0, "40%"],
      // center: ['50%', '70%'],
      // adjust the start angle
      // startAngle: 180,
      labelLine: {
        show: false,
      },
      label: {
        // show: false,
        position: "inner",
        color: "white",
      },
      data: [
        { value: 1048, name: "Search Engine" },
        { value: 735, name: "Direct" },
        { value: 580, name: "Email" },
        { value: 484, name: "Union Ads" },
        { value: 300, name: "Video Ads" },
      ],
    },
  ],
}

const dummyOption5 = {
  series: {
    type: "sankey",
    layout: "none",
    emphasis: {
      focus: "adjacency",
    },
    data: [
      {
        name: "a",
      },
      {
        name: "b",
      },
      {
        name: "a1",
      },
      {
        name: "a2",
      },
      {
        name: "b1",
      },
      {
        name: "c",
      },
    ],
    links: [
      {
        source: "a",
        target: "a1",
        value: 5,
      },
      {
        source: "a",
        target: "a2",
        value: 3,
      },
      {
        source: "b",
        target: "b1",
        value: 8,
      },
      {
        source: "a",
        target: "b1",
        value: 3,
      },
      {
        source: "b1",
        target: "a1",
        value: 1,
      },
      {
        source: "b1",
        target: "c",
        value: 2,
      },
    ],
  },
}

const listCluster = ["Cluster 1", "Cluster 2", "Cluster 3"]
const ActivityDistribution = () => {
  const [selectedWeekly, setSelectedWeekly] = useState()
  const [cluster, setCluster] = useState("Cluster 1")
  const [clusterData, setClusterData] = useState()
  const [personaData, setPersonaData] = useState()
  const [tripData, setTripData] = useState()
  const [sunburst, setSunburst] = useState()
  const [sankeyData, setSankeyData] = useState()

  function createObjects(names, values) {
    const objectsArray = []
    for (let i = 0; i < names.length; i++) {
      const objectPair = names[i].map((name, index) => ({
        name,
        value: values[i][index],
      }))
      objectsArray.push(objectPair)
    }
    return objectsArray
  }

  useEffect(() => {
    async function getCluster() {
      try {
        const data = await getClusterDistribution()
        const newData = data.source.slice(1, data.source.length)
        const clusters = newData
          .map((a) => a[2])
          .filter((value, index, self) => {
            return self.indexOf(value) === index
          })
        const getData = clusters.map((a) => {
          const b = newData.filter((c) => c[2] == a).map((d) => d[1])
          return {
            name: "C" + (a + 1).toString(),
            symbolSize: 5,
            data: b,
            type: "scatter",
          }
        })
        // console.log("getdata", getData)
        setClusterData({
          color: [
            "#625ADF",
            "#7ACAF4",
            "#FEC84B",
            "#F79009",
            "#32D583",
            "#388EBC",
            "#FDA29B",
            "#039855",
            "#912018",
          ],
          xAxis: {},
          yAxis: {},
          legend: {
            data: clusters.map((a) => `C${a + 1}`),
          },
          series: getData,
        })
      } catch (error) {
        console.log(error)
      }
    }
    async function getPersona() {
      try {
        const data = await getPersonaGroups()
        // const newData =  data.source.slice(1,data.source.length)
        const newData = data.source.slice(1, data.source.length)

        setPersonaData({
          color: [
            "#625ADF",
            "#7ACAF4",
            "#FEC84B",
            "#F79009",
            "#32D583",
            "#388EBC",
            "#FDA29B",
            "#039855",
            "#912018",
          ],
          tooltip: {
            formatter: "<b>{b0}</b><br/>Total: <b>{c0} users</b>",
            trigger: "item",
          },
          legend: {
            icon: "circle",
            data: newData.map((a) => `Cluster ${a[0]}`),
          },
          series: newData.map((a, i) => {
            return {
              name: `Cluster ${a[0]}`,
              type: "bar",
              stack: "stack",
              data: newData
                .map((b, j) => {
                  return j == i ? b[1] : "-"
                })
                .reverse(),
            }
          }),
          yAxis: [
            {
              type: "category",
              data: newData.map((a) => `Cluster ${a[0]}`).reverse(),
              axisLabel: {
                interval: 0,
                rotate: 45,
              },
            },
          ],
          xAxis: [
            {
              type: "value",
            },
          ],
        })
      } catch (error) {
        console.log(error)
      }
    }
    async function getTrip() {
      try {
        const data = await getTripPurpose()
        // const newData = data.source.slice(1, data.source.length)
        const newData = data.source.slice(1, 10)
        setTripData({
          color: ["#625ADF"],
          tooltip: {
            formatter: "<b>{b0}</b><br/>Total: <b>{c0} users</b>",
            trigger: "item",
          },
          yAxis: {
            axisLabel: {
              interval: 0,
              rotate: 60,
              fontSize: 10,
            },
            data: newData.map((a) => a[0]),
            type: "category",
          },
          xAxis: { type: "value" },
          series: [
            {
              data: newData.map((a) => a[1]),
              type: "bar",
            },
          ],
        })
      } catch (error) {
        console.log(error)
      }
    }
    async function getDiagram() {
      try {
        const data = await getActivityDiagram()
        // console.log(data.dataset.source)
        const setdata = data.dataset.source.map((a) => {
          return {
            name: a.name.slice(0, 5) + "..",
            children: a.children.map((b) => {
              return {
                name: b.name.slice(0, 5) + "..",
                children: b.children.map((c) => {
                  return {
                    name: c.name.slice(0, 5) + "..",
                    [c.value ? "value" : "children"]: c.value
                      ? c.value
                      : c.children.map((d) => {
                          return {
                            name: d.name.slice(0, 5) + "..",
                            value: d.value,
                          }
                        }),
                  }
                }),
              }
            }),
          }
        })
        setSunburst({
          tooltip: {
            trigger: "item",
            formatter: "<b>{b0}</b><br/><br/>Total: <b>{c0} users</b>",
          },
          color: ["#3398DB", "#5528DB", "#ff00DB"],

          series: {
            type: "sunburst",
            // emphasis: {
            //     focus: 'ancestor'
            // },
            data: data.dataset.source,
            emphasis: {
              label: {
                formatter: "{b}",
              },
            },
            radius: [0, "90%"],
            label: {
              textBorderColor: "black",
              textBorderWidth: 2,
              fontSize: 10,
              rotate: "radial",
              color: "white",
              formatter: (a) => {
                console.log(a)
                return a.value > 500 ? a.name.slice(0, 4) + ".." : " "
              },
            },
          },
        })
      } catch (error) {
        console.log(error)
      }
    }
    async function getSankey() {
      try {
        const data = await getTripChain()
        // console.log(data)
        setSankeyData({
          tooltip: {
            trigger: "item",
            formatter: "<b>{b0}</b><br/><br/>Total: <b>{c0} Users</b>",
          },
          series: {
            type: "sankey",
            layout: "none",
            emphasis: {
              focus: "adjacency",
            },
            data: data.nodes,
            links: data.links,
          },
        })
      } catch (error) {
        console.log(error)
      }
    }

    getSankey()
    getDiagram()
    getTrip()
    getPersona()
    getCluster()
  }, [])

  return (
    <Container>
      <FilterComponent>
        <Filter>
          <div className="t14-medium">Layer</div>
          <div style={{ position: "relative" }}>
            <WeeklyDatePicker
              value={selectedWeekly}
              setValue={setSelectedWeekly}
            />
          </div>
        </Filter>
      </FilterComponent>
      <Body>
        <DistributionContent>
          <Header>
            <div className="t18-bold">People Distribution</div>
            <Image
              alt="/icons/options.svg"
              src={"/icons/options.svg"}
              width={20}
              height={20}
              style={{ cursor: "pointer" }}
            />
          </Header>
          <div className="t14-regular">Last Update 11:53 AM, 24 Apr 2023</div>
        </DistributionContent>
        <ChartsContainer>
          {clusterData ? (
            <CardChart
              title="Cluster Distribution"
              // icon={"/icons/reportIcon.svg"}
              option={clusterData}
            />
          ) : (
            <></>
          )}
          {personaData ? (
            <CardChart title="Persona" option={personaData} />
          ) : (
            <></>
          )}
          {tripData ? (
            <CardChart title="Trip Purpose" option={tripData} />
          ) : (
            <></>
          )}
        </ChartsContainer>
        <Divider />
        <Content>
          <div className="t14-medium">Select Persona</div>
          <div style={{ width: "320px", height: "48px" }}>
            <DropDown
              name={cluster}
              items={listCluster}
              setValue={setCluster}
            />
          </div>
          <div style={{ display: "flex", gap: 20 }}>
            <PesonaContainer>
              <span style={{ fontWeight: "bolder", fontSize: 16 }}>
                Cluster 1 Persona
              </span>
              <br />
              <br />
              Living in a fast-paced and dynamic city, young professionals
              exhibit resilience and adaptability with value personal well-being
              and actively engage in activities outside of work, such as
              fitness, hobbies, and socializing with friends and family.
              <br />
              <br />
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
              <span
                style={{
                  fontWeight: "bolder",
                  fontSize: 16,
                  alignItems: "center",
                  display: "flex",
                  gap: 5,
                }}
              >
                25 - 30 Years Old
              </span>
              <br />
              <div
                style={{
                  borderTop: "2px dashed #D0D5DD",
                  width: "100%",
                  marginBottom: 20,
                }}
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
                Income
              </span>
              <span
                style={{
                  fontWeight: "bolder",
                  fontSize: 16,
                  alignItems: "center",
                  display: "flex",
                  gap: 5,
                }}
              >
                Rp8.000.000 - Rp15.000.000{" "}
                <span style={{ fontWeight: "normal", fontSize: 14 }}>
                  / Month
                </span>
              </span>
              <br />
              <div
                style={{
                  borderTop: "2px dashed #D0D5DD",
                  width: "100%",
                  marginBottom: 20,
                }}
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
                Gender
              </span>
              <span
                style={{
                  fontWeight: "bolder",
                  fontSize: 16,
                  alignItems: "center",
                  display: "flex",
                  gap: 5,
                }}
              >
                40%
                <span style={{ fontWeight: "normal", fontSize: 14 }}>Male</span>
              </span>{" "}
              <span
                style={{
                  fontWeight: "bolder",
                  fontSize: 16,
                  alignItems: "center",
                  display: "flex",
                  gap: 5,
                }}
              >
                60%
                <span style={{ fontWeight: "normal", fontSize: 14 }}>
                  Female
                </span>
              </span>
            </PesonaContainer>
            <PesonaContainer>
              <div style={{ display: "flex" }}>
                <div style={{ width: "40%" }}>
                  <span style={{ fontWeight: "bolder", fontSize: 16 }}>
                    Activity Diagram
                  </span>
                  <br />
                  <br />
                  Living in a fast-paced and dynamic city, young professionals
                  exhibit resilience and adaptability with value personal
                  well-being and actively engage in activities outside of work,
                  such as fitness, hobbies, and socializing with friends and
                  family.
                </div>
                <div
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  {sunburst ? (
                    <CardChart height={400} option={sunburst} />
                  ) : (
                    <></>
                  )}
                </div>
              </div>
            </PesonaContainer>
          </div>
        </Content>
        <Divider />
        <Content>
          <span style={{ fontWeight: "bolder", fontSize: 16 }}>
            Trip Chaining
          </span>
          <div style={{ width: "100%" }}>
            {sankeyData ? <CardChart option={sankeyData} /> : <></>}
          </div>
        </Content>
      </Body>
    </Container>
  )
}

export default ActivityDistribution
