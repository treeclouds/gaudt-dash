import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  FullscreenControl,
  Layer,
  Map,
  NavigationControl,
  ScaleControl,
  Source,
} from "react-map-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import {
  getAllroadsforEnvironment,
  getGeoJsonPerRoad,
  liveTraffic,
} from "../../../api";

import { WrapperBottom } from "./element";

export default function MapEnvironment({ layers, get, openSummary }) {
  const [zoom, setZoom] = useState(12.5);
  const [source, setSource] = useState();
  const [source2, setSource2] = useState();
  const [legend, setLegend] = useState(null);
  const [lngLat, setlngLat] = useState({
    lng: 106.80969,
    lat: -6.20008,
  });

  const mapRef = useRef();
  const onMapLoad = useCallback(() => {}, []);
  const URL_BASE_API = "https://api.gaudt.org";

  useEffect(() => {
    async function getSourceofMapLayer1(a) {
      try {
        const res = await fetch(
          `${URL_BASE_API}/tcnf/livetraffic?city=Jakarta&location=all&type=co2e`,
        );
        const data = await res.json();
        const data2 = data?.features?.filter(
          (b) => b?.properties.Route_Name === a,
        );
        const data3 = { ...data, features: data2 };
        // const data = await getGeoJsonPerRoad(a)

        if (data3.features) {
          mapRef.current?.flyTo({
            center: [
              data3?.features[0]?.geometry?.coordinates[0][4][0],
              data3?.features[0]?.geometry?.coordinates[0][4][1] -
                (get === "layer1" ? 0.02 : 0),
            ],
            zoom: 13,
          });
        }
        setSource(data3);
      } catch (error) {
        console.log(error);
      }
    }
    async function getSourceofMapLayer2() {
      try {
        const res = await fetch(
          `${URL_BASE_API}/tcnf/livetraffic?city=Jakarta&location=all&type=co2e`,
        );
        const data = await res.json();
        setSource2(data);
      } catch (error) {
        console.log(error);
      }
    }
    async function getLegendLevelEmission() {
      try {
        const res = await fetch(`${URL_BASE_API}/tcnf/datavizhints`);
        const data = await res.json();
        console.log("lege", data);
        setLegend(data);
      } catch (error) {
        console.log(error);
      }
    }
    getLegendLevelEmission();
    getSourceofMapLayer2();
    getSourceofMapLayer1(layers);
  }, [layers]);

  const layer = {
    id: "vol1",
    type: "line",
    paint: {
      "line-color": ["get", "co2e_level_color"],
      "line-width": 5,
    },
  };
  const layer2 = {
    id: "vol2",
    type: "line",
    paint: {
      "line-opacity": layers ? 0.3 : 1,
      "line-color": ["get", "co2e_level_color"],
      "line-width": 5,
    },
  };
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

  return (
    <>
      <Map
        onLoad={onMapLoad}
        ref={mapRef}
        onMouseMove={(a) => {
          setlngLat(a.lngLat);
        }}
        onZoom={(a) => {
          setZoom(a.viewState.zoom.toFixed(2));
        }}
        initialViewState={{
          longitude: lngLat.lng,
          latitude: lngLat.lat,
          zoom: zoom,
          maxZoom: 15,
        }}
        style={{ width: "100%", height: "calc(100vh - 203px)" }}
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
        {layers ? (
          <div
            style={{
              backgroundColor: "grey",
              position: "absolute",
              width: "100%",
              height: "100%",
              pointerEvents: "none",
              opacity: 0.0,
              borderBottom: 0,
              borderRadius: "5px 5px 0 0",
            }}
          />
        ) : (
          <></>
        )}
        <Source id={`source2`} type="geojson" data={source2}>
          <Layer {...layer2} />
        </Source>
        <Source id={`source1`} type="geojson" data={source}>
          <Layer {...layer} />
        </Source>
        <NavigationControl
          position="bottom-left"
          style={{
            position: "absolute",
            bottom: 80 - -70 - 30,
            left: "1vw",

            borderRadius: " 0px 0px 5px 5px",
          }}
        />
        <FullscreenControl
          position="bottom-left"
          style={{
            position: "absolute",
            bottom: 167.3 - -70 - 30,

            left: "1vw",
            borderBottom: 0,
            borderRadius: "5px 5px 0 0",
          }}
        />
        <WrapperBottom openSummary={openSummary}>
          <LegendMap />

          <div
            className="zoom-section"
            style={{
              backgroundColor: "white",
              padding: 5,
              paddingLeft: 10,
              paddingRight: 10,
              borderRadius: 10,
              width: openSummary ? 190 : 220,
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
        </WrapperBottom>
      </Map>
    </>
  );
  function LegendMap() {
    return (
      <div
        style={{
          borderRadius: 6,
          backgroundColor: "white",
          height: 92,
          padding: 20,
          paddingTop: 0,
          width: "max-content",
        }}
      >
        <div
          style={{
            marginTop: 10,
            marginLeft: 2,
            marginBottom: 10,
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          {legend?.emissions?.[0]?.label}: {legend?.emissions?.[1]?.unit}
        </div>
        <div className="d-flex ">
          {legend?.emissions?.slice(2, 6).map((val, index) => {
            return (
              <div style={{ marginLeft: 3 }} key={index}>
                <div
                  style={{
                    width: 60,
                    height: 14,
                    backgroundColor: val.color,
                  }}
                />
                <TextInput fontSize={12} value={val.value} />
              </div>
            );
          })}
        </div>
      </div>
    );
  }
}
