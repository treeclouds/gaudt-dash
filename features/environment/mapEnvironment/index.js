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
import { liveTraffic } from "../../../api"

export default function MapEnvironment({ submenu, menu, layer }) {
  const [volume, setVolume] = useState([])
  const [zoom, setZoom] = useState(13)
  const [lngLat, setlngLat] = useState({
    lng: 106.80969,
    lat: -6.20008,
  })

  const mapRef = useRef()
  const onMapLoad = useCallback(() => {}, [])

  useEffect(() => {
    console.log(layer)
  }, [layer])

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
    </>
  )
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
        height: 60,
        width: 228,
        padding: 20,
        paddingTop: 0,
      }}
    >
      <div className="d-flex mt-3 justify-content-center">
        <div>
          <div
            style={{
              width: 20,
              height: 14,
              backgroundColor: "#377D61",
            }}
          />
          <TextInput fontSize={12} value={0} />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 20,
              height: 14,
              backgroundColor: "#69A443",
            }}
          />
          <TextInput fontSize={12} value={2} />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 20,
              height: 14,
              backgroundColor: "#8CB73D",
            }}
          />
          <TextInput fontSize={12} value={4} />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 20,
              height: 14,
              backgroundColor: "#B1CB40",
            }}
          />
          <TextInput fontSize={12} value={6} />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 20,
              height: 14,
              backgroundColor: "#F8ED33",
            }}
          />
          <TextInput fontSize={12} value={8} />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 20,
              height: 14,
              backgroundColor: "#F8CD1C",
            }}
          />
          <TextInput fontSize={12} value={10} />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 20,
              height: 14,
              backgroundColor: "#F39E1D",
            }}
          />
          <TextInput fontSize={12} value={12} />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 20,
              height: 14,
              backgroundColor: "#B9481C",
            }}
          />
          <TextInput fontSize={12} value={">14"} />
        </div>
      </div>
    </div>
  )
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
