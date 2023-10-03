import React, { useCallback, useEffect, useRef, useState } from "react"
import {
  FullscreenControl,
  Layer,
  Map,
  NavigationControl,
  ScaleControl,
  Source,
} from "react-map-gl"
import "mapbox-gl/dist/mapbox-gl.css"
import {
  getAllroadsforEnvironment,
  getGeoJsonPerRoad,
  liveTraffic,
} from "../../../api"

export default function MapEnvironment({ layers, get, openSummary }) {
  const [zoom, setZoom] = useState(12.5)
  const [source, setSource] = useState()
  const [source2, setSource2] = useState()
  const [lngLat, setlngLat] = useState({
    lng: 106.80969,
    lat: -6.20008,
  })

  const mapRef = useRef()
  const onMapLoad = useCallback(() => {}, [])

  useEffect(() => {
    async function getData(a) {
      try {
        const res = await fetch(
          `https://api-dev.gaudt.com/tcnf/livetraffic?city=Jakarta&location=all&type=co2e`
        )
        const data = await res.json()
        console.log(data)
        console.log(
          data.features.filter((b) => b.properties.Route_Name === a),
          a
        )
        const data2 = data.features.filter((b) => b.properties.Route_Name === a)
        console.log({ ...data, features: data2 })
        const data3 = { ...data, features: data2 }
        // const data = await getGeoJsonPerRoad(a)

        if (data3.features) {
          mapRef.current?.flyTo({
            center: [
              data3.features[0].geometry.coordinates[0][4][0],
              data3.features[0].geometry.coordinates[0][4][1] -
                (get === "layer1" ? 0.02 : 0),
            ],
            zoom: 13,
          })
        }
        setSource(data3)
      } catch (error) {
        console.log(error)
      }
    }
    async function getData2() {
      try {
        const res = await fetch(
          `https://api-dev.gaudt.com/tcnf/livetraffic?city=Jakarta&location=all&type=co2e`
        )
        const data = await res.json()
        setSource2(data)
      } catch (error) {
        console.log(error)
      }
    }

    getData2()
    getData(layers)
  }, [layers])

  const layer = {
    id: "vol1",
    type: "line",
    paint: {
      "line-color": ["get", "co2e_level_color"],
      "line-width": 5,
    },
  }
  const layer2 = {
    id: "vol2",
    type: "line",
    paint: {
      "line-opacity": layers ? 0.3 : 1,
      "line-color": ["get", "co2e_level_color"],
      "line-width": 5,
    },
  }
  // const layer2 = {
  //   id: "vol2",
  //   type: "line",
  //   paint: {
  //     "line-opacity": layers ? 0.3 : 1,
  //     "line-color": [
  //       "interpolate",
  //       ["linear"],
  //       ["get", "Total_Kilometers"],
  //       0,
  //       "green",
  //       3,
  //       "yellow",
  //       5,
  //       "orange",
  //       6,
  //       "red",
  //     ],
  //     "line-width": 5,
  //   },
  // }

  return (
    <>
      <Map
        onLoad={onMapLoad}
        ref={mapRef}
        onMouseMove={(a) => {
          // setZoom(a.target.getZoom().toFixed(2))
          setlngLat(a.lngLat)
        }}
        onZoom={(a) => {
          setZoom(a.viewState.zoom.toFixed(2))
        }}
        initialViewState={{
          longitude: lngLat.lng,
          latitude: lngLat.lat,
          zoom: zoom,
          maxZoom: 15,
        }}
        style={{ width: "100%", height: "100%" }}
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
              opacity: 0.4,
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
    </>
  )
  function LegendMap() {
    return (
      <div
        style={{
          borderRadius: 6,
          position: "absolute",
          bottom: 30,
          left: 30,
          backgroundColor: "white",
          height: 92,
          width: openSummary ? 228 : 548,
          padding: 20,
          paddingTop: 0,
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
          Level Carbon Emission
        </div>
        <div className="d-flex  justify-content-center">
          <div>
            <div
              style={{
                width: openSummary ? 20 : 60,
                height: 14,
                backgroundColor: "#377D61",
              }}
            />
            <TextInput fontSize={12} value={openSummary ? 0 : "0"} />
          </div>
          <div style={{ marginLeft: 3 }}>
            <div
              style={{
                width: openSummary ? 20 : 60,
                height: 14,
                backgroundColor: "#69A443",
              }}
            />
            <TextInput fontSize={12} value={openSummary ? 2 : "2.000"} />
          </div>
          <div style={{ marginLeft: 3 }}>
            <div
              style={{
                width: openSummary ? 20 : 60,
                height: 14,
                backgroundColor: "#8CB73D",
              }}
            />
            <TextInput fontSize={12} value={openSummary ? 4 : "4.000"} />
          </div>
          <div style={{ marginLeft: 3 }}>
            <div
              style={{
                width: openSummary ? 20 : 60,
                height: 14,
                backgroundColor: "#B1CB40",
              }}
            />
            <TextInput fontSize={12} value={openSummary ? 6 : "6.000"} />
          </div>
          <div style={{ marginLeft: 3 }}>
            <div
              style={{
                width: openSummary ? 20 : 60,
                height: 14,
                backgroundColor: "#F8ED33",
              }}
            />
            <TextInput fontSize={12} value={openSummary ? 8 : "8.000"} />
          </div>
          <div style={{ marginLeft: 3 }}>
            <div
              style={{
                width: openSummary ? 20 : 60,
                height: 14,
                backgroundColor: "#F8CD1C",
              }}
            />
            <TextInput fontSize={12} value={openSummary ? 10 : "10.000"} />
          </div>
          <div style={{ marginLeft: 3 }}>
            <div
              style={{
                width: openSummary ? 20 : 60,
                height: 14,
                backgroundColor: "#F39E1D",
              }}
            />
            <TextInput fontSize={12} value={openSummary ? 12 : "12.000"} />
          </div>
          <div style={{ marginLeft: 3 }}>
            <div
              style={{
                width: openSummary ? 20 : 60,
                height: 14,
                backgroundColor: "#B9481C",
              }}
            />
            <TextInput fontSize={12} value={openSummary ? ">14" : ">14.000"} />
          </div>
        </div>
      </div>
    )
  }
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
  )
}
