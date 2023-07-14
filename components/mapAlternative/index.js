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
import { fetchData2, liveTraffic } from "../../api"

export default function MapAlternative({ submenu, menu }) {
  const [speed, setSpeed] = useState([])
  const [volume, setVolume] = useState([])
  const [cost, setCost] = useState([])
  const [allRoads, setAllRoads] = useState([])
  const [zoom, setZoom] = useState(12)
  const [lngLat, setlngLat] = useState({
    lng: 106.79734288671153,
    lat: -6.256775393506828,
  })

  async function getLiveTraffic() {
    try {
      const data = await liveTraffic()
      // const getSpeed = []
      const getVolume = []
      console.log("map console", data.features)
      // getSpeed.push(
      //   {
      //     type: "FeatureCollection",
      //     features: data.features.filter((a) => {
      //       return a.properties.ave_speed.value < 50
      //     }),
      //   },
      //   {
      //     type: "FeatureCollection",
      //     features: data.features.filter((a) => {
      //       return (
      //         (a.properties.ave_speed.value >= 50) &
      //         (a.properties.ave_speed.value < 75)
      //       )
      //     }),
      //   },
      //   {
      //     type: "FeatureCollection",
      //     features: data.features.filter((a) => {
      //       return (
      //         (a.properties.ave_speed.value >= 75) &
      //         (a.properties.ave_speed.value < 100)
      //       )
      //     }),
      //   },
      //   {
      //     type: "FeatureCollection",
      //     features: data.features.filter((a) => {
      //       return a.properties.ave_speed.value >= 100
      //     }),
      //   }
      // )
      getVolume.push(
        {
          type: "FeatureCollection",
          features: data.features.filter((a) => {
            return a.properties.traffic.value === 1
          }),
        },
        {
          type: "FeatureCollection",
          features: data.features.filter((a) => {
            return a.properties.traffic.value === 2
          }),
        },
        {
          type: "FeatureCollection",
          features: data.features.filter((a) => {
            return a.properties.traffic.value === 3
          }),
        },
        {
          type: "FeatureCollection",
          features: data.features.filter((a) => {
            return a.properties.traffic.value === 4
          }),
        }
      )
      // submenu === "Speed" ? setSpeed(getSpeed) : setVolume(getVolume)
      setVolume(getVolume)
    } catch (error) {
      console.log("error di mapAlternative", error)
    }
  }

  useEffect(() => {
    getLiveTraffic()
    // setSpeed([])
    setVolume([])
  }, [submenu, menu])

  const mapRef = useRef()
  const onMapLoad = useCallback(() => {}, [])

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
        mapStyle="mapbox://styles/mapbox/streets-v12"
        mapboxAccessToken="pk.eyJ1Ijoia3Jpc3RpYW4yNyIsImEiOiJjbGZtN3d3aG0wOWF0NDNsbHdjZXRrd24zIn0.OekZakK-ssflmiDa2kdalw"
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

        {/* <>
          {speed[0] ? (
            <>
              <Source id={`speed1`} type="geojson" data={speed[0]}>
                <Layer {...layerSpeed[0]} />
              </Source>
            </>
          ) : (
            <></>
          )}
          {speed[1] ? (
            <>
              <Source id={`speed2`} type="geojson" data={speed[1]}>
                <Layer {...layerSpeed[1]} />
              </Source>
            </>
          ) : (
            <></>
          )}
          {speed[2] ? (
            <>
              <Source id={`speed3`} type="geojson" data={speed[2]}>
                <Layer {...layerSpeed[2]} />
              </Source>
            </>
          ) : (
            <></>
          )}
          {speed[3] ? (
            <>
              <Source id={`speed4`} type="geojson" data={speed[3]}>
                <Layer {...layerSpeed[3]} />
              </Source>
            </>
          ) : (
            <></>
          )}
        </> */}

        <>
          {volume[0] ? (
            <>
              <Source id={`vol1`} type="geojson" data={volume[0]}>
                <Layer {...layerVolume[3]} />
              </Source>
            </>
          ) : (
            <></>
          )}
          {volume[1] ? (
            <>
              <Source id={`vol2`} type="geojson" data={volume[1]}>
                <Layer {...layerVolume[2]} />
              </Source>
            </>
          ) : (
            <></>
          )}
          {volume[2] ? (
            <>
              <Source id={`vol3`} type="geojson" data={volume[2]}>
                <Layer {...layerVolume[1]} />
              </Source>
            </>
          ) : (
            <></>
          )}
          {volume[3] ? (
            <>
              <Source id={`vol4`} type="geojson" data={volume[3]}>
                <Layer {...layerVolume[0]} />
              </Source>
            </>
          ) : (
            <></>
          )}
        </>

        <NavigationControl
          position="bottom-left"
          style={{
            position: "absolute",
            bottom: 60 - -70,
            left: "1vw",

            borderRadius: " 0px 0px 5px 5px",
          }}
        />
        <FullscreenControl
          position="bottom-left"
          style={{
            position: "absolute",
            bottom: 147.4 - -70,

            left: "1vw",
            borderBottom: 0,
            borderRadius: "5px 5px 0 0",
          }}
        />
      </Map>
      <div
        style={{
          position: "absolute",
          bottom: 30,
          right: "1.5vw",
          backgroundColor: "white",
          padding: 10,
          paddingTop: 10,
          borderRadius: 15,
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
      {/* {menu === "Congestion Trend" ? (
        submenu == "Speed" ? (
          <MapSpeed />
        ) : submenu == "Volume" ? (
          <MapVolume />
        ) : (
          <MapCost />
        )
      ) : menu === "Forecasting" ? (
        submenu == "Speed" ? (
          <MapSpeed />
        ) : submenu == "Volume" ? (
          <MapVolume />
        ) : (
          <MapCost />
        )
      ) : (
        <MapCost />
      )} */}
      <MapCost />
    </>
  )
}

const layerSpeed = [
  {
    id: "new1",
    type: "line",
    layout: {
      "line-join": "round",
      "line-cap": "round",
    },
    paint: {
      "line-color": "#D92D20",
      "line-width": 5,
    },
  },
  {
    id: "new2",
    type: "line",
    layout: {
      "line-join": "round",
      "line-cap": "round",
    },
    paint: {
      "line-color": "#F79009",
      "line-width": 5,
    },
  },
  {
    id: "new3",
    type: "line",
    layout: {
      "line-join": "round",
      "line-cap": "round",
    },
    paint: {
      "line-color": "#FEDF89",
      "line-width": 5,
    },
  },
  {
    id: "new4",
    type: "line",
    layout: {
      "line-join": "round",
      "line-cap": "round",
    },
    paint: {
      "line-color": "#12B76A",
      "line-width": 5,
    },
  },
]
const layerVolume = [
  {
    id: "vol1",
    type: "line",
    layout: {
      "line-join": "round",
      "line-cap": "round",
    },
    paint: {
      "line-color": "#D92D20",
      "line-width": 5,
    },
  },
  {
    id: "vol2",
    type: "line",
    layout: {
      "line-join": "round",
      "line-cap": "round",
    },
    paint: {
      "line-color": "#F79009",
      "line-width": 5,
    },
  },
  {
    id: "vol3",
    type: "line",
    layout: {
      "line-join": "round",
      "line-cap": "round",
    },
    paint: {
      "line-color": "#FEDF89",
      "line-width": 5,
    },
  },
  {
    id: "vol4",
    type: "line",
    layout: {
      "line-join": "round",
      "line-cap": "round",
    },
    paint: {
      "line-color": "#12B76A",
      "line-width": 5,
    },
  },
]

function MapSpeed() {
  return (
    <div
      style={{
        position: "absolute",
        borderRadius: 6,
        bottom: 30,
        left: 30,
        backgroundColor: "white",
        height: 92,
        padding: 20,
        paddingTop: 10,
      }}
    >
      <div>
        <span style={{ fontSize: 14 }}>
          <span className="fw-bold ">Traffic Level: </span>
          Speed
        </span>
      </div>

      <div className="d-flex mt-3">
        <div>
          <div
            style={{
              width: 124,
              height: 14,

              backgroundColor: "#D92D20",
            }}
          />
          <TextInput fontSize={12} value="0" />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 124,
              height: 14,

              backgroundColor: "#F79009",
            }}
          />
          <TextInput fontSize={12} value="50" />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 124,
              height: 14,
              backgroundColor: "#FEDF89",
            }}
          />
          <TextInput fontSize={12} value="75" />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 124,
              height: 14,
              backgroundColor: "#12B76A",
            }}
          />
          <TextInput fontSize={12} value="100" />
        </div>
      </div>
    </div>
  )
}

function MapVolume() {
  return (
    <div
      style={{
        borderRadius: 6,
        position: "absolute",
        bottom: 30,
        left: 30,
        backgroundColor: "white",
        height: 92,
        padding: 20,
        paddingTop: 10,
      }}
    >
      <div>
        <span style={{ fontSize: 14 }}>
          <span className="fw-bold ">Traffic Level: </span>
          Volume
        </span>
      </div>

      <div className="d-flex mt-3">
        <div>
          <div
            style={{
              width: 124,
              height: 14,
              backgroundColor: "#12B76A",
            }}
          />
          <TextInput fontSize={12} value="0" />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 124,
              height: 14,
              backgroundColor: "#FEDF89",
            }}
          />
          <TextInput fontSize={12} value="7.000" />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 124,
              height: 14,

              backgroundColor: "#F79009",
            }}
          />
          <TextInput fontSize={12} value="10.000" />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 124,
              height: 14,

              backgroundColor: "#D92D20",
            }}
          />
          <TextInput fontSize={12} value="> 14.000" />
        </div>
      </div>
    </div>
  )
}

function MapCost() {
  return (
    <div
      style={{
        borderRadius: 6,
        position: "absolute",
        bottom: 30,
        left: 30,
        backgroundColor: "white",
        height: 92,
        padding: 20,
        paddingTop: 10,
      }}
    >
      <div>
        <span style={{ fontSize: 14 }}>
          <span className="fw-bold ">Traffic Level: </span>
          Intensity
        </span>
      </div>

      <div className="d-flex mt-3">
        <div>
          <div
            style={{
              width: 124,
              height: 14,
              backgroundColor: "#12B76A",
            }}
          />
          <TextInput fontSize={12} value="Light" />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 124,
              height: 14,
              backgroundColor: "#FEDF89",
            }}
          />
          <TextInput fontSize={12} value="Moderate" />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 124,
              height: 14,
              backgroundColor: "#F79009",
            }}
          />
          <TextInput fontSize={12} value="Moderate Heavy" />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 124,
              height: 14,
              fontSize: 12,
              backgroundColor: "#D92D20",
            }}
          />
          <TextInput fontSize={12} value="Heavy" />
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
