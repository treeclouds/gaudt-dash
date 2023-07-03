import Image from "next/image"
import React, { useEffect } from "react"
import { Layer, Map, Marker, Source, useMap } from "react-map-gl"

function MapTrial() {
  const { current: map } = useMap()
  console.log(map)
  useEffect(() => {
    // const loadImage = () => {
    //   map.loadImage(`/icons/circlebluedashed.svg`, (error, image) => {
    //     if (error) throw error
    //     if (!map.hasImage("blue-dashed"))
    //       map.addImage("blue-dashed", image, { sdf: true })
    //   })
    // }
    // loadImage()
  }, [])

  const geojson = {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        geometry: {
          type: "Point",
          coordinates: [106.79705248000005, -6.2568385389999435],
        },
      },
    ],
  }

  const layerStyle = {
    id: "point",
    type: "circle",
    paint: {
      "circle-radius": 10,
      "circle-color": "#007cbf",
    },
  }

  return (
    <div>
      <Map
        id="map"
        initialViewState={{
          longitude: 106.79705248000005,
          latitude: -6.256838538999944,
          zoom: 12,
        }}
        style={{ width: "100%", height: "100vh" }}
        mapStyle="mapbox://styles/mapbox/streets-v12"
        mapboxAccessToken="pk.eyJ1IjoibGVqYWFwcmlhbnphIiwiYSI6ImNsamNjaHozZDF6ZnUzcXFnMjF4eWI5bTcifQ.K_ZWNnxc7ZKrz3q_xgVN8g"
      >
        {/* <Source id="my-data" type="geojson" data={geojson}>
          <Layer {...layerStyle} />
        </Source> */}
        <Source id="my-data" type="geojson" data={geojson}>
          <Layer {...layerStyle} />
        </Source>
        {/* <Marker
          longitude={106.79705248000005}
          latitude={-6.256838538999944}
          anchor="bottom"
        >
          <Image
            src={`/icons/circlebluedashed.svg`}
            height={50}
            width={50}
            alt={`/icons/circlebluedashed.svg`}
          />
        </Marker> */}
      </Map>
      <img src={`/icons/circlebluedashed.svg`} style={{ height: 50 }} />
    </div>
  )
}

export default MapTrial
