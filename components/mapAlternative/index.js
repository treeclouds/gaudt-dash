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

export default function MapAlternative({
  submenu,
  menu,
  filter,
  clicked,
  count,
  setCount,
}) {
  const [speed, setSpeed] = useState([])
  const [volume, setVolume] = useState([])
  const [cost, setCost] = useState([])
  const [allRoads, setAllRoads] = useState([])
  const [zoom, setZoom] = useState(11)
  const [data, setData] = useState()
  const [line, setLine] = useState()
  const [getMenu, setGetMenu] = useState()
  const [lngLat, setlngLat] = useState({
    lng: 106.80969,
    lat: -6.20008,
  })
  const mapRef = useRef()
  const getLayerLine = {
    id: "Line1",
    type: "line",
    paint: {
      "line-opacity": 1,
      "line-color": ["get", "color"],
      "line-width": 5,
    },
  }

  const getLayer = {
    id: "layer1",
    type: "line",
    paint: {
      "line-opacity": count > 0 ? 0.5 : 1,
      "line-color": ["get", "color"],
      "line-width": 5,
    },
  }
  useEffect(() => {
    async function getLiveTraffic() {
      try {
        const data = await liveTraffic()
        // // setData(data)

        const lines = {
          features: data.features.filter(
            (a) => a.properties.Route_Name === filter[0].value
          ),
          type: "FeatureCollection",
        }
        const geometryLine = lines.features.map((a) => a.geometry)
        const propertiesLine = lines.features.map((a, i) => {
          return {
            geometry: geometryLine[i],
            properties: {
              ...a.properties,
              color: a.properties.traffic.color,
            },
            type: "Feature",
          }
        })
        setLine({ features: propertiesLine, type: "FeatureCollection" })
        if (lines?.features) {
          mapRef.current?.flyTo({
            center: [
              lines.features[0].geometry.coordinates[0][4][0],
              lines.features[0].geometry.coordinates[0][4][1],
            ],
            zoom: count > 0 ? 13 : 11,
          })
        }
        const geometry = data.features.map((a) => a.geometry)
        const properties = data.features.map((a, i) => {
          return {
            geometry: geometry[i],
            properties: {
              ...a.properties,
              color: a.properties.traffic.color,
            },
            type: "Feature",
          }
        })
        setData({ features: properties, type: "FeatureCollection" })
      } catch (error) {
        console.log("error di mapAlternative", error)
      }
    }
    getLiveTraffic()
    // setSpeed([])
    setVolume([])
    const interval = setInterval(getLiveTraffic, 20000)

    return () => clearInterval(interval)
  }, [submenu, menu, filter])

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
          maxZoom:15,
        }}
        style={{ width: "100%", height: "100%" }}
        mapStyle="mapbox://styles/kyotokal/cljp4269t00r101o48q17er71"
        mapboxAccessToken="pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ"
      >
        {count > 0 ? (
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

        <Source id={`data1`} type="geojson" data={data}>
          <Layer {...getLayer} />
        </Source>
        <Source id={`data2`} type="geojson" data={line}>
          <Layer {...getLayerLine} />
        </Source>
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
        <MapCost />
      </Map>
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
      "line-color": "#7A271A",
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
      "line-color": "#D92D20",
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
      "line-color": "#F79009",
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
              backgroundColor: "#F79009",
            }}
          />
          <TextInput fontSize={12} value="Moderate" />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 124,
              height: 14,
              backgroundColor: "#D92D20",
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
              backgroundColor: "#7A271A",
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
