import { useState } from "react";
import WeeklyDatePicker from "../../daterange/weekly";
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
  StyledSelect,
  CustomTimeWrapper,
} from "./element";
import Image from "next/image";
import CardChart from "../../CardChart";
import { DropDown } from "../../inputs/dropdown";
import { useEffect } from "react";
import {
  getActivityDiagram,
  getClusterDistribution,
  getPersonaGroups,
  getTripChain,
  getTripPurpose,
} from "./getAPI";
import OutsideAlerter from "./Function";
import { DiagramZoom } from "./DiagramZoom";
import DateObject from "react-date-object";
import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import ListItemText from "@mui/material/ListItemText";
import MenuItem from "@mui/material/MenuItem";
import Slider from "@mui/material/Slider";
import { styled } from "@mui/material/styles";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import DropDownCustom from "../../inputs/dropdownCustomTrip";
import Search from "./dropDownSearch";

const listCluster = ["Cluster 1", "Cluster 2", "Cluster 3"];
const ActivityDistribution = () => {
  const defaultValue = [
    new DateObject({ year: 2023, month: 3, day: 1 }), // 1st March 2023
    new DateObject({ year: 2023, month: 3, day: 7 }), // 11th March 2023
  ];
  const [selectedWeekly, setSelectedWeekly] = useState(defaultValue);
  const [cluster, setCluster] = useState();
  const [clusterslist, setClusterslist] = useState();
  const [clusterData, setClusterData] = useState();
  const [personaData, setPersonaData] = useState();
  const [tripData, setTripData] = useState();
  const [sunburst, setSunburst] = useState();
  const [sunburst2, setSunburst2] = useState();
  const [sankeyData, setSankeyData] = useState();
  const [node, setNode] = useState();
  const [personaDesc, setPersonaDesc] = useState();
  const [show, setShow] = useState(false);
  const [showDiagram, setShowDiagram] = useState(false);
  const [time, setTime] = useState(["30 Minutes"]);
  const names = ["15 Minutes", "30 Minutes", "60 Minutes"];
  const [value, setValue] = useState(0.5);
  const [customTimeChecked, setCustomTimeChecked] = useState(false);
  const [custom, setCustom] = useState("All Nodes");
  const [chipData, setChipData] = useState([
    { key: 0, label: "Point of Interest", value: "p" },
    { key: 1, label: "Transportation", value: "t" },
  ]);
  const [applyCustomSelection, setApplyCustomSelection] = useState(false);

  //for search
  const [isOpen, setIsopen] = useState(false);
  const [viewport, setViewport] = useState({
    longitude: 106.82289418760786,
    latitude: -6.191863916599827,
    zoom: 14,
  });
  const [miniReload, setMiniReload] = useState(false);

  function createObjects(names, values) {
    const objectsArray = [];
    for (let i = 0; i < names.length; i++) {
      const objectPair = names[i].map((name, index) => ({
        name,
        value: values[i][index],
      }));
      objectsArray.push(objectPair);
    }
    return objectsArray;
  }

  function getTime() {
    const getTime = selectedWeekly.map((a) => a.format("YYYY-MM-DD HH:mm:ss"));
    return getTime;
  }

  const handleChange = (event) => {
    setTime(event.target.value);
  };

  const handleCustomTimeCheck = (event) => {
    setCustomTimeChecked(event.target.checked);
  };

  const handleChangeSlider = (event, newValue) => {
    setValue(newValue);
  };

  useEffect(() => {
    async function getCluster() {
      try {
        const data = await getClusterDistribution();

        const newData = data.source.slice(1, data.source.length);
        const clusters = newData
          .map((a) => a[2])
          .filter((value, index, self) => {
            return self.indexOf(value) === index;
          });

        const getData = clusters.map((a) => {
          const b = newData.filter((c) => c[2] == a).map((d) => d[1]);
          return {
            name: "Cluster " + a.toString(),
            symbolSize: 5,
            data: b,
            type: "scatter",
          };
        });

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
          grid: {
            left: "0",
            right: "10%",
            top: "5%",
            bottom: "10%",
          },
          xAxis: {
            show: false,
          },
          yAxis: {
            show: false,
          },
          legend: {
            data: clusters.map((a) => `Cluster ${a}`),
            top: "top",
          },
          series: getData,
        });
      } catch (error) {
        console.log(error);
      }
    }
    async function getPersona() {
      try {
        const data = await getPersonaGroups();
        // const newData =  data.source.slice(1,data.source.length)
        const newData = data.source.slice(1, data.source.length);
        setClusterslist(newData.map((a) => "Cluster " + a[0].toString()));
        if (cluster) {
          getDiagram(cluster);
          setPersonaDesc(newData[cluster.split(" ")[1] - 1]);
        } else {
          getDiagram(newData.map((a) => "Cluster " + a[0].toString())[0]);

          setPersonaDesc(newData[0]);
        }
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
          series: newData.map((a, i) => {
            return {
              name: `Cluster${a[0]}`,
              type: "bar",
              stack: "stack",
              data: newData
                .map((b, j) => {
                  return j === i ? b[1] : "-";
                })
                .reverse(),
              label: {
                show: true,
                position: "right",
                formatter: "{c}",
              },
            };
          }),
          grid: {
            left: "0",
            right: "10%",
            top: "5%",
            bottom: "10%",
          },
          yAxis: [
            {
              show: false,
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
        });
      } catch (error) {
        console.log(error);
      }
    }
    async function getTrip() {
      try {
        const data = await getTripPurpose();
        // const newData = data.source.slice(1, data.source.length)
        const data2 = data.source.slice(1).sort((a, b) => a[1] - b[1]);
        const newData = data2.slice(data2.length - 10, data2.length - 1);

        setTripData({
          color: ["#625ADF"],
          tooltip: {
            formatter: "<b>{b0}</b><br/>Total: <b>{c0} users</b>",
            trigger: "item",
          },
          grid: {
            left: "15%",
            right: "10%",
            top: "10%",
            bottom: "10%",
          },
          yAxis: {
            show: true,
            interval: 0,
            fontWeight: "bold",
            textAlign: "left",
            fontSize: 12,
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
        });
      } catch (error) {
        console.log(error);
      }
    }
    async function getDiagram(cluster) {
      try {
        const data = await getActivityDiagram({
          cluster: cluster.split(" ")[1],
        });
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
                          };
                        }),
                  };
                }),
              };
            }),
          };
        });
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
                return a.value > 50 ? a.name.slice(0, 4) + ".." : " ";
              },
            },
          },
        });
        setSunburst2({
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
            },
          },
        });
      } catch (error) {
        console.log(error);
      }
    }
    async function getSankey(time1, time2) {
      try {
        let distance = value * 1000;
        let result = "poi,transport";
        if (custom === "All Nodes") {
          result = "poi,transport";
        } else if (custom === "Transportation Only") {
          result = "transport";
        } else if (custom === "Point of interest only") {
          result = "poi";
        } else if (custom === "Custom") {
          const resultString = chipData?.map((item) => item.value).join(",");
          result = resultString;
        }

        const data = await getTripChain({
          time1,
          time2,
          viewport,
          distance,
          result,
        });

        if (data.nodes.length > 0 && data.links.length > 0) {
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
          });
        } else {
          setSankeyData();
        }
      } catch (error) {
        console.log(error);
      }
    }

    getPersona();
    getCluster();
    getTrip();
    if (selectedWeekly) {
      if (selectedWeekly[0] && selectedWeekly[1]) {
        getSankey(
          selectedWeekly[0].format("YYYY-MM-DD%20HH:mm:ss").toString(),
          selectedWeekly[1].format("YYYY-MM-DD%20HH:mm:ss").toString()
        );
      }
    }
  }, [cluster, selectedWeekly, node, viewport, value, applyCustomSelection]);

  const CustomSlider = styled(Slider)(() => ({
    "& .MuiSlider-rail": {
      backgroundColor: "#EFEEFC",
    },
  }));

  return (
    <Container>
      {showDiagram ? (
        <DiagramZoom
          height={1000}
          option={sunburst2}
          showDiagram={showDiagram}
          setShowDiagram={setShowDiagram}
        />
      ) : (
        <>
          {" "}
          <FilterComponent>
            <Filter>
              <div className="t14-medium">Layer</div>
              <div style={{ position: "relative" }}>
                <WeeklyDatePicker
                  defaultValue={defaultValue}
                  value={selectedWeekly}
                  setValue={setSelectedWeekly}
                  handleApply={getTime}
                  rangeOneWeek={false}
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
                  className="hidden"
                />
              </Header>
              <div className="t14-regular">
                Last Update 11:53 AM, 24 Apr 2023
              </div>
            </DistributionContent>
            <ChartsContainer>
              {clusterData ? (
                <CardChart
                  title="Cluster Distribution"
                  icon={"/icons/reportIcon.svg"}
                  show={show}
                  setShow={setShow}
                  option={clusterData}
                />
              ) : (
                <></>
              )}
              {personaData ? (
                <CardChart title="Total User" option={personaData} />
              ) : (
                <></>
              )}
            </ChartsContainer>
            <div style={{ marginLeft: "3%", marginTop: "2%" }}>
              {tripData ? (
                <CardChart title="Cluster Characteristic" option={tripData} />
              ) : (
                <></>
              )}
            </div>
            <Divider />
            <Content>
              <div className="t14-medium">Select Cluster</div>
              <div style={{ width: "320px", height: "48px" }}>
                {clusterslist ? (
                  <DropDown
                    name={cluster ? cluster : clusterslist[0]}
                    items={clusterslist}
                    setValue={setCluster}
                  />
                ) : (
                  <></>
                )}
              </div>
              {clusterslist ? (
                <div style={{ display: "flex", gap: 20 }}>
                  <PesonaContainer>
                    <span style={{ fontWeight: "bolder", fontSize: 16 }}>
                      {cluster ? cluster : clusterslist[0]} Persona
                    </span>
                    <br />
                    <br />
                    {personaDesc ? personaDesc[3] : <></>}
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
                      {personaDesc ? (
                        personaDesc[4] === "No data" ? (
                          `${personaDesc[4]} `
                        ) : (
                          `${personaDesc[4]} Years Old`
                        )
                      ) : (
                        <></>
                      )}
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
                      {personaDesc ? (
                        personaDesc[4] === "No data" ? (
                          `${personaDesc[5]} `
                        ) : (
                          `${personaDesc[5]} `
                        )
                      ) : (
                        <></>
                      )}{" "}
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
                      {personaDesc ? (
                        personaDesc[4] === "No data" ? (
                          `${personaDesc[6]}`
                        ) : (
                          `${personaDesc[6]}%`
                        )
                      ) : (
                        <></>
                      )}

                      <span style={{ fontWeight: "normal", fontSize: 14 }}>
                        Male
                      </span>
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
                      {personaDesc ? (
                        personaDesc[4] === "No data" ? (
                          `${personaDesc[6]}`
                        ) : (
                          `${personaDesc[6]}%`
                        )
                      ) : (
                        <></>
                      )}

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
                        Living in a fast-paced and dynamic city, young
                        professionals exhibit resilience and adaptability with
                        value personal well-being and actively engage in
                        activities outside of work, such as fitness, hobbies,
                        and socializing with friends and family.
                        <br />
                        <br />
                        <span
                          className="btn btn-primary"
                          onClick={() => setShowDiagram(!showDiagram)}
                        >
                          Zoom
                        </span>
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
              ) : (
                <></>
              )}
            </Content>
            <Divider />
            <Content>
              <span style={{ fontWeight: "bolder", fontSize: 16 }}>
                Trip Chaining
              </span>
              <div className="d-flex" style={{ columnGap: "10px" }}>
                <div style={{ width: 400 }}>
                  <Search
                    locationClicked={"Select Location"}
                    isOpen={isOpen}
                    setIsopen={setIsopen}
                    setViewport={setViewport}
                    viewport={viewport}
                    setMiniReload={setMiniReload}
                  />
                </div>
                <FormControl style={{ width: 300 }}>
                  <StyledSelect
                    IconComponent={ExpandMoreIcon}
                    native={false}
                    displayEmpty={true}
                    inputProps={{ "aria-label": "Without label" }}
                    multiple
                    fullWidth
                    value={time}
                    style={{
                      fontWeight: 500,
                      fontFamily: "Inter",
                      fontSize: "14px",
                      lineHeight: "20px",
                    }}
                    onChange={handleChange}
                    renderValue={(selected) => {
                      let selectedValue = selected.filter(
                        (el) => el !== undefined
                      );
                      return `${value} Kilometers`;
                    }}
                  >
                    <p
                      className="label-dropdown"
                      style={{
                        fontSize: "12px",
                        fontWeight: "400",
                        margin: "0 0 .75rem 0",
                      }}
                    >
                      Select Radius
                    </p>
                    <MenuItem
                      style={{
                        fontSize: "14px",
                        fontWeight: "500",
                        padding: "0",
                        margin: "0 0 .5rem 0",
                      }}
                    >
                      <ListItemText
                        primaryTypographyProps={{
                          fontSize: "14px",
                          fontFamily: "Inter",
                          fontWeight: 600,
                        }}
                        primary={`${value} Kilometers`}
                      />
                    </MenuItem>
                    <CustomTimeWrapper style={{ padding: "0 0 0 10px" }}>
                      <Slider
                        style={{
                          color: "#625ADF",
                        }}
                        aria-label="Volume"
                        step={0.5}
                        min={0.5}
                        max={20}
                        defaultValue={0.5}
                        valueLabelDisplay="on"
                        value={value}
                        onChange={handleChangeSlider}
                      />
                    </CustomTimeWrapper>
                    <div className="d-flex justify-content-between">
                      <p
                        className="m-0"
                        style={{ fontSize: "12px", fontFamily: "Inter" }}
                      >
                        0,5 Km
                      </p>
                      <p
                        className="m-0"
                        style={{ fontSize: "12px", fontFamily: "Inter" }}
                      >
                        20 Km
                      </p>
                    </div>
                  </StyledSelect>
                </FormControl>
                <div style={{ width: 400 }}>
                  <DropDownCustom
                    name={custom}
                    setValue={setCustom}
                    chipData={chipData}
                    setChipData={setChipData}
                    setApplyCustomSelection={setApplyCustomSelection}
                    applyCustomSelection={applyCustomSelection}
                  />
                </div>
              </div>
              <div style={{ overflowX: "scroll" }}>
                <div style={{ width: "2170px", paddingBottom: 30 }}>
                  {sankeyData ? (
                    <CardChart height={800} option={sankeyData} />
                  ) : (
                    <>no data</>
                  )}
                </div>
              </div>
            </Content>
          </Body>
        </>
      )}
    </Container>
  );
};

export default ActivityDistribution;
