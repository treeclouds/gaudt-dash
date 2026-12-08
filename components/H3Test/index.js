import "mapbox-gl/dist/mapbox-gl.css";
import Image from "next/image";
import React, { useEffect, useMemo, useState } from "react";
import Map, {
  Layer,
  Marker,
  Source,
  FullscreenControl,
  NavigationControl,
} from "react-map-gl";
import { h3ToGeoBoundary } from "h3-js";
import { useSharedState } from "../../context/SharedStateContext";

const H3_URL =
  "https://nksg-public-287859419943-ap-southeast-1-an.s3.ap-southeast-1.amazonaws.com/tlc2027/gaudt_data/singapore_h3_res9_vulnerability.json";

// Turbo, same palette as the flood rasters.
const H3_COLORS = [
  "#30123b",
  "#2b8aef",
  "#1ae0b8",
  "#7bf03b",
  "#fac03a",
  "#ed5a1a",
  "#7a0403",
];

const AccessibilityMenu = () => {
  const [miniReload, setMiniReload] = useState(false);
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

  const [rows, setRows] = useState(null);

  const [viewport, setViewport] = useState({
    longitude: 103.8607,
    latitude: 1.283,
    zoom: 11,
  });

  const handleMapClick = (event) => {
    setViewport({
      ...viewport,
      longitude: event.lngLat.lng,
      latitude: event.lngLat.lat,
    });
  };

  const { sharedValue, cityDetail } = useSharedState();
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

  useEffect(() => {
    let ignore = false;

    fetch(H3_URL)
      .then((res) => res.json())
      .then((data) => {
        if (ignore) return;
        const list = Array.isArray(data) ? data : data?.features ?? [];
        console.log(`[H3] ${list.length} cells loaded`);
        setRows(list);
      })
      .catch((err) => console.error("[H3] load failed", err));

    return () => {
      ignore = true;
    };
  }, []);

  // h3_index -> polygon. The payload carries no geometry; H3 is a bit-packed
  // coordinate, so h3ToGeoBoundary rebuilds the ring locally.
  const { geoJson, colorExpression } = useMemo(() => {
    if (!Array.isArray(rows) || !rows.length) {
      return { geoJson: null, colorExpression: null };
    }

    const features = [];
    for (const row of rows) {
      const ring = h3ToGeoBoundary(row.h3_index).map(([lat, lng]) => [
        lng,
        lat,
      ]);
      ring.push(ring[0]);

      features.push({
        type: "Feature",
        properties: { vulnerability_index: row.vulnerability_index },
        geometry: { type: "Polygon", coordinates: [ring] },
      });
    }

    // Equal-count classes. vulnerability_index runs 0.000002 .. 33.4 (median
    // 0.0017), so a linear ramp would paint ~74% of the cells one colour.
    const values = rows
      .map((row) => row.vulnerability_index)
      .filter((v) => typeof v === "number" && Number.isFinite(v))
      .sort((a, b) => a - b);

    const breaks = [];
    for (let i = 1; i < H3_COLORS.length; i += 1) {
      const value = values[Math.floor((i / H3_COLORS.length) * values.length)];
      if (
        value !== undefined &&
        (!breaks.length || value > breaks[breaks.length - 1])
      ) {
        breaks.push(value);
      }
    }

    return {
      geoJson: { type: "FeatureCollection", features },
      colorExpression: [
        "step",
        ["get", "vulnerability_index"],
        H3_COLORS[0],
        ...breaks.flatMap((value, i) => [value, H3_COLORS[i + 1]]),
      ],
    };
  }, [rows]);

  const commonMapView = (
    <Map
      initialViewState={{
        longitude: viewport.longitude,
        latitude: viewport.latitude,
        zoom: viewport.zoom,
      }}
      style={{ height: "100vh", width: "100%" }}
      mapStyle="mapbox://styles/kyotokal/cllvrk8jq00dw01r4a4v9bxji"
      mapboxAccessToken={token}
      onClick={handleMapClick}
    >
      <NavigationControl
        position="bottom-left"
        style={{
          position: "fixed",
          bottom: 60 - -70,
          left: "1vw",

          borderRadius: " 0px 0px 5px 5px",
        }}
      />
      <FullscreenControl
        position="bottom-left"
        style={{
          position: "fixed",
          bottom: 147.4 - -70,

          left: "1vw",
          borderBottom: 0,
          borderRadius: "5px 5px 0 0",
        }}
      />

      {geoJson && (
        <Source id="h3-cells" type="geojson" data={geoJson}>
          <Layer
            id="h3-cells-fill"
            type="fill"
            paint={{
              "fill-color": colorExpression,
              "fill-opacity": 0.7,
            }}
          />
        </Source>
      )}

      <Marker latitude={viewport.latitude} longitude={viewport.longitude}>
        <div style={{ color: "blue", fontSize: "24px" }}>
          <Image src="/icons/anchor.svg" alt="Icon" width={30} height={30} />
        </div>
      </Marker>
    </Map>
  );
  return (
    <>
      <div>
        {miniReload ? (
          <React.Fragment key="map-reload">{commonMapView}</React.Fragment>
        ) : (
          commonMapView
        )}
      </div>
    </>
  );
};

export default AccessibilityMenu;
