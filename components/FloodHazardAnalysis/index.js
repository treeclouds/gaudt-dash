import React, { useState, useEffect, useRef, useMemo } from "react";
import { circle as turfCircle } from "@turf/turf";
import {
  TITILER_BASE_URL,
  postHazardBoundaryFunction,
  postRailRouteFunction,
  postRailStopFunction,
  postRailBufferFunction,
} from "../../api/saga";
import Map, {
  Layer,
  Source,
  Marker,
  Popup,
  NavigationControl,
  FullscreenControl,
} from "react-map-gl";
import FmdGoodIcon from "@mui/icons-material/FmdGood";

import { useSharedState } from "../../context/SharedStateContext";
import FloodRiskInfoPanel from "./components/FloodRiskInfoPanel";
import RasterLegend from "./components/RasterLegend";
import ViewToggle from "./components/ViewToggle";
import GoogleAddressSearch from "../global/GoogleAddressSearch";
import {
  colorHazard,
  ROUTE_COLORS,
  buildCategoricalMatch,
  RAIL_ROUTE_COLORS,
  DEFAULT_RAIL_COLOR,
  RAIL_LEGEND,
} from "./constants";

const FloodHazardAnalysis = ({ parameter }) => {
  const mapRef = useRef();
  const { sharedValue, cityDetail } = useSharedState();

  const [hazardBoundary, setHazardBoundary] = useState(null);
  const [railRoute, setRailRoute] = useState(null);
  const [railStop, setRailStop] = useState(null);
  const [railBuffer, setRailBuffer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // view switcher: 'hazard' = Image A (hazard boundary), 'railBuffer' = Image B (rail buffer + hazard-colored stops)
  const [viewMode, setViewMode] = useState("hazard");

  // address search marker — additional feature, independent of hazard layers
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [showTooltip, setShowTooltip] = useState(false);

  // rail-stop click marker — one at a time, moves on each click
  const [selectedRailStop, setSelectedRailStop] = useState(null);

  useEffect(() => {
    if (!sharedValue) return;

    let ignore = false;
    const payload = { city: sharedValue };
    const payload2 = { city: sharedValue, distance: 1000 }; // buffer distance in meters

    const fetchAll = async () => {
      setLoading(true);
      setErrors({});
      // kosongkan data kota sebelumnya supaya tidak tampil data lama
      setHazardBoundary(null);
      setRailRoute(null);
      setRailStop(null);
      setRailBuffer(null);
      // clear address-search marker too (layers are untouched)
      setSelectedPlace(null);
      setShowTooltip(false);
      setSelectedRailStop(null);

      const [boundary, route, stop, buffer] = await Promise.allSettled([
        postHazardBoundaryFunction(payload),
        postRailRouteFunction(payload),
        postRailStopFunction(payload),
        postRailBufferFunction(payload2),
      ]);

      if (ignore) return;

      const newErrors = {};

      if (boundary.status === "fulfilled") {
        setHazardBoundary(boundary.value?.data ?? null);
      } else {
        console.error("Error fetching hazard boundary:", boundary.reason);
        newErrors.hazardBoundary = boundary.reason;
      }

      if (route.status === "fulfilled") {
        setRailRoute(route.value?.data ?? null);
        console.log("Rail route fetched successfully:", route.value?.data);
      } else {
        console.error("Error fetching rail route:", route.reason);
        newErrors.railRoute = route.reason;
      }

      if (stop.status === "fulfilled") {
        setRailStop(stop.value?.data ?? null);
      } else {
        console.error("Error fetching rail stop:", stop.reason);
        newErrors.railStop = stop.reason;
      }

      if (buffer.status === "fulfilled") {
        setRailBuffer(buffer.value?.data ?? null);
        console.log("Rail buffer fetched successfully:", buffer.value?.data);
      } else {
        console.error("Error fetching rail buffer:", buffer.reason);
        newErrors.railBuffer = buffer.reason;
      }

      setErrors(newErrors);
      setLoading(false);
    };

    fetchAll();

    return () => {
      ignore = true;
    };
  }, [sharedValue]);

  const [miniReload, setMiniReload] = useState(false);

  const [viewport, setViewport] = useState({
    width: "100%",
    height: "100vh",
    latitude: -6.17468,
    longitude: 106.82744,
    zoom: 10,
  });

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

  const handlePlaceSelect = (detail) => {
    setSelectedPlace(detail);
    setShowTooltip(false);
  };

  const handleRailStopClick = (event) => {
    const feature = event.features && event.features[0];
    if (!feature) return;
    const [lng, lat] = feature.geometry.coordinates;
    console.log(feature.properties?.stop_name, { lat, lng });
    setSelectedRailStop({ lng, lat, stop_name: feature.properties?.stop_name });
  };

  const handleRailStopEnter = (event) => {
    if (event.features?.length) {
      const canvas = mapRef.current?.getCanvas();
      if (canvas) canvas.style.cursor = "pointer";
    }
  };

  const handleRailStopLeave = () => {
    const canvas = mapRef.current?.getCanvas();
    if (canvas) canvas.style.cursor = "grab";
  };

  const selectedStopCircle = useMemo(() => {
    if (!selectedRailStop) return null;
    return turfCircle([selectedRailStop.lng, selectedRailStop.lat], 1, {
      steps: 64,
      units: "kilometers",
    });
  }, [selectedRailStop]);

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
      onClick={handleRailStopClick}
      onMouseEnter={handleRailStopEnter}
      onMouseLeave={handleRailStopLeave}
      interactiveLayerIds={["rail-stop-circle"]}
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

      {/* Hazard boundary — orange/brown choropleth colored by `hazard` score (bottom-most layer) */}
      {hazardBoundary && (
        <Source id="hazard-boundary" type="geojson" data={hazardBoundary}>
          <Layer
            id="hazard-boundary-fill"
            type="fill"
            layout={{
              visibility: viewMode === "hazard" ? "visible" : "none",
            }}
            paint={{
              "fill-color": [
                "interpolate",
                ["linear"],
                ["get", "hazard"],
                ...colorHazard.flatMap(({ value, color }) => [value, color]),
              ],
              "fill-opacity": 0.6,
            }}
          />
          <Layer
            id="hazard-boundary-line"
            type="line"
            layout={{
              visibility: viewMode === "hazard" ? "visible" : "none",
            }}
            paint={{
              "line-color": "#b30000",
              "line-width": 0.5,
              "line-opacity": 0.5,
            }}
          />
        </Source>
      )}

      {/* Rail route — black in Image A, colored by route_long in Image B */}
      {railRoute && (
        <Source id="rail-route" type="geojson" data={railRoute}>
          <Layer
            id="rail-route-line"
            type="line"
            layout={{
              "line-join": "round",
              "line-cap": "round",
            }}
            paint={{
              "line-color":
                viewMode === "hazard"
                  ? "#1a1a1a"
                  : [
                      "match",
                      ["get", "route_long"],
                      ...Object.entries(RAIL_ROUTE_COLORS).flat(),
                      DEFAULT_RAIL_COLOR,
                    ],
              "line-width": viewMode === "hazard" ? 2 : 7,
            }}
          />
        </Source>
      )}

      {/* Rail buffer — dashed colored zones per route_id (Image B only) */}
      {viewMode === "railBuffer" && railBuffer && (
        <Source id="rail-buffer" type="geojson" data={railBuffer}>
          <Layer
            id="rail-buffer-fill"
            type="fill"
            paint={{
              "fill-color": [
                "match",
                ["get", "route_id"],
                ...buildCategoricalMatch(
                  railBuffer.features,
                  "route_id",
                  ROUTE_COLORS,
                ),
                "#999999",
              ],
              "fill-opacity": 0,
            }}
          />
          <Layer
            id="rail-buffer-line"
            type="line"
            paint={{
              "line-color": [
                "match",
                ["get", "route_id"],
                ...buildCategoricalMatch(
                  railBuffer.features,
                  "route_id",
                  ROUTE_COLORS,
                ),
                "#999999",
              ],
              "line-width": 2,
              "line-dasharray": [3, 3],
            }}
          />
        </Source>
      )}

      {/* Rail stop — black in Image A, hazard-colored in Image B */}
      {railStop && (
        <Source id="rail-stop" type="geojson" data={railStop}>
          <Layer
            id="rail-stop-circle"
            type="circle"
            paint={
              viewMode === "hazard"
                ? {
                    "circle-radius": 5,
                    "circle-color": "#1a1a1a",
                    "circle-stroke-width": 1.5,
                    "circle-stroke-color": "#ffffff",
                  }
                : {
                    "circle-radius": 5,
                    "circle-color": [
                      "interpolate",
                      ["linear"],
                      ["get", "hazard"],
                      ...colorHazard.flatMap(({ value, color }) => [
                        value,
                        color,
                      ]),
                    ],
                    "circle-stroke-width": 1,
                    "circle-stroke-color": "#ffffff",
                  }
            }
          />
        </Source>
      )}

      {viewMode === "hazard" && hazardBoundary && (
        <RasterLegend colorScale={colorHazard} title={parameter?.title} />
      )}

      {/* Rail-stop click marker (moves on each click) */}
      {selectedRailStop && (
        <Marker
          longitude={selectedRailStop.lng}
          latitude={selectedRailStop.lat}
          anchor="bottom"
        >
          <FmdGoodIcon
            style={{
              color: "#059669",
              fontSize: 32,
              filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.3))",
            }}
          />
        </Marker>
      )}

      {/* Radius circle around the clicked rail stop */}
      {selectedStopCircle && (
        <Source id="rail-stop-radius" type="geojson" data={selectedStopCircle}>
          <Layer
            id="rail-stop-radius-fill"
            type="fill"
            paint={{
              "fill-color": "#3b82f6",
              "fill-opacity": 0.4,
            }}
          />
          <Layer
            id="rail-stop-radius-outline"
            type="line"
            paint={{
              "line-color": "#2563eb",
              "line-width": 2,
              "line-dasharray": [3, 3],
            }}
          />
        </Source>
      )}

      {/* Address-search marker (independent of hazard layers) */}
      {selectedPlace && (
        <>
          <Marker
            longitude={selectedPlace.longitude}
            latitude={selectedPlace.latitude}
            anchor="bottom"
          >
            <div
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
              style={{ cursor: "pointer", display: "flex" }}
            >
              <FmdGoodIcon
                style={{
                  color: "#ff0000",
                  fontSize: 32,
                  filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.3))",
                }}
              />
            </div>
          </Marker>

          {showTooltip && (
            <Popup
              longitude={selectedPlace.longitude}
              latitude={selectedPlace.latitude}
              anchor="bottom"
              offset={[0, -36]}
              closeButton={false}
              closeOnClick={false}
            >
              <div style={{ fontSize: 12, maxWidth: 220, color: "#222" }}>
                {selectedPlace.displayName}
              </div>
            </Popup>
          )}
        </>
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

        {/* Address search overlay — top-left, clears on city switch */}
        {sharedValue && (
          <div
            style={{
              position: "absolute",
              top: 10,
              left: 10,
              width: 320,
              zIndex: 20,
            }}
          >
            <GoogleAddressSearch
              key={sharedValue}
              placeholder="Search address..."
              city={sharedValue}
              onSelect={handlePlaceSelect}
            />
          </div>
        )}

        {/* A/B view toggle — below the address search */}
        {sharedValue && (
          <div
            style={{
              position: "absolute",
              top: 66,
              left: 10,
              zIndex: 20,
            }}
          >
            <ViewToggle
              value={viewMode}
              onChange={setViewMode}
              options={[
                { value: "hazard", label: "Hazard View" },
                { value: "railBuffer", label: "Rail Buffer" },
              ]}
            />
          </div>
        )}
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
