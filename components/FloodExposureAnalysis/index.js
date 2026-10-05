import React, { useState, useEffect, useRef, useMemo } from "react";
import { circle as turfCircle } from "@turf/turf";
import {
  TITILER_BASE_URL,
  postRailRouteFunction,
  postRailStopFunction,
  postRailBufferFunction,
  postStationProfileFunction,
  postRidershipFunction,
  postExposureStatsFunction,
  postExposureStationLevelsFunction,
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
  colorExposure,
} from "./constants";

const FloodHazardAnalysis = ({ parameter }) => {
  const mapRef = useRef();
  const { sharedValue, cityDetail } = useSharedState();

  const [railRoute, setRailRoute] = useState(null);
  const [railStop, setRailStop] = useState(null);
  const [railBuffer, setRailBuffer] = useState(null);
  const [loading, setLoading] = useState(false);

  // view switcher: 'hazard' = Risk Analysis, 'railBuffer' = Data Layers
  const [viewMode, setViewMode] = useState("hazard");

  const showTransit = viewMode === "hazard" || viewMode === "railBuffer";

  const [exposureVisible, setExposureVisible] = useState(true);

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
  const EXPOSURE = {
    label: "Exposure Index",
    url: "gs://titiler-ni/exposureindex_cog_3857.tif",
    band: 1,
    min: 0,
    max: 0.3,
    colormap: "turbo",
  };

  const exposureTilejsonUrl = useMemo(() => {
    const p = new URLSearchParams({
      url: EXPOSURE.url,
      bidx: String(EXPOSURE.band),
      rescale: `${EXPOSURE.min},${EXPOSURE.max}`,
      colormap_name: EXPOSURE.colormap,
    });
    // versi TiTiler lama: /cog/tilejson.json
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
        ridership,
        exposureStats,
        exposureStationLevels,
      ] = await Promise.allSettled([
        postRailRouteFunction(payload),
        postRailStopFunction(payload),
        postRailBufferFunction(payload2),
        postRidershipFunction(payload),
        postExposureStatsFunction(payload),
        postExposureStationLevelsFunction(payload),
      ]);

      if (ignore) return;

      if (route.status === "fulfilled") {
        setRailRoute(route.value?.data ?? null);
      } else {
        console.error("Error fetching rail route:", route.reason);
      }
      if (ridership.status === "fulfilled") {
        setDataSummary((prevSummary) => ({
          ...prevSummary,
          ridershipData: ridership.value?.data ?? null,
        }));
      } else {
        console.error("Error fetching ridership data:", ridership.reason);
      }

      if (exposureStats.status === "fulfilled") {
        setDataSummary((prevSummary) => ({
          ...prevSummary,
          exposureStats: exposureStats.value?.data ?? null,
        }));
      } else {
        console.error("Error fetching exposure stats:", exposureStats.reason);
      }

      if (exposureStationLevels.status === "fulfilled") {
        setDataSummary((prevSummary) => ({
          ...prevSummary,
          exposureStationLevels: exposureStationLevels.value?.data ?? null,
        }));
      } else {
        console.error(
          "Error fetching exposure station levels:",
          exposureStationLevels.reason,
        );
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

    // route_id is injected here: /haz/station_profile doesn't return it, and
    // the panel needs it to look up total_transfer / ridership.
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

      <Source id="exposure-raster" type="raster" url={exposureTilejsonUrl}>
        <Layer
          id="exposure-raster-layer"
          type="raster"
          layout={{
            visibility: exposureVisible ? "visible" : "none",
          }}
          paint={{
            "raster-opacity": 0.8,
            "raster-resampling": "nearest", // ← ini yang bikin kotak solid
            "raster-fade-duration": 0, // opsional: tile langsung muncul tanpa fade
          }}
        />
      </Source>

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

      {/* Rail buffer — the 1000 m corridor around each route, from
          /haz/rail_buffer (`{city, distance}`, distance in metres). Drawn as a
          dashed outline with `fill-opacity: 0` so it frames the network without
          hiding the choropleth or the stops underneath. Data Layers only, same
          as the other flood pages. The outline takes the line's OWN colour
          (matched on `route_long` against RAIL_ROUTE_COLORS) so a corridor
          reads as the same line as the route inside it. */}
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
                      ["get", "exposure"],
                      ...colorExposure.flatMap(({ value, color }) => [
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

      {exposureVisible && (
        <RasterLegend colorScale={colorExposure} title="Exposure Index" />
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
          exposureVisible={exposureVisible}
          onToggleExposure={() => setExposureVisible((v) => !v)}
          profileLoading={profileLoading}
          pendingStopName={selectedRailStop?.stop_name ?? null}
        />
      </div>
    </div>
  );
};

export default FloodHazardAnalysis;
