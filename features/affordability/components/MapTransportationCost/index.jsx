import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import {
  Container,
  FilterContainer,
  MapContainer,
  Summary,
  SummaryEmpty,
} from "./element";
import { Layer, Map, Marker, Popup, Source } from "react-map-gl";
import { DropDown } from "../../../../components/inputs/dropdown";
import ReactEcharts from "echarts-for-react";
import Image from "next/image";
import DropDownCardAfforadbility from "../dropDownCardAfforadbility";
import ModalCompareMap from "../modalCompareMap";
import Legend from "../Legend";
import { getSummary } from "../../../../api";
import { formatCurrency } from "../../../../utils/formatter";

const MAPBOX_TOKEN =
  "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ";

const transportData = [
  "Public Transport",
  "Ride Hailing Car",
  "Ride Hailing Motorcycle",
  "Private Car",
  "Private Motorcycle",
];

const filterLayer = {
  id: "outline",
  type: "line",
  source: "maine",
  layout: {},
  paint: {
    "line-color": "#98A2B3",
    "line-width": 0.5,
  },
};

const originLayer = {
  id: "oriOutline",
  type: "line",
  source: "maine",
  layout: {},
  paint: {
    "line-color": "#F04438",
    "line-dasharray": [2, 1],
    "line-width": 0.5,
  },
};

const originPolygon = {
  id: "oriPoly",
  type: "fill",
  source: "maine",
  layout: {},
  paint: {
    "fill-color": ["interpolate", ["linear"], ["get", "WADMKD"], 1, "#f7fcf0"],
    "fill-opacity": 1,
  },
};

const destinationLayer = {
  id: "destinationLayer",
  type: "line",
  source: "maine",
  layout: {},
  paint: {
    "line-color": "#F04438",
    "line-width": 0.5,
  },
};

const filterPolygon = {
  id: "desPoly",
  type: "fill",
  source: "maine",
  layout: {},
  paint: {
    "fill-color": ["interpolate", ["linear"], ["get", "WADMKD"], 1, "#DAEED1"],
    "fill-opacity": 1,
  },
};

const MapTransportationCost = ({
  setIsCompare,
  allData,
  listData,
  setListData,
  colorLayer,
  origin,
  setOrigin,
  origin2,
  setOrigin2,
  destination,
  setDestination,
  destination2,
  setDestination2,
  transport,
  setTransport,
  transport2,
  setTransport2,
}) => {
  const dummy = {
    xAxis: {
      type: "category",
      data: ["Driving", "Ride Hailing", "Transit"],
      axisLabel: {
        fontSize: 8,
        overflow: "break",
        hideOverlap: false,
      },
    },
    yAxis: {
      type: "value",
      axisLabel: {
        formatter: "{value}K",
      },
    },
    series: [
      {
        data: [
          {
            value: 0,
            itemStyle: { color: "#625ADF", barBorderRadius: [10, 10, 0, 0] },
          },
          {
            value: 0,
            itemStyle: { color: "#7ACAF4", barBorderRadius: [10, 10, 0, 0] },
          },
          {
            value: 0,
            itemStyle: { color: "#FDB022", barBorderRadius: [10, 10, 0, 0] },
          },
        ],
        type: "bar",
      },
    ],
  };
  const mapRef = useRef();
  const [allLocation, setAllLocation] = useState();
  const [layer, setLayer] = useState({});
  const [listColor, setListColor] = useState([]);
  const [listGrade, setListGrade] = useState([]);
  const [isOpenLocation, setIsOpenLocation] = useState(false);
  const [summary, setSummary] = useState("");
  const [option, setOption] = useState(dummy);
  // const [transport, setTransport] = useState("Public Transport");
  const [fillOriginStyle, setFillOriginStyle] = useState(originPolygon);
  const [openModal, setOpenModal] = useState(false);

  const [fillDestinationStyle, setFillDestinationStyle] =
    useState(filterPolygon);

  const [viewPort, setViewPort] = useState({
    longitude: 106.80969,
    latitude: -6.20008,
    zoom: 12,
    maxZoom:15,
  });

  const [hoverInfo, setHoverInfo] = useState({
    longitude: null,
    latitude: null,
    countyName: "",
    color: "#FFF",
  });

  function styleMap() {
    const values = [];
    const filterLayer =
      transport === "Public Transport"
        ? "transit cost"
        : transport === "Ride Hailing Car"
        ? "ridehail car cost"
        : transport === "Ride Hailing Motorcycle"
        ? "motorcycle cost"
        : transport === "Private Car"
        ? "driving cost"
        : transport === "Private Motorcycle"
        ? "motorcycle cost"
        : "transit cost";
    const tempColor = colorLayer[filterLayer]["color"];
    const tempGrade = colorLayer[filterLayer]["grades"];

    setListColor(tempColor);
    setListGrade(tempGrade);

    for (let i = 0, len = tempColor.length; i < len; i++) {
      values.push(tempGrade[i]);
      values.push(tempColor[i]);
    }

    const filterBy =
      transport === "Public Transport"
        ? "t.fare"
        : transport === "Ride Hailing Car"
        ? "rh.gocar"
        : transport === "Ride Hailing Motorcycle"
        ? "rh.tw.gojek"
        : transport === "Private Car"
        ? "d.cost"
        : transport === "Private Motorcycle"
        ? "tw.cost"
        : "fare_standard";

    const temp = ["interpolate", ["linear"], ["get", filterBy]];
    const styleLayer = {
      id: "data",
      type: "fill",
      source: "data",
      paint: {
        "fill-color": temp.concat(values),
        "fill-opacity": 0.5,
      },
    };
    setLayer(styleLayer);
  }

  // Handle if Transportation is changing
  useEffect(() => {
    styleMap();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transport, origin, destination, filterOrigin, filterDestination]);

  function IsJsonString(str) {
    try {
      var json = JSON.parse(str);
      return typeof json === "object";
    } catch (e) {
      return false;
    }
  }
  useEffect(() => {
    const temp = JSON.parse(localStorage.getItem("origin"));
    if (temp) {
      setOrigin(temp);
      let from_origin;
      if (IsJsonString(temp.from_origin)) {
        from_origin = JSON.parse(temp.from_origin);
      } else {
        from_origin = temp.from_origin;
      }

      updateDataMap(from_origin);
      const tempDestiantion = JSON.parse(localStorage.getItem("destination"));
      if (tempDestiantion) {
        setDestination(tempDestiantion);
        const dummy = {
          tooltip: {
            tringger: "item",
            formatter: function (params) {
              // Assuming you're working with a basic series
              const value = params.data.value; // Adjust accordingly if you have multiple series or different data structures
              const multipliedValue = value * 1000;

              return `<b>${params.name}</b><br/>Cost: <b>${formatCurrency(
                multipliedValue
              )}</b>`;
            },
          },
          xAxis: {
            type: "category",
            data: ["Driving", "Ride Hailing", "Transit"],
            axisLabel: {
              fontSize: 8,
              overflow: "break",
              hideOverlap: false,
            },
          },
          yAxis: {
            type: "value",
            axisLabel: {
              formatter: "{value}K",
            },
          },
          series: [
            {
              data: [
                {
                  value: temp["rh.gocar"] / 1000,
                  itemStyle: {
                    color: "#625ADF",
                    barBorderRadius: [10, 10, 0, 0],
                  },
                },
                {
                  value: temp["rh.tw.gojek"] / 1000,
                  itemStyle: {
                    color: "#7ACAF4",
                    barBorderRadius: [10, 10, 0, 0],
                  },
                },
                {
                  value: temp["t.fare"] / 1000,
                  itemStyle: {
                    color: "#FDB022",
                    barBorderRadius: [10, 10, 0, 0],
                  },
                },
              ],
              type: "bar",
            },
          ],
        };
        setOption(dummy);
        getSummaryAPI(temp.WADMKD, tempDestiantion.WADMKD);
      }
    }
    // styleMap();
    setAllLocation(allData);
  }, []);

  function handleApply(tempOrigin, tempDestination) {
    if (tempOrigin) {
      setOrigin(tempOrigin);
      localStorage.setItem("origin", JSON.stringify(tempOrigin));
      setAllLocation(null);
      updateDataMap(tempOrigin.from_origin);
      setFillOriginStyle(updateStyleClick("originStyle", "#FFF"));
      if (tempDestination) {
        const dummy = {
          tooltip: {
            tringger: "item",
            formatter: function (params) {
              // Assuming you're working with a basic series
              const value = params.data.value; // Adjust accordingly if you have multiple series or different data structures
              const multipliedValue = value * 1000;

              return `<b>${params.name}</b><br/>Cost: <b>${formatCurrency(
                multipliedValue
              )}</b>`;
            },
          },
          xAxis: {
            type: "category",
            data: ["Driving", "Ride Hailing", "Transit"],
            axisLabel: {
              fontSize: 8,
              overflow: "break",
              hideOverlap: false,
            },
          },
          yAxis: {
            type: "value",
            axisLabel: {
              formatter: "{value}K",
            },
          },

          series: [
            {
              data: [
                {
                  value: tempDestination["rh.gocar"] / 1000,
                  itemStyle: {
                    color: "#625ADF",
                    barBorderRadius: [10, 10, 0, 0],
                  },
                },
                {
                  value: tempDestination["rh.tw.gojek"] / 1000,
                  itemStyle: {
                    color: "#7ACAF4",
                    barBorderRadius: [10, 10, 0, 0],
                  },
                },
                {
                  value: tempDestination["t.fare"] / 1000,
                  itemStyle: {
                    color: "#FDB022",
                    barBorderRadius: [10, 10, 0, 0],
                  },
                },
              ],
              type: "bar",
            },
          ],
        };
        setOption(dummy);
        setDestination(tempDestination);
        getSummaryAPI(tempOrigin.WADMKD, tempDestination.WADMKD);
        localStorage.setItem("destination", JSON.stringify(tempDestination));
        setFillDestinationStyle(
          updateStyleClick("destinationStyle", tempDestination.color)
        );
      }
    }
  }

  function updateStyleClick(_id, _color) {
    return {
      id: _id,
      type: "fill",
      source: "maine",
      layout: {},
      paint: {
        "fill-color": ["interpolate", ["linear"], ["get", "WADMKD"], 1, _color],
        "fill-opacity": 1,
      },
    };
  }
  const selectedOrigin = (origin && origin.OBJECTID) || "";
  const selectedDestination = (destination && destination.OBJECTID) || "";

  const filterOrigin = useMemo(
    () => ["in", "OBJECTID", selectedOrigin],
    [selectedOrigin]
  );

  const filterDestination = useMemo(
    () => ["in", "OBJECTID", selectedDestination],
    [selectedDestination]
  );

  function getColor(d) {
    return d > listGrade[7]
      ? listColor[7]
      : d > listGrade[6]
      ? listColor[6]
      : d > listGrade[5]
      ? listColor[5]
      : d > listGrade[4]
      ? listColor[4]
      : d > listGrade[3]
      ? listColor[3]
      : d > listGrade[2]
      ? listColor[2]
      : d > listGrade[1]
      ? listColor[1]
      : d > listGrade[0]
      ? listColor[0]
      : listColor[0];
  }

  async function updateDataMap(_fromOrigin) {
    let temp = allData;
    const filterBy =
      transport === "Public Transport"
        ? "t.fare"
        : transport === "Ride Hailing Car"
        ? "rh.gocar"
        : transport === "Ride Hailing Motorcycle"
        ? "rh.tw.gojek"
        : transport === "Private Car"
        ? "d.cost"
        : transport === "Private Motorcycle"
        ? "tw.cost"
        : "fare_standard";

    await temp.features.forEach((item) => {
      const tempItem = _fromOrigin[item.properties["WADMKD"]];
      if (tempItem) {
        item.properties["t.dist"] = parseFloat(tempItem["t.dist"]);
        item.properties["d.dist"] = parseFloat(tempItem["d.dist"]);
        item.properties["t.fare"] = parseFloat(tempItem["t.fare"]);
        item.properties["rh.gocar"] = parseFloat(tempItem["rh.gocar"]);
        item.properties["rh.tw.gojek"] = parseFloat(tempItem["rh.tw.gojek"]);
        item.properties["d.cost"] = parseFloat(tempItem["d.cost"]);
        item.properties["tw.cost"] = parseFloat(tempItem["tw.cost"]);
        item.properties["color"] = getColor(parseFloat(tempItem[filterBy]));
      } else {
        item.properties["t.dist"] = 0;
        item.properties["d.dist"] = 0;
        item.properties["t.fare"] = 0;
        item.properties["rh.gocar"] = 0;
        item.properties["rh.tw.gojek"] = 0;
        item.properties["d.cost"] = 0;
        item.properties["tw.cost"] = 0;
        item.properties["color"] = getColor(0);
      }
    });
    const listData = temp.features.filter((obj, index) => {
      return (
        index ===
        temp.features.findIndex(
          (o) => obj.properties.WADMKD === o.properties.WADMKD
        )
      );
    });

    setListData(listData);
    setAllLocation(temp);
    styleMap();
  }

  async function getSummaryAPI(_origin, _destination) {
    await getSummary(_origin, _destination).then((res) => {
      setSummary(res.data.summary);
    });
  }

  const onClick = useCallback(
    (event) => {
      const feature = event.features && event.features[0];
      if (feature) {
        let from_origin;
        let coordinate;
        const temp = feature.properties;
        if (IsJsonString(temp.from_origin)) {
          from_origin = JSON.parse(temp.from_origin);
          temp["from_origin"] = from_origin;
        } else {
          from_origin = temp.from_origin;
        }
        if (IsJsonString(temp.centroid)) {
          coordinate = JSON.parse(temp.centroid);
          temp["centroid"] = coordinate;
        } else {
          coordinate = temp.centroid;
        }

        setViewPort({
          ...viewPort,
          longitude: coordinate.lng,
          latitude: coordinate.lat,
        });

        temp["longitude"] = coordinate.lng;
        temp["latitude"] = coordinate.lat;
        if (origin) {
          if (destination) {
            localStorage.setItem("destination", null);
            setDestination(null);
            setOrigin(temp);
            localStorage.setItem("origin", JSON.stringify(temp));
            setAllLocation(null);
            updateDataMap(from_origin);
            setFillOriginStyle(updateStyleClick("originStyle", "#FFF"));
          } else {
            const dummy = {
              tooltip: {
                tringger: "item",
                formatter: function (params) {
                  // Assuming you're working with a basic series
                  const value = params.data.value; // Adjust accordingly if you have multiple series or different data structures
                  const multipliedValue = value * 1000;
    
                  return `<b>${params.name}</b><br/>Cost: <b>${formatCurrency(
                    multipliedValue
                  )}</b>`;
                },
              },
              xAxis: {
                type: "category",
                data: ["Driving", "Ride Hailing", "Transit"],
                axisLabel: {
                  fontSize: 8,
                  overflow: "break",
                  hideOverlap: false,
                },
              },
              yAxis: {
                type: "value",
                axisLabel: {
                  formatter: "{value}K",
                },
              },
              series: [
                {
                  data: [
                    {
                      value: temp["rh.gocar"] / 1000,
                      itemStyle: {
                        color: "#625ADF",
                        barBorderRadius: [10, 10, 0, 0],
                      },
                    },
                    {
                      value: temp["rh.tw.gojek"] / 1000,
                      itemStyle: {
                        color: "#7ACAF4",
                        barBorderRadius: [10, 10, 0, 0],
                      },
                    },
                    {
                      value: temp["t.fare"] / 1000,
                      itemStyle: {
                        color: "#FDB022",
                        barBorderRadius: [10, 10, 0, 0],
                      },
                    },
                  ],
                  type: "bar",
                },
              ],
            };
            setOption(dummy);
            setDestination(temp);
            getSummaryAPI(origin.WADMKD, temp.WADMKD);
            localStorage.setItem("destination", JSON.stringify(temp));
            setFillDestinationStyle(
              updateStyleClick("destinationStyle", feature.properties.color)
            );
          }
        } else {
          localStorage.setItem("destination", null);
          setDestination(null);
          setOrigin(temp);
          localStorage.setItem("origin", JSON.stringify(temp));
          setFillOriginStyle(updateStyleClick("originStyle", "#FFF"));
          // updateDataMap(from_origin);
          setAllLocation(null);
          updateDataMap(from_origin);
        }
      }
    },
    [allLocation, origin, destination]
  );

  function handleLocationOpen() {
    setIsOpenLocation(!isOpenLocation);
  }

  function handleOpenModal() {
    setOpenModal(true);
  }

  const selectedHover = (hoverInfo && hoverInfo.OBJECTID) || "";

  async function onHover(event) {
    const county = event.features && event.features[0];
    if (county) {
      setHoverInfo({
        longitude: event.lngLat.lng,
        latitude: event.lngLat.lat,
        OBJECTID: county && county.properties.OBJECTID,
        countyName: county && county.properties.WADMKD,
        color: county.properties.color ? county.properties.color : "#FFF",
      });
    } else {
      setHoverInfo(null);
    }
  }

  // function autoFontSize() {
  //   let width = document.getElementById('myChart').offsetWidth;
  //   let newFontSize = Math.round(width / 11);
  //   console.log(`Current width : ${width}, Updating Fontsize to ${newFontSize}`);
  //   return newFontSize;
  // };

  return (
    <Container>
      <MapContainer>
        <FilterContainer>
          <div className={`label`}>Layer</div>
          <div className={`inputContainer`}>
            <DropDownCardAfforadbility
              placeholder={"Select Origin and Destination"}
              listData={listData}
              origin={origin}
              setOrigin={setOrigin}
              destination={destination}
              setDestination={setDestination}
              isOpen={isOpenLocation}
              handleOpen={handleLocationOpen}
              handleClose={() => {
                setIsOpenLocation(false);
              }}
              handleApply={handleApply}
            />
          </div>
          <div className={`inputContainer`}>
            <DropDown
              placeholder={"Select Mode"}
              name={transport}
              items={transportData}
              setValue={setTransport}
            />
          </div>
          <div className={`rightContent`}>
            <div
              className={`btnCompare`}
              onClick={() => {
                handleOpenModal();

                // setIsCompare(true);
              }}
            >
              Compare Map
              <div>
                <Image
                  alt="/icons/dropDownCloseWhite.svg"
                  src={"/icons/dropDownCloseWhite.svg"}
                  width={13}
                  height={13}
                />
              </div>
            </div>
            {openModal ? (
              <ModalCompareMap
                transportData={transportData}
                listData={listData}
                setOpenModal={setOpenModal}
                setIsCompare={setIsCompare}
                origin={origin}
                setOrigin={setOrigin}
                origin2={origin2}
                setOrigin2={setOrigin2}
                destination={destination}
                setDestination={setDestination}
                destination2={destination2}
                setDestination2={setDestination2}
                transport={transport}
                setTransport={setTransport}
                transport2={transport2}
                setTransport2={setTransport2}
              />
            ) : null}
          </div>
        </FilterContainer>
        {/* <FilterComponent
          setIsCompare={false}
          listData={listData}
          origin={origin}
          setOrigin={setOrigin}
          destination={destination}
          setDestination={setDestination}
          origin2={origin2}
          setOrigin2={setOrigin2}
          destination2={destination2}
          setDestination2={setDestination2}
          transport={transport}
          setTransport={setTransport}
          transport2={transport2}
          setTransport2={setTransport2}
          handleApply={handleApplyFilter}
        /> */}
        <Map
          ref={mapRef}
          onClick={onClick}
          onMouseMove={onHover}
          mapboxAccessToken={MAPBOX_TOKEN}
          initialViewState={viewPort}
          style={{ width: "100%", height: "100%" }}
          mapStyle="mapbox://styles/kyotokal/cljp9qpwa00s501r5abj72o76"
          interactiveLayerIds={["data"]}
        >
          {allLocation ? (
            <Source type="geojson" data={allLocation}>
              <Layer beforeId="waterway-label" {...layer} />
              <Layer beforeId="waterway-label" {...filterLayer} />
              <Layer {...originLayer} filter={filterOrigin} />
              <Layer {...fillOriginStyle} filter={filterOrigin} />
              <Layer {...destinationLayer} filter={filterDestination} />
              <Layer {...fillDestinationStyle} filter={filterDestination} />
            </Source>
          ) : null}

          {origin ? (
            <Marker longitude={origin.longitude} latitude={origin.latitude}>
              <div style={{ fontSize: "24px" }}>
                <Image
                  alt="/icons/dotsMap.svg"
                  src="/icons/dotsMap.svg"
                  width={44}
                  height={44}
                />
              </div>
            </Marker>
          ) : null}

          {destination ? (
            <Marker
              longitude={destination.longitude}
              latitude={destination.latitude}
            >
              <div style={{ fontSize: "24px" }}>
                <Image
                  alt="/icons/location.svg"
                  src="/icons/location.svg"
                  width={30}
                  height={30}
                />
              </div>
            </Marker>
          ) : null}
          {selectedHover && (
            <Popup
              longitude={hoverInfo?.longitude}
              latitude={hoverInfo?.latitude}
              offset={[0, -10]}
              closeButton={false}
              className="county-info"
            >
              {hoverInfo.countyName}
            </Popup>
          )}
        </Map>
      </MapContainer>
      <Summary>
        <div className={`title t16-semibold`}>
          Summary
          <Image
            alt="/icons/options.svg"
            src={"/icons/options.svg"}
            width={20}
            height={20}
            style={{ cursor: "pointer" }}
            className="hidden"
          />
        </div>
        {origin && destination ? (
          <>
            <div className={`location`}>
              <div className={`iconLabel t14-semibold`}>
                <Image
                  alt="/icons/affordability/dotPurple.svg"
                  src={"/icons/affordability/dotPurple.svg"}
                  width={14}
                  height={14}
                  style={{ cursor: "pointer" }}
                />
                {origin?.WADMKD}
              </div>
              <div className={`iconLabel`}>
                <Image
                  alt="/icons/arrow.svg"
                  src={"/icons/arrow.svg"}
                  width={14}
                  height={14}
                />
              </div>
              <div className={`iconLabel t14-semibold`}>
                <Image
                  alt="/icons/location.svg"
                  src={"/icons/location.svg"}
                  width={14}
                  height={14}
                />
                {destination?.WADMKD}
              </div>
            </div>
            <div className={`description t14-regular`}>{summary}</div>
            <div className={`shortDistance`}>
              <div className={`t14-semibold`}>Shortest Distance</div>
              <div className={`contentCard`}>
                <div className={`cardTitle`}>
                  <Image
                    alt="/icons/affordability/directionsBus.svg"
                    src={"/icons/affordability/directionsBus.svg"}
                    width={16}
                    height={16}
                  />
                  <div className={`textTitleCard`}>Driving</div>
                </div>
                <div className={`cardContent`}>
                  <div className={`cardValue`}>
                    {(destination?.["d.dist"] / 1000).toFixed(2) ?? 0}
                  </div>
                  <div className={`cardParam`}> KM</div>
                </div>
                <div className={`dashed`} />
                <div className={`cardTitle`}>
                  <Image
                    alt="/icons/affordability/directionsBus.svg"
                    src={"/icons/affordability/directionsBus.svg"}
                    width={16}
                    height={16}
                  />
                  <div className={`textTitleCard`}>Transit</div>
                </div>
                <div className={`cardContent`}>
                  <div className={`cardValue`}>
                    {(destination?.["t.dist"] / 1000).toFixed(2) ?? 0}
                  </div>
                  <div className={`cardParam`}> KM</div>
                </div>
              </div>
            </div>
            <div className={`chart`}>
              <div className={`t14-semibold`}>Average Cost</div>
              <ReactEcharts
                id="affordabilityCharts"
                style={{ margin: 0, padding: 0, width: "108%" }}
                option={option}
              />
            </div>
          </>
        ) : (
          <SummaryEmpty>
            <div className="t14-regular">
              To set an origin and destination location:
            </div>
            <div className="t14-semibold">
              &#8226; Input the areas name on layer.
            </div>
            <div className="t14-semibold">
              &#8226; Click area on the map directly.
            </div>
          </SummaryEmpty>
        )}
      </Summary>
      <Legend
        label={"Transportation Cost"}
        listColor={listColor}
        listGrade={listGrade}
      />
    </Container>
  );
};

export default MapTransportationCost;
