import React, { useState, useEffect, useRef, useMemo } from "react";
import { circle as turfCircle } from "@turf/turf";
import {
  TITILER_BASE_URL,
  postHazardBoundaryFunction,
  postRailRouteFunction,
  postRailStopFunction,
  postRailBufferFunction,
  postElevationFunction,
  postStationProfileFunction,
  postHazardStatsFunction,
  postHazardStationLevelsFunction,
  postFloodRainFunction,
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
import RailLegend from "./components/RailLegend";
import ViewToggle from "./components/ViewToggle";
import GoogleAddressSearch from "../global/GoogleAddressSearch";
import { LoadingGeometryLayer } from "../../utils/formatter";
import {
  colorHazard,
  ROUTE_COLORS,
  buildCategoricalMatch,
  RAIL_ROUTE_COLORS,
  DEFAULT_RAIL_COLOR,
  RAIL_LEGEND,
  SLOPE_CONFIG,
  colorElevation,
  colorSlope,
} from "./constants";

const FloodHazardAnalysis = ({ parameter }) => {
  const mapRef = useRef();
  const { sharedValue, cityDetail } = useSharedState();

  const [hazardBoundary, setHazardBoundary] = useState(null);
  const [railRoute, setRailRoute] = useState(null);
  const [railStop, setRailStop] = useState(null);
  const [railBuffer, setRailBuffer] = useState(null);
  const [elevation, setElevation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // view switcher: 'hazard' = Risk Analysis, 'railBuffer' = Data Layers, 'slope' = slope raster, 'elevation' = elevation contours
  const [viewMode, setViewMode] = useState("hazard");

  // rail/transit layers are only shown in the two transit-aware views (Risk Analysis / Data Layers)
  const showTransit = viewMode === "hazard" || viewMode === "railBuffer";

  // Hazard boundary fill/line + RasterLegend share one toggle — default on
  // since the hazard choropleth is the headline layer in Risk Analysis.
  const [hazardBoundaryVisible, setHazardBoundaryVisible] = useState(true);

  // address search marker — additional feature, independent of hazard layers
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [showTooltip, setShowTooltip] = useState(false);

  //dataSummary
  const [dataSummary, setDataSummary] = useState({});

  // rail-stop click marker — one at a time, moves on each click
  const [selectedRailStop, setSelectedRailStop] = useState(null);

  // Station-profile fetch state. /haz/station_profile is ~1s on its own, but
  // the BE serialises requests, so a click that lands while the mount batch is
  // still in flight waits seconds behind it. The panel needs to say so instead
  // of silently keeping the previously clicked stop on screen.
  const [profileLoading, setProfileLoading] = useState(false);
  // Holds the AbortController of the in-flight profile request so a newer click
  // can cancel it (last click wins).
  const profileAbortRef = useRef(null);

  useEffect(() => {
    if (!sharedValue) return;

    let ignore = false;
    const payload = { city: sharedValue };
    const payload2 = { city: sharedValue, distance: 1000 }; // buffer distance in meters

    const fetchAll = async () => {
      setLoading(true);
      setErrors({});
      setHazardBoundary(null);
      setRailRoute(null);
      setRailStop(null);
      setRailBuffer(null);
      setElevation(null);
      setSelectedPlace(null);
      setShowTooltip(false);
      setSelectedRailStop(null);

      const [
        boundary,
        route,
        stop,
        buffer,
        elevation,
        hazardStats,
        hazardStationLevels,
        floodRain,
      ] = await Promise.allSettled([
        postHazardBoundaryFunction(payload),
        postRailRouteFunction(payload),
        postRailStopFunction(payload),
        postRailBufferFunction(payload2),
        postElevationFunction(payload),
        postHazardStatsFunction(payload),
        postHazardStationLevelsFunction(payload),
        postFloodRainFunction(payload),
      ]);

      if (ignore) return;

      const newErrors = {};

      if (boundary.status === "fulfilled") {
        setHazardBoundary(boundary.value?.data ?? null);
      } else {
        console.error("Error fetching hazard boundary:", boundary.reason);
        newErrors.hazardBoundary = boundary.reason;
      }
      if (hazardStats.status === "fulfilled") {
        setDataSummary((prevSummary) => ({
          ...prevSummary,
          hazardStats: hazardStats.value?.data ?? null,
        }));
      } else {
        console.error("Error fetching hazard stats:", hazardStats.reason);
        newErrors.hazardStats = hazardStats.reason;
      }

      if (hazardStationLevels.status === "fulfilled") {
        setDataSummary((prevSummary) => ({
          ...prevSummary,
          hazardStationLevels: hazardStationLevels.value?.data ?? null,
        }));
      } else {
        console.error(
          "Error fetching hazard station levels:",
          hazardStationLevels.reason,
        );
        newErrors.hazardStationLevels = hazardStationLevels.reason;
      }

      if (route.status === "fulfilled") {
        setRailRoute(route.value?.data ?? null);
      } else {
        console.error("Error fetching rail route:", route.reason);
        newErrors.railRoute = route.reason;
      }
      if (floodRain.status === "fulfilled") {
        setDataSummary((prevSummary) => ({
          ...prevSummary,
          floodRain: floodRain.value?.data ?? null,
        }));
      } else {
        console.error("Error fetching flood rain:", floodRain.reason);
        newErrors.floodRain = floodRain.reason;
      }

      if (stop.status === "fulfilled") {
        setRailStop(stop.value?.data ?? null);
      } else {
        console.error("Error fetching rail stop:", stop.reason);
        newErrors.railStop = stop.reason;
      }

      if (buffer.status === "fulfilled") {
        setRailBuffer(buffer.value?.data ?? null);
      } else {
        console.error("Error fetching rail buffer:", buffer.reason);
        newErrors.railBuffer = buffer.reason;
      }

      if (elevation.status === "fulfilled") {
        setElevation(elevation.value?.data ?? null);
      } else {
        console.error("Error fetching elevation:", elevation.reason);
        newErrors.elevation = elevation.reason;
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

  // Single entry point for every station-profile fetch — the map click and the
  // Highest / Lowest cards in the panel both come through here.
  //
  // The BE serves one request at a time, so a profile call started while
  // another is in flight queues behind it. Cancelling the previous request on
  // every new click means last click wins: a stale response can never overwrite
  // the panel, and an old request finishing late can't clear the spinner for
  // the stop the user actually just clicked.
  const loadStationProfile = async ({ lat, lng, stop_name, route_id }) => {
    if (profileAbortRef.current) profileAbortRef.current.abort();

    const controller = new AbortController();
    profileAbortRef.current = controller;

    setProfileLoading(true);

    try {
      const result = await postStationProfileFunction(
        { lat, lng, distance: 400, city: sharedValue },
        controller.signal,
      );

      if (controller.signal.aborted) return;

      if (result?.data) {
        setDataSummary((prevSummary) => ({
          ...prevSummary,
          stationProfileData: { ...result.data, stop_name, route_id },
        }));
      }
    } catch (error) {
      // An abort surfaces here as a cancellation — not worth logging.
      if (!controller.signal.aborted) {
        console.error("Failed to fetch station profile:", error);
      }
    } finally {
      if (profileAbortRef.current === controller) {
        profileAbortRef.current = null;
        setProfileLoading(false);
      }
    }
  };

  const handleRailStopClick = (event) => {
    const feature = event.features?.[0];
    if (!feature) return;

    const [lng, lat] = feature.geometry.coordinates;
    const stop_name = feature.properties?.stop_name;

    setSelectedRailStop({ lng, lat, stop_name });

    loadStationProfile({ lat, lng, stop_name });
  };

  // Called when the user clicks "Highest hazard" or "Lowest hazard" in the
  // info panel. BE gives us lat/lng directly (no coord lookup needed), so we
  // just set the marker, fly the map, and fetch the station profile — same
  // flow as clicking a stop on the map.
  const handleSelectStation = (station) => {
    if (!station) return;

    const { lat, lng, stop_name } = station;

    setSelectedRailStop({ lng, lat, stop_name });

    if (mapRef.current?.flyTo) {
      mapRef.current.flyTo({
        center: [lng, lat],
        zoom: 14,
        duration: 800,
      });
    }

    loadStationProfile({ lat, lng, stop_name });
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

  const slopeTilejsonUrl = useMemo(() => {
    const params = new URLSearchParams({
      url: SLOPE_CONFIG.url,
      bidx: String(SLOPE_CONFIG.band),
      rescale: `${SLOPE_CONFIG.min},${SLOPE_CONFIG.max}`,
      colormap_name: SLOPE_CONFIG.colormap,
    });
    return `${TITILER_BASE_URL}/cog/WebMercatorQuad/tilejson.json?${params}`;
  }, []);

  const commonMapView = (
    <Map
      initialViewState={{
        longitude: viewport.longitude,
        latitude: viewport.latitude,
        zoom: viewport.zoom,
      }}
      ref={mapRef}
      // Greyscale land + blue water. light-v11 already has muted land palette,
      // so we only need to override the water layers to get the desired contrast.
      // Per-layer paint overrides live in onLoad so they survive style re-loads.
      mapStyle="mapbox://styles/mapbox/light-v11"
      mapboxAccessToken={token}
      onLoad={(e) => {
        const map = e.target;
        map.setPaintProperty("water", "fill-color", "#4a90d9");
        map.setPaintProperty("waterway", "line-color", "#4a90d9");
        // waterway-label text is blue in light-v11 — unreadable on the now-blue
        // water polygons. Force white so river/creek labels stay legible.
        map.setPaintProperty("waterway-label", "text-color", "#ffffff");
      }}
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

      {/* Hazard boundary — orange/brown choropleth colored by `hazard` score (bottom-most layer).
          Visibility is gated by `hazardBoundaryVisible` so the Map Layers toggle
          in the panel can fade both fill + line together. */}
      {hazardBoundary && (
        <Source id="hazard-boundary" type="geojson" data={hazardBoundary}>
          <Layer
            id="hazard-boundary-fill"
            type="fill"
            layout={{
              visibility:
                viewMode === "hazard" && hazardBoundaryVisible
                  ? "visible"
                  : "none",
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
              visibility:
                viewMode === "hazard" && hazardBoundaryVisible
                  ? "visible"
                  : "none",
            }}
            paint={{
              "line-color": "#b30000",
              "line-width": 0.5,
              "line-opacity": 0.5,
            }}
          />
        </Source>
      )}

      {/* Rail route — black in Risk Analysis, colored by route_long in Data Layers */}
      {railRoute && (
        <Source id="rail-route" type="geojson" data={railRoute}>
          <Layer
            id="rail-route-line"
            type="line"
            layout={{
              visibility: showTransit ? "visible" : "none",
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

      {/* Rail buffer — dashed colored zones per route_id (Data Layers only) */}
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

      {/* Rail stop — black in Risk Analysis, hazard-colored in Data Layers */}
      {railStop && (
        <Source id="rail-stop" type="geojson" data={railStop}>
          <Layer
            id="rail-stop-circle"
            type="circle"
            layout={{
              visibility: showTransit ? "visible" : "none",
            }}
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

      {/* Slope — raster COG via TiTiler (Slope view only) */}
      {viewMode === "slope" && (
        <Source id="slope-raster" type="raster" url={slopeTilejsonUrl}>
          <Layer
            id="slope-raster-layer"
            type="raster"
            paint={{ "raster-opacity": 0.9 }}
          />
        </Source>
      )}

      {/* Elevation — contour lines colored by ELEV (Elevation view only) */}
      {elevation && (
        <Source id="elevation" type="geojson" data={elevation}>
          <Layer
            id="elevation-contour"
            type="line"
            layout={{
              visibility: viewMode === "elevation" ? "visible" : "none",
              "line-join": "round",
              "line-cap": "round",
            }}
            paint={{
              "line-color": [
                "interpolate",
                ["linear"],
                ["get", "ELEV"],
                ...colorElevation.flatMap(({ value, color }) => [value, color]),
              ],
              "line-width": 1,
            }}
          />
        </Source>
      )}

      {viewMode === "hazard" && hazardBoundaryVisible && hazardBoundary && (
        <RasterLegend colorScale={colorHazard} title={parameter?.title} />
      )}

      {/* Transit line color legend — Data Layers view only */}
      {viewMode === "railBuffer" && (
        <RailLegend items={RAIL_LEGEND} title="Transit Lines" />
      )}

      {/* Slope legend — matches the terrain_r colormap of the raster */}
      {viewMode === "slope" && (
        <RasterLegend colorScale={colorSlope} title="Slope (°)" />
      )}

      {/* Elevation legend — matches the contour line color ramp */}
      {viewMode === "elevation" && (
        <RasterLegend colorScale={colorElevation} title="Elevation (m)" />
      )}

      {/* Rail-stop click marker + name popup (moves on each click) */}
      {showTransit && selectedRailStop && (
        <>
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
          <Popup
            longitude={selectedRailStop.lng}
            latitude={selectedRailStop.lat}
            anchor="bottom"
            offset={[0, -36]}
            closeButton={false}
            closeOnClick={false}
          >
            <div style={{ fontSize: 12, maxWidth: 220, color: "#222" }}>
              {selectedRailStop.stop_name}
            </div>
          </Popup>
        </>
      )}

      {/* Radius circle around the clicked rail stop */}
      {showTransit && selectedStopCircle && (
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
        {loading && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(255, 255, 255, 0.8)",
              zIndex: 100,
            }}
          >
            <LoadingGeometryLayer text="Loading..." />
          </div>
        )}
        {miniReload ? (
          <React.Fragment key="map-reload">{commonMapView}</React.Fragment>
        ) : (
          commonMapView
        )}

        {/* Top-left overlay: address search + view toggle side by side */}
        {sharedValue && (
          <div
            style={{
              position: "absolute",
              top: 10,
              left: 10,
              zIndex: 20,
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
            }}
          >
            <div style={{ width: 320 }}>
              <GoogleAddressSearch
                key={sharedValue}
                placeholder="Search address..."
                city={sharedValue}
                onSelect={handlePlaceSelect}
              />
            </div>
            <ViewToggle
              value={viewMode}
              onChange={setViewMode}
              options={[
                { value: "hazard", label: "Risk Analysis" },
                { value: "railBuffer", label: "Data Layers" },
                { value: "slope", label: "Slope" },
                { value: "elevation", label: "Elevation" },
              ]}
            />
          </div>
        )}
      </div>

      <div
        style={{
          height: "100%",
          minHeight: 0, // lets the inner PanelWrapper shrink + scroll
          overflowY: "auto",
          overflowX: "hidden",
        }}
      >
        <FloodRiskInfoPanel
          dataSummary={dataSummary}
          railRoute={railRoute}
          onSelectStation={handleSelectStation}
          viewMode={viewMode}
          hazardBoundaryVisible={hazardBoundaryVisible}
          onToggleHazardBoundary={() =>
            setHazardBoundaryVisible((v) => !v)
          }
          profileLoading={profileLoading}
          pendingStopName={selectedRailStop?.stop_name ?? null}
        />
      </div>
    </div>
  );
};

export default FloodHazardAnalysis;
