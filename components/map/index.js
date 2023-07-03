import React, { useEffect, useState } from "react"
import mapboxgl from "mapbox-gl"
import { routedum } from "../../dummy/routedum"
import Image from "next/image"
import "./map.module.css"

export const Map = ({ filter, setFilter }) => {
  const [zoom, setZoom] = useState(11.5)
  // const getFilter = filter.length >= 1 ? filter.map((data) => data.label) : []
  // console.log("map", getFilter, filter)

  //try to fetch

  mapboxgl.accessToken =
    "pk.eyJ1Ijoia3Jpc3RpYW4yNyIsImEiOiJjbGZtN3d3aG0wOWF0NDNsbHdjZXRrd24zIn0.OekZakK-ssflmiDa2kdalw"

  const [selected, setSelected] = useState([])
  useEffect(() => {
    setSelected(() => localStorage.getItem("roadselected"))
    const map = new mapboxgl.Map({
      container: "mapoi", // Specify the container ID
      style: "mapbox://styles/mapbox/streets-v12", // Specify which map style to use
      center: [106.90066337585449, -6.169824990762937],
      zoom: 11.5, // Specify the starting zoom
      attributionControl: false,
    })
    map.addControl(new mapboxgl.NavigationControl(), "bottom-left")
    map.addControl(new mapboxgl.FullscreenControl(), "bottom-left")
    map.addControl(new mapboxgl.ScaleControl(), "bottom-right")
    map.on(
      "load",
      () => {
        map.addSource("datarou", {
          type: "geojson",
          data: routedum(),
        })

        map.addLayer({
          id: "routered",
          type: "line",
          source: "datarou",
          layout: {
            "line-join": "round",
            "line-cap": "round",
          },
          paint: {
            "line-color": "#FF0000",
            "line-width": 8,
            "line-opacity": 0.8,
          },
        })
      },
      [selected]
    )

    // selected = JSON.parse(localStorage.getItem("roadselected") || "[]");

    var changeroute = []
    map.on("mousemove", () => {
      // console.log("mouse", filter, "mouse", getFilter)
      var unpacke = JSON.parse(localStorage.getItem("roadselected") || "[]")
      changeroute = []
      for (let i = 0; i < Object.values(unpacke).length; i++) {
        let filterdata = routedum().features.filter(function (features) {
          return features.properties.Route_Name == unpacke[i].label
        })
        changeroute.push(filterdata)
      }

      var datafix = { type: "FeatureCollection", features: changeroute.flat() }

      try {
        map.getSource("datarou").setData(datafix)
      } catch {}
    })
  }, [])

  return (
    <>
      <link
        href="https://api.mapbox.com/mapbox-gl-js/v1.12.0/mapbox-gl.css"
        rel="stylesheet"
      />
      {/* traffic level */}
      <div
        className="px-3 py-2"
        style={{
          position: "absolute",
          top: "83%",
          left: "2%",
          height: "92px",
          zIndex: 100,
          backgroundColor: "white",
        }}
      >
        <div className="fw-bolder">Traffic Level</div>
        <div className="d-flex" style={{ marginTop: 10 }}>
          <div
            style={{
              width: 60,
              height: 14,
              backgroundColor: "#377D61",
              marginLeft: 2,
            }}
          />
          <div
            style={{
              width: 60,
              height: 14,
              backgroundColor: "#377D61",
              marginLeft: 2,
            }}
          />
          <div
            style={{
              width: 60,
              height: 14,
              backgroundColor: "#377D61",
              marginLeft: 2,
            }}
          />
          <div
            style={{
              width: 60,
              height: 14,
              backgroundColor: "#377D61",
              marginLeft: 2,
            }}
          />
          <div
            style={{
              width: 60,
              height: 14,
              backgroundColor: "#377D61",
              marginLeft: 2,
            }}
          />
          <div
            style={{
              width: 60,
              height: 14,
              backgroundColor: "#377D61",
              marginLeft: 2,
            }}
          />
          <div
            style={{
              width: 60,
              height: 14,
              backgroundColor: "#377D61",
              marginLeft: 2,
            }}
          />
        </div>
        <div className="d-flex" style={{ marginTop: 2 }}>
          <div
            style={{
              width: 60,
              height: 14,

              marginLeft: 2,
            }}
          >
            tes
          </div>
          <div
            style={{
              width: 60,
              height: 14,

              marginLeft: 2,
            }}
          >
            tes
          </div>
          <div
            style={{
              width: 60,
              height: 14,

              marginLeft: 2,
            }}
          >
            tes
          </div>
          <div
            style={{
              width: 60,
              height: 14,

              marginLeft: 2,
            }}
          >
            tes
          </div>
          <div
            style={{
              width: 60,
              height: 14,

              marginLeft: 2,
            }}
          >
            tes
          </div>
          <div
            style={{
              width: 60,
              height: 14,

              marginLeft: 2,
            }}
          >
            tes
          </div>
          <div
            style={{
              width: 60,
              height: 14,

              marginLeft: 2,
            }}
          >
            tes
          </div>
        </div>
      </div>
      {/* button */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "2%",
          zIndex: 100,
        }}
      >
        <div
          onClick={() => setZoom(zoom + 1)}
          style={{
            width: 44,
            height: 44,
            backgroundColor: "white",
          }}
          className="d-flex justify-content-center align-items-center"
        >
          <Image
            src="/icons/circleblue.svg"
            alt="/icons/circleblue.svg"
            height={12}
            width={12}
          />
        </div>
        <div
          style={{
            width: 44,
            height: 44,
            backgroundColor: "white",
          }}
          className="d-flex justify-content-center align-items-center"
        >
          <Image
            src="/icons/circleblue.svg"
            alt="/icons/circleblue.svg"
            height={12}
            width={12}
          />
        </div>
        <div
          style={{
            width: 44,
            height: 44,
            backgroundColor: "white",
          }}
          className="d-flex justify-content-center align-items-center"
        >
          <Image
            src="/icons/circleblue.svg"
            alt="/icons/circleblue.svg"
            height={12}
            width={12}
          />
        </div>
        <div
          style={{
            width: 44,
            height: 44,
            backgroundColor: "white",
          }}
          className="d-flex justify-content-center align-items-center"
        >
          <Image
            src="/icons/circleblue.svg"
            alt="/icons/circleblue.svg"
            height={12}
            width={12}
          />
        </div>
        <div
          style={{
            width: 44,
            height: 44,
            backgroundColor: "white",
          }}
          className="d-flex justify-content-center align-items-center"
        >
          <Image
            src="/icons/circleblue.svg"
            alt="/icons/circleblue.svg"
            height={12}
            width={12}
          />
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: "92%",
          left: "85%",
          zIndex: 100,
        }}
      >
        <div
          className="d-flex p-2 justify-content-between align-items-center rounded"
          style={{ backgroundColor: "white", fontSize: 10 }}
        >
          <div>Zoom: 10.54</div>
          <div>Lat, Long: -6.21885, 106.79648</div>
        </div>
      </div>
      <div
        id="mapoi"
        style={{ height: "100%" }}
        className="mapboxgl-ctrl-fullscreen"
      />
    </>
  )
}
