import React, { useCallback, useEffect, useRef, useState } from "react";
import styles from "./mapEnviroment.module.css";
import {
  FullscreenControl,
  Layer,
  Map,
  NavigationControl,
  ScaleControl,
  Source,
} from "react-map-gl";
import "mapbox-gl/dist/mapbox-gl.css";
// Ubah baris 9 menjadi:
import { DeckGL } from "@deck.gl/react";
import { FlyToInterpolator } from "@deck.gl/core";
import { GeoJsonLayer, PolygonLayer } from "@deck.gl/layers";
import { getGeoJsonPerRoad, liveTraffic } from "../../../api";
import { scaleThreshold } from "d3-scale";
import { Wrapper } from "../../../components/RoadPlannerComponents/Summary/element";
import EmptyComponent, {
  EmptyContent,
} from "../../../components/RoadPlannerComponents/Components/EmptyContent/index";
// import { jakarata } from "../../../dummy/jakarata";
import { optionsTrandamnd } from "../../../dummy/Trandamnd";
import { CongestionMain } from "../textbox/index";
import useTranslation from "next-translate/useTranslation";

const DATA_URL = optionsTrandamnd();

export const COLOR_SCALE = scaleThreshold()
  .domain([0, 1])
  .range([
    [255, 255, 255],
    [98, 90, 223],
    [122, 202, 244], //else
  ]);

function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      fn.apply(this, args);
    }, ms);
  };
}

// function getTooltip({ object }) {
//   return (
//     object && {
//       html: `\
//   <div><b>Average Property Value</b></div>
//   <div>${object.properties.valuePerParcel} / parcel</div>
//   <div>${object.properties.valuePerSqm} / m<sup>2</sup></div>
//   <div><b>Growth</b></div>
//   <div>${Math.round(object.properties.growth * 100)}%</div>
//   `,
//     }
//   );
// }

export default function MapEnvironment({
  submenu,
  menu,
  layer1,
  data = DATA_URL,
}) {
  const [volume, setVolume] = useState(0);
  const [zoom, setZoom] = useState(12.5);
  const [source, setSource] = useState({});
  const [lngLat, setlngLat] = useState({
    lng: 106.80969,
    lat: -6.20008,
  });

  const [pos, setPos] = useState(0);
  const [startDate, setStartDate] = useState();
  const [endDate, setEndDate] = useState();
  const [ComparedstartDate, setComparedStartDate] = useState();
  const [ComparedendDate, setComparedEndDate] = useState();
  const [isCompare, setIsCompare] = useState(false);
  // This fillter to filter using Layer Id using Backend API Response
  const [filter, setFilter] = useState([{ label: "", value: "" }]);
  const [allData, setAllData] = useState([]);
  const [CongestionData, setCongestionData] = useState();
  const [ComparedCongestionData, setComparedCongestionData] = useState();
  const [CongestionPos, setCongestionPos] = useState(0);
  const [speedPos, setSpeedPos] = useState(0);
  const [costPos, setCostPos] = useState(0);
  const [latitude, setlatitude] = useState(0);
  const [longitude, setlongitude] = useState(0);

  let { t } = useTranslation();
  // const menuList = [
  //   t("common:trafficPolicy"),
  //   t("common:congestionTrend"),
  //   t("common:forecasting"),
  // ]
  const menuList = ["Traffic Policy", "Congestion Trend", "Forecasting"];
  const mapRef = useRef();
  const onMapLoad = useCallback(() => {}, []);
  const [initialViewState, setInitialViewState] = useState({
    latitude: -6.191087385536761,
    longitude: 106.8293748925816,
    zoom: 19,
    pitch: 45,
    bearing: 0,
  });
  const INITIAL_VIEW_STATE = {
    latitude: -6.191087385536761,
    longitude: 106.8293748925816,
    zoom: 19,
    pitch: 45,
    bearing: 0,
  };
  const goToNYC = useCallback(() => {
    setInitialViewState({
      longitude: -74.1,
      latitude: 40.7,
      zoom: 14,
      pitch: 0,
      bearing: 0,
      transitionDuration: 8000,
      transitionInterpolator: new FlyToInterpolator(),
    });
  }, []);

  useEffect(() => {
    async function getData(a) {
      const data = await getGeoJsonPerRoad(a);
      if (data.features) {
        mapRef.current?.flyTo({
          center: [
            data.features[0].geometry.coordinates[0][4][0],
            data.features[0].geometry.coordinates[0][4][1],
          ],
        });
      }
      setSource(data);
    }
    getData(layer1);
  }, [layer1]);
  const changedata = (info) => {
    setVolume(info);
    setlatitude(info.coordinate[1]);
    setlongitude(info.coordinate[0]);
    goToNYC;
  };
  console.log("ini latitude");
  console.log(latitude);
  const layers = [
    // only needed when using shadows - a plane for shadows to drop on
    new GeoJsonLayer({
      id: "geojson",
      data,
      // opacity: 0.1,
      stroked: false,
      filled: true,
      extruded: true,
      wireframe: true,
      getElevation: (f) => Math.sqrt(f.properties.valuePerSqm) * 10,
      getFillColor: (f) => COLOR_SCALE(f.properties.capaity),
      getLineColor: [0, 0, 0],
      pickable: true,
      onClick: (info) => changedata(info),
    }),
  ];

  return (
    <>
      {volume ? (
        <div
          // class="container-fluid ms-1"
          // className={`container-fluid ms-1 ${styles.mapfull}  ${volume? styles.maphalf : null}`}
          className={`container-fluid ms-1 ${styles.mapfull}  `}
          // style={{ width: `${width()}px`, height: "800px", position: "relative" }}
          // style={{ width: "400px", height: "800px", position: "relative" }}
        >
          <div class="row">
            <div className={` ${styles.maphalf}  `}>
              <DeckGL
                layers={layers}
                initialViewState={INITIAL_VIEW_STATE}
                controller={true}
                // getTooltip={getTooltip}
              >
                <Map
                  mapStyle="mapbox://styles/kyotokal/cljp4269t00r101o48q17er71"
                  mapboxAccessToken="pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ"
                >
                  <ScaleControl
                    position="bottom-right"
                    style={{
                      position: "absolute",
                      bottom: 60,
                      right: "1vw",
                      background: "rgba(0,0,0,0)",
                      borderRadius: 0,
                      width: 168,
                      border: "0 1px 1px 1px",
                    }}
                  />
                  <NavigationControl
                    position="bottom-left"
                    style={{
                      position: "absolute",
                      bottom: 50 - -70 - 30,
                      left: "1vw",

                      borderRadius: " 0px 0px 5px 5px",
                    }}
                  />
                  <FullscreenControl
                    position="bottom-left"
                    style={{
                      position: "absolute",
                      bottom: 137.4 - -70 - 30,

                      left: "1vw",
                      borderBottom: 0,
                      borderRadius: "5px 5px 0 0",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      bottom: 30,
                      right: "1.5vw",
                      backgroundColor: "white",
                      padding: 5,
                      paddingLeft: 10,
                      paddingRight: 10,
                      borderRadius: 10,
                      width: 226,
                    }}
                  >
                    <div
                      className="d-flex justify-content-between fw-bolder"
                      style={{ fontSize: 8 }}
                    >
                      <div>Zoom: {zoom}</div>
                      <div>
                        Lat, Long: {lngLat.lat.toFixed(5)},{" "}
                        {lngLat.lng.toFixed(5)}
                      </div>
                    </div>
                  </div>
                  <LegendMap />
                </Map>
              </DeckGL>
            </div>
            <div class="col">
              <Wrapper style={{ width: "60%", height: "800px", top: "0%" }}>
                <CongestionMain
                  setFilter={setFilter}
                  filter={filter}
                  menu={menuList[pos]}
                  allData={allData}
                  startDate={startDate}
                  endDate={endDate}
                  setStartDate={setStartDate}
                  setEndDate={setEndDate}
                  ComparedstartDate={ComparedstartDate}
                  ComparedendDate={ComparedendDate}
                  setComparedStartDate={setComparedStartDate}
                  setComparedEndDate={setComparedEndDate}
                  CongestionData={CongestionData}
                  setCongestionData={setCongestionData}
                  ComparedCongestionData={ComparedCongestionData}
                  setComparedCongestionData={setComparedCongestionData}
                  isCompare={isCompare}
                  setIsCompare={setIsCompare}
                  CongestionPos={CongestionPos}
                  setCongestionPos={setCongestionPos}
                  speedPos={speedPos}
                  setSpeedPos={setSpeedPos}
                  volumePos={volume}
                  setVolumePos={setVolume}
                  costPos={costPos}
                  setCostPos={setCostPos}
                ></CongestionMain>
              </Wrapper>
            </div>
          </div>
        </div>
      ) : (
        <div
          class="container-fluid ms-1"
          style={{ width: "100%", height: "800px", position: "relative" }}
        >
          <DeckGL
            layers={layers}
            initialViewState={INITIAL_VIEW_STATE}
            controller={true}
            // getTooltip={getTooltip}
          >
            <Map
              mapStyle="mapbox://styles/kyotokal/cljp4269t00r101o48q17er71"
              mapboxAccessToken="pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ"
            >
              <ScaleControl
                position="bottom-right"
                style={{
                  position: "absolute",
                  bottom: 60,
                  right: "1vw",
                  background: "rgba(0,0,0,0)",
                  borderRadius: 0,
                  width: 168,
                  border: "0 1px 1px 1px",
                }}
              />
              <NavigationControl
                position="bottom-left"
                style={{
                  position: "absolute",
                  bottom: 50 - -70 - 30,
                  left: "1vw",

                  borderRadius: " 0px 0px 5px 5px",
                }}
              />
              <FullscreenControl
                position="bottom-left"
                style={{
                  position: "absolute",
                  bottom: 137.4 - -70 - 30,

                  left: "1vw",
                  borderBottom: 0,
                  borderRadius: "5px 5px 0 0",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 30,
                  right: "1.5vw",
                  backgroundColor: "white",
                  padding: 5,
                  paddingLeft: 10,
                  paddingRight: 10,
                  borderRadius: 10,
                  width: 226,
                }}
              >
                <div
                  className="d-flex justify-content-between fw-bolder"
                  style={{ fontSize: 8 }}
                >
                  <div>Zoom: {zoom}</div>
                  <div>
                    Lat, Long: {lngLat.lat.toFixed(5)}, {lngLat.lng.toFixed(5)}
                  </div>
                </div>
              </div>
              <LegendMap />
            </Map>
          </DeckGL>
        </div>
      )}
    </>
  );
}

function LegendMap() {
  return (
    <div
      style={{
        borderRadius: 6,
        position: "absolute",
        bottom: 30,
        left: 30,
        backgroundColor: "white",
        height: "10%",
        width: "40%",
        padding: 10,
        // paddingTop: 0,
      }}
    >
      <div className="fw-bold fs-6">Transport Data</div>

      <div className="d-flex mt-1 ">
        <div style={{ width: "50%" }}>
          <div
            style={{
              width: "100%",
              height: 14,
              backgroundColor: "#625ADF",
            }}
          />
          <TextInput fontSize={12} value={"Demand"} />
        </div>
        <div style={{ marginLeft: 3, width: "50%" }}>
          <div
            style={{
              width: "100%",
              height: 14,
              backgroundColor: "#7ACAF4",
            }}
          />
          <TextInput fontSize={12} value={"Capacity"} />
        </div>
      </div>
    </div>
  );
}

function TextInput({ fontSize, value }) {
  return (
    <span
      style={{
        fontSize: fontSize,
      }}
    >
      {value}
    </span>
  );
}
