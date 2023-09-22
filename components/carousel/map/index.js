import React, { useState } from "react"
import { useEffect } from "react"
import mapboxgl from "mapbox-gl"
import { location } from "../../../dummy/location"
import styles from "./map.module.css"
import { Map } from "react-map-gl"

export const CraouselMap = () => {
  const [zoom, setZoom] = useState(12)
  const [lngLat, setlngLat] = useState({
    lng: 106.79734288671153,
    lat: -6.256775393506828,
  })
  mapboxgl.accessToken =
    "pk.eyJ1Ijoia3Jpc3RpYW4yNyIsImEiOiJjbGZtN3d3aG0wOWF0NDNsbHdjZXRrd24zIn0.OekZakK-ssflmiDa2kdalw"
  var clicks = 0

  let map

  // useEffect(() => {
  //   map = new mapboxgl.Map({
  //     container: "mapoi",
  //     // Choose from Mapbox's core styles, or make your own style with Mapbox Studio
  //     style: "mapbox://styles/mapbox/dark-v11",
  //     center: [-74.0315, 40.6989],
  //     maxZoom: 16,
  //     minZoom: 9,
  //     zoom: 9.68,
  //   })

  //   map.on("load", () => {
  //     map.addSource("boroughs", {
  //       type: "vector",
  //       url: "mapbox://mapbox.8ibmsn6u",
  //     })
  //     map.addLayer(
  //       {
  //         id: "highlight",
  //         type: "fill",
  //         source: "boroughs",
  //         "source-layer": "original",
  //         paint: {
  //           "fill-color": "#fd6b50",
  //           "fill-opacity": 0.25,
  //         },
  //         filter: ["==", "borocode", ""],
  //       },
  //       "road-label" // Place polygon under labels.
  //     )
  //     map.flyTo(location()[clicks].camera)
  //   })
  // }, [])
  function onClickup() {
    try {
      clicks += 1

      flyto(clicks)
    } catch {
      clicks = 1
    }
  }
  function onClickdown() {
    try {
      if (clicks == 0) {
        clicks = 0
      }
      clicks -= 1

      flyto(clicks)
    } catch {
      clicks += 1
    }
  }

  function flyto(index) {
    map.flyTo(location()[index].camera)
    const title = document.getElementById("location-title")
    title.innerHTML = `<div style="font-size:10px"> ${
      location()[index].title
    } </div>`
    const description = document.getElementById("location-description")
  }

  return (
    <>
      <link
        href="https://api.mapbox.com/mapbox-gl-js/v1.12.0/mapbox-gl.css"
        rel="stylesheet"
      />
      <div
        className="mt-3 mb-3 fw-bolder"
        style={{ fontSize: "16px", lineHeight: "24px", fontFamily: "Inter" }}
      >
        Mini Map
      </div>
      <Map
        initialViewState={{
          longitude: lngLat.lng,
          latitude: lngLat.lat,
          zoom: zoom,
          maxZoom:15,

        }}
        style={{ height: "40vh", borderRadius: "10px" }}
        mapStyle="mapbox://styles/mapbox/dark-v11"
        mapboxAccessToken="pk.eyJ1Ijoia3Jpc3RpYW4yNyIsImEiOiJjbGZtN3d3aG0wOWF0NDNsbHdjZXRrd24zIn0.OekZakK-ssflmiDa2kdalw"
      >
        <a className={`${styles.prev}`} onClick={onClickdown}>
          &#10094;
        </a>
        <a className={`${styles.next}`} onClick={onClickup}>
          &#10095;
        </a>
        <div className={`${styles.mapOverlayContainer}`}>
          <div className={`${styles.mapOverlay}`}>
            <p id="location-title">Empty</p>
            <p id="location-description"></p>
          </div>
        </div>
      </Map>
    </>
  )
}
