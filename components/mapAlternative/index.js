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
import { liveTraffic, liveTrafficV3 } from "../../api";
import { useSharedState } from "../../context/SharedStateContext";

export default function MapAlternative({ filter, count }) {
  const [zoom, setZoom] = useState(11);
  const [data, setData] = useState();
  const [line, setLine] = useState();
  const [miniReload, setMiniReload] = useState(false);
  const { sharedValue, cityDetail } = useSharedState();
  const [lngLat, setLngLat] = useState({
    lng: 106.80969,
    lat: -6.20008,
  });
  useEffect(() => {
    if (
      cityDetail &&
      Array.isArray(cityDetail.coordinates) &&
      cityDetail.coordinates.length >= 2
    ) {
      setLngLat((prevLngLat) => ({
        ...prevLngLat,
        lat: cityDetail.coordinates[0],
        lng: cityDetail.coordinates[1],
      }));
      setMiniReload((prevReload) => !prevReload); // More common toggle approach
    }
  }, [sharedValue, cityDetail]);

  const mapRef = useRef();

  const getLayerLine = {
    id: "Line1",
    type: "line",
    paint: {
      "line-opacity": 1,
      "line-color": ["get", "color"],
      "line-width": 8,
    },
  };

  const getLayer = {
    id: "layer1",
    type: "line",
    paint: {
      "line-opacity": count > 0 ? 0.5 : 1,
      "line-color": ["get", "color"],
      "line-width": 5,
    },
  };

  useEffect(() => {
    async function getLiveTraffic() {
      try {
        const trafficData =
          sharedValue === "jakarta"
            ? await liveTraffic()
            : await liveTrafficV3(sharedValue);

        // Check if trafficData and filter are valid
        if (!trafficData?.features || !filter || !filter[0]) {
          console.log("Invalid traffic data or filter", {
            trafficData,
            filter,
          });
          return;
        }

        const lines = {
          features: trafficData.features.filter(
            (f) => f.properties?.Route_Name === filter[0]?.value
          ),
          type: "FeatureCollection",
        };

        const propertiesLine = lines.features.map((f) => ({
          geometry: f.geometry,
          properties: {
            ...f.properties,
            color: f.properties.traffic.color,
          },
          type: "Feature",
        }));

        setLine({ features: propertiesLine, type: "FeatureCollection" });

        if (lines.features.length > 0) {
          const [lng, lat] = lines.features[0].geometry.coordinates[0][4];
          setLngLat({ lng, lat });
          setZoom(count > 0 ? 13 : 11);
        }

        const properties = trafficData.features.map((f) => ({
          geometry: f.geometry,
          properties: {
            ...f.properties,
            color: f.properties.traffic.color,
          },
          type: "Feature",
        }));

        setData({ features: properties, type: "FeatureCollection" });
      } catch (error) {
        console.log("error in MapAlternative", error);
      }
    }

    getLiveTraffic();
    const interval = setInterval(getLiveTraffic, 20000);
    return () => clearInterval(interval);
  }, [filter, count, sharedValue]);

  const onMapLoad = useCallback(() => {}, []);

  const commonMapView = (
    <Map
      onLoad={onMapLoad}
      ref={mapRef}
      initialViewState={{
        longitude: lngLat.lng,
        latitude: lngLat.lat,
        zoom: zoom,
        maxZoom: 15,
      }}
      onMove={(evt) => {
        const { zoom: z, longitude, latitude } = evt.viewState;
        const newZoom = Number(z.toFixed(2));
        const newLng = Number(longitude.toFixed(5));
        const newLat = Number(latitude.toFixed(5));

        setZoom((prev) => (prev !== newZoom ? newZoom : prev));
        setLngLat((prev) =>
          prev.lng !== newLng || prev.lat !== newLat
            ? { lng: newLng, lat: newLat }
            : prev
        );
      }}
      style={{ width: "100%", height: "100%" }}
      mapStyle="mapbox://styles/kyotokal/cljp4269t00r101o48q17er71"
      mapboxAccessToken="pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ"
    >
      {count > 0 && (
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

      {data && (
        <Source id="data1" type="geojson" data={data}>
          <Layer {...getLayer} />
        </Source>
      )}
      {line && (
        <Source id="data2" type="geojson" data={line}>
          <Layer {...getLayerLine} />
        </Source>
      )}

      <NavigationControl
        position="bottom-left"
        style={{
          position: "absolute",
          bottom: 130,
          left: "1vw",
          borderRadius: "0px 0px 5px 5px",
        }}
      />

      <FullscreenControl
        position="bottom-left"
        style={{
          position: "absolute",
          bottom: 217.4,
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
  );

  return (
    <>
      {" "}
      {miniReload ? (
        <React.Fragment key="map-reload">{commonMapView}</React.Fragment>
      ) : (
        commonMapView
      )}
    </>
  );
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
          <span className="fw-bold">Traffic Level: </span>
          Intensity
        </span>
      </div>

      <div className="d-flex mt-3">
        <Legend color="#12B76A" label="Light" />
        <Legend color="#F79009" label="Moderate" />
        <Legend color="#D92D20" label="Moderate Heavy" />
        <Legend color="#7A271A" label="Heavy" />
      </div>
    </div>
  );
}

function Legend({ color, label }) {
  return (
    <div style={{ marginLeft: 3 }}>
      <div style={{ width: 124, height: 14, backgroundColor: color }} />
      <span style={{ fontSize: 12 }}>{label}</span>
    </div>
  );
}
