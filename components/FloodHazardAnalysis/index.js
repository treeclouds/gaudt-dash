import React, { useState, useEffect, useRef } from "react";
import { TITILER_BASE_URL } from "../../api/saga";
import Map, {
  Layer,
  Source,
  NavigationControl,
  FullscreenControl,
} from "react-map-gl";
import { useSharedState } from "../../context/SharedStateContext";
import FloodRiskInfoPanel from "./components/FloodRiskInfoPanel";
import RasterLegend from "./components/RasterLegend";

const FloodHazardAnalysis = ({ parameter }) => {
  const mapRef = useRef();
  const [cogTiles, setCogTiles] = useState(null);
  const [cogOpacity, setCogOpacity] = useState(0.65);

  useEffect(() => {
    if (!parameter?.raster) return;

    setCogTiles(null); // clear old layer dulu pas ganti tab, biar gak nyangkut

    const { url, band, min, max, colormap } = parameter.raster;

    const tilejsonUrl =
      `${TITILER_BASE_URL}/cog/WebMercatorQuad/tilejson.json` +
      `?url=${encodeURIComponent(url)}` +
      `&bidx=${band}` +
      `&rescale=${min},${max}` +
      `&colormap_name=${colormap}` +
      `&resampling_method=bilinear`;

    fetch(tilejsonUrl)
      .then((res) => {
        if (!res.ok) throw new Error(`TiTiler returned HTTP ${res.status}`);
        return res.json();
      })
      .then((tilejson) => {
        setCogTiles(tilejson.tiles);

        // if (tilejson.bounds && mapRef.current) {
        //   mapRef.current.getMap().fitBounds(
        //     [
        //       [tilejson.bounds[0], tilejson.bounds[1]],
        //       [tilejson.bounds[2], tilejson.bounds[3]],
        //     ],
        //     { padding: 40 },
        //   );
        // }
      })
      .catch((err) => console.error("Failed to load TiTiler:", err));
  }, [parameter]);

  const [miniReload, setMiniReload] = useState(false);

  const [viewport, setViewport] = useState({
    width: "100%",
    height: "100vh",
    latitude: -6.17468,
    longitude: 106.82744,
    zoom: 10,
  });

  const { sharedValue, cityDetail } = useSharedState();
  const token =
    "pk.eyJ1Ijoia3Jpc3RpYW4yNyIsImEiOiJjbGZtN3d3aG0wOWF0NDNsbHdjZXRrd24zIn0.OekZakK-ssflmiDa2kdalw";

  useEffect(() => {
    if (
      cityDetail &&
      Array.isArray(cityDetail.coordinates) &&
      cityDetail.coordinates.length >= 2
    ) {
      setViewport((prevViewport) => ({
        ...prevViewport,
        latitude: cityDetail.coordinates[0],
        longitude: cityDetail.coordinates[1],
      }));
      setMiniReload((prevReload) => !prevReload);
    }
  }, [sharedValue, cityDetail]);

  const commonMapView = (
    <Map
      initialViewState={{
        longitude: viewport.longitude,
        latitude: viewport.latitude,
        zoom: viewport.zoom,
      }}
      ref={mapRef}
      mapStyle="mapbox://styles/mapbox/streets-v12"
      mapboxAccessToken={token}
    >
      <NavigationControl
        position="bottom-left"
        style={{
          position: "fixed",
          bottom: 30,
          left: "1vw",
          borderRadius: " 0px 0px 5px 5px",
        }}
      />
      <FullscreenControl
        position="bottom-left"
        style={{
          position: "fixed",
          bottom: 118,
          left: "1vw",
          borderBottom: 0,
          borderRadius: "5px 5px 0 0",
        }}
      />
      {cogTiles && (
        <Source id="cog-source" type="raster" tiles={cogTiles} tileSize={256}>
          <Layer
            id="cog-layer"
            type="raster"
            paint={{ "raster-opacity": cogOpacity }}
          />
        </Source>
      )}

      {parameter?.raster && (
        <RasterLegend raster={parameter.raster} title={parameter.title} />
      )}
    </Map>
  );

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "65% 35%", // 2 kolom: map 65%, panel 35%
        height: "calc(100vh - 116px)", // height di-set SEKALI di parent grid
      }}
    >
      <div style={{ position: "relative", flex: "1 1 65%" }}>
        {miniReload ? (
          <React.Fragment key="map-reload">{commonMapView}</React.Fragment>
        ) : (
          commonMapView
        )}

        <div
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            background: "#111",
            color: "#eee",
            padding: 10,
            borderRadius: 6,
            fontFamily: "sans-serif",
            fontSize: 12,
            zIndex: 1,
          }}
        >
          Opacity: {Math.round(cogOpacity * 100)}%
          <br />
          <input
            type="range"
            min={0}
            max={100}
            value={cogOpacity * 100}
            onChange={(e) => setCogOpacity(e.target.value / 100)}
            style={{ width: 120 }}
          />
        </div>
      </div>

      {parameter && (
        <div style={{ flex: "1 1 35%", overflowY: "auto" }}>
          <FloodRiskInfoPanel config={parameter} />
        </div>
      )}
    </div>
  );
};

export default FloodHazardAnalysis;
