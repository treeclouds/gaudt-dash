import React, { useState, useEffect, useRef, useMemo } from "react";
import { circle as turfCircle } from "@turf/turf";
import {
  TITILER_BASE_URL,
  postRailRouteFunction,
  postRailStopFunction,
  postRailBufferFunction,
  postStationProfileFunction,
  postIntegratedStatsFunction,
  postIntegratedStationLevelsFunction,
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
import { LoadingGeometryLayer } from "../../utils/formatter";
import {
  RAIL_ROUTE_COLORS,
  DEFAULT_RAIL_COLOR,
  colorIntegrated,
  INTEGRATED_CONFIG,
} from "./constants";

const FloodIntegratedRiskAnalysis = () => {
  const mapRef = useRef();
  const { sharedValue, cityDetail } = useSharedState();

  const [railRoute, setRailRoute] = useState(null);
  const [railStop, setRailStop] = useState(null);
  const [railBuffer, setRailBuffer] = useState(null);
  const [loading, setLoading] = useState(false);

  // view switcher: 'hazard' = Risk Analysis (Integrated Flood Risk raster +
  // rail network), 'railBuffer' = Data Layers (integrated-risk rail network
  // only — the raster is off and the stops carry the values)
  const [viewMode, setViewMode] = useState("hazard");

  // Transit renders in both views, but means something different in each: in
  // Risk Analysis it's a plain black network over the Integrated Flood Risk
  // raster; in Data Layers the routes take their per-line colours and every
  // stop is filled from the integrated ramp, so the network reads as an
  // integrated-risk scatter over the plain basemap.
  const showTransit = viewMode === "hazard" || viewMode === "railBuffer";

  // Map Layers — the Integrated Flood Risk raster is the page's one overlay.
  // The flag persists across view switches, and the raster is hidden via
  // layout visibility rather than by unmounting its Source, so the TileJSON
  // isn't refetched on every switch.
  const [integratedVisible, setIntegratedVisible] = useState(true);

  const showIntegratedRaster = viewMode === "hazard" && integratedVisible;

  // One ramp is on screen in both views: the raster in Risk Analysis, the
  // rail-stop dots in Data Layers. The legend therefore only disappears when
  // neither is carrying a value — i.e. Risk Analysis with the raster toggled
  // off, where the stops are flat black.
  const showIntegratedLegend = viewMode === "railBuffer" || integratedVisible;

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

  // Integrated Flood Risk raster tilejson URL — built once at mount (config is
  // static). Same builder shape as the SLOPE_CONFIG / EXPOSURE blocks so
  // the only thing that changes between pages is the CONFIG object.
  const integratedTilejsonUrl = useMemo(() => {
    const p = new URLSearchParams({
      url: INTEGRATED_CONFIG.url,
      bidx: String(INTEGRATED_CONFIG.band),
      rescale: `${INTEGRATED_CONFIG.min},${INTEGRATED_CONFIG.max}`,
      colormap_name: INTEGRATED_CONFIG.colormap,
    });
    return `${TITILER_BASE_URL}/cog/WebMercatorQuad/tilejson.json?${p}`;
  }, []);

  useEffect(() => {
    if (!sharedValue) return;

    let ignore = false;
    const payload = { city: sharedValue };
    const payload2 = { city: sharedValue, distance: 1000 }; // buffer distance in meters

    const fetchAll = async () => {
      setLoading(true);
      setRailRoute(null);
      setRailStop(null);
      setRailBuffer(null);
      setSelectedPlace(null);
      setShowTooltip(false);
      setSelectedRailStop(null);

      const [
        route,
        stop,
        buffer,
        integratedStats,
        integratedStationLevels,
      ] = await Promise.allSettled([
        postRailRouteFunction(payload),
        postRailStopFunction(payload),
        postRailBufferFunction(payload2),
        postIntegratedStatsFunction(payload),
        postIntegratedStationLevelsFunction(payload),
      ]);

      if (ignore) return;

      if (route.status === "fulfilled") {
        setRailRoute(route.value?.data ?? null);
      } else {
        console.error("Error fetching rail route:", route.reason);
      }

      if (stop.status === "fulfilled") {
        setRailStop(stop.value?.data ?? null);
      } else {
        console.error("Error fetching rail stop:", stop.reason);
      }

      if (buffer.status === "fulfilled") {
        setRailBuffer(buffer.value?.data ?? null);
      } else {
        console.error("Error fetching rail buffer:", buffer.reason);
      }

      // Integrated Flood Risk index — the page's own headline numbers, feeding
      // the panel box that used to read the vulnerability stats.
      if (integratedStats.status === "fulfilled") {
        setDataSummary((prevSummary) => ({
          ...prevSummary,
          integratedStats: integratedStats.value?.data ?? null,
        }));
      } else {
        console.error(
          "Error fetching integrated stats:",
          integratedStats.reason,
        );
      }

      // Integrated station levels — payload shape is identical to the
      // vulnerability one it replaced, and it is now the sole source for the
      // panel's risk-count cards, Score Levels, Score by Line and Top 5.
      if (integratedStationLevels.status === "fulfilled") {
        setDataSummary((prevSummary) => ({
          ...prevSummary,
          integratedStationLevels:
            integratedStationLevels.value?.data ?? null,
        }));
      } else {
        console.error(
          "Error fetching integrated station levels:",
          integratedStationLevels.reason,
        );
      }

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
  // Highest / Lowest / Top-5 cards in the panel both come through here.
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

    // route_id is injected here because /haz/station_profile doesn't return it.
    // Nothing in the panel reads it since the ridership section was removed
    // (2026-10-05) — it is carried through on stationProfileData only as the
    // clicked stop's line, so a future per-station line display has it to hand.
    loadStationProfile({
      lat,
      lng,
      stop_name,
      route_id: feature.properties?.route_id,
    });
  };

  const handleSelectStation = (station) => {
    if (!station) return;

    const { lat, lng, stop_name, route_id } = station;

    setSelectedRailStop({ lng, lat, stop_name });

    if (mapRef.current?.flyTo) {
      mapRef.current.flyTo({
        center: [lng, lat],
        zoom: 14,
        duration: 800,
      });
    }

    loadStationProfile({ lat, lng, stop_name, route_id });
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

  // Swatch preview for the Map Layers row — shows the ramp the map is actually
  // painting. Built once (the stops are static).
  const integratedGradient = useMemo(
    () =>
      `linear-gradient(to right, ${colorIntegrated
        .map((s) => s.color)
        .join(", ")})`,
    [],
  );

  // The Map Layers row is the Integrated Flood Risk raster on/off. Resolved
  // here rather than in the panel so the panel stays a dumb renderer and the
  // row can never show a ramp the map isn't painting.
  const layerToggle = {
    label: INTEGRATED_CONFIG.label,
    gradient: integratedGradient,
    checked: integratedVisible,
    onChange: () => setIntegratedVisible((v) => !v),
  };

  const commonMapView = (
    <Map
      initialViewState={{
        longitude: viewport.longitude,
        latitude: viewport.latitude,
        zoom: viewport.zoom,
      }}
      ref={mapRef}
      mapStyle="mapbox://styles/mapbox/light-v11"
      mapboxAccessToken={token}
      onLoad={(e) => {
        const map = e.target;
        map.setPaintProperty("water", "fill-color", "#4a90d9");
        map.setPaintProperty("waterway", "line-color", "#4a90d9");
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

      {/* Integrated Flood Risk raster — the Risk Analysis base layer. Same
          turbo colormap as the exposure page, rescaled to
          INTEGRATED_CONFIG.min/max (0.0168 – 0.4371). Hidden in Data Layers,
          which paints the values onto the stops instead. */}
      <Source
        id="integrated-raster"
        type="raster"
        url={integratedTilejsonUrl}
      >
        <Layer
          id="integrated-raster-layer"
          type="raster"
          layout={{
            visibility: showIntegratedRaster ? "visible" : "none",
          }}
          paint={{
            "raster-opacity": 0.8,
            "raster-resampling": "nearest",
            "raster-fade-duration": 0,
          }}
        />
      </Source>

      {/* Rail route — black in Risk Analysis, coloured per line (route_long)
          in Data Layers, where it carries the integrated-risk stops. */}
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

      {/* Rail buffer — the 1000 m corridor around each route, from
          /haz/rail_buffer (`{city, distance}`). Drawn as a dashed outline with
          `fill-opacity: 0` so it frames the network without hiding the stops
          or the raster under it. Data Layers only, same as the other flood
          pages. The outline takes the line's OWN colour (matched on
          `route_long` against RAIL_ROUTE_COLORS) so a corridor reads as the
          same line as the route inside it — NB the hazard page instead assigns
          arbitrary colours from ROUTE_COLORS by index. */}
      {viewMode === "railBuffer" && railBuffer && (
        <Source id="rail-buffer" type="geojson" data={railBuffer}>
          <Layer
            id="rail-buffer-fill"
            type="fill"
            paint={{
              "fill-color": [
                "match",
                ["get", "route_long"],
                ...Object.entries(RAIL_ROUTE_COLORS).flat(),
                DEFAULT_RAIL_COLOR,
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
                ["get", "route_long"],
                ...Object.entries(RAIL_ROUTE_COLORS).flat(),
                DEFAULT_RAIL_COLOR,
              ],
              "line-width": 2,
              "line-dasharray": [3, 3],
            }}
          />
        </Source>
      )}

      {/* Rail stops — flat black in Risk Analysis; in Data Layers each stop is
          filled from its OWN `integrated` value on the same `colorIntegrated`
          ramp the raster and the legend use, so the dots read as an
          integrated-risk scatter and a dot's hue means the same thing as the
          raster pixel under it. NB: the BE only sends `integrated` on a subset
          of stops (169 of 187 in KL) — the rest render with no fill. That is a
          data gap, not a frontend fallback to paper over. */}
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
                      ["get", "integrated"],
                      ...colorIntegrated.flatMap(({ value, color }) => [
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

      {/* One legend, one ramp: the Integrated Flood Risk scale. It describes
          the raster in Risk Analysis and the rail-stop dots in Data Layers —
          both are painted from `colorIntegrated`, so a single bar covers both.
          Hidden only when nothing on screen carries the value. */}
      <RasterLegend
        colorScale={showIntegratedLegend ? colorIntegrated : null}
        title={INTEGRATED_CONFIG.label}
        labelMode="ends"
      />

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

      {/* Address-search marker (independent of map layers) */}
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
          layerToggle={layerToggle}
          profileLoading={profileLoading}
          pendingStopName={selectedRailStop?.stop_name ?? null}
        />
      </div>
    </div>
  );
};

export default FloodIntegratedRiskAnalysis;
