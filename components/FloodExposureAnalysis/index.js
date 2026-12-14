import React, { useState, useEffect, useRef, useMemo } from "react";
import { circle as turfCircle } from "@turf/turf";
import {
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
import RailLegend from "./components/RailLegend";
import ViewToggle from "./components/ViewToggle";
import DataLayerToggles from "./components/DataLayerToggles";
import GoogleAddressSearch from "../global/GoogleAddressSearch";
import { LoadingGeometryLayer } from "../../utils/formatter";
import {
  buildRouteLegendMatch,
  DEFAULT_RAIL_COLOR,
  RISK_LEVEL_LEGEND,
  FALLBACK_EXPOSURE_URL,
} from "./constants";
import {
  ROUTE_LEGEND_EXPRESSION,
  getRasterSource,
  resolveLayerDomain,
  buildTilejsonUrl,
  buildRamp,
  buildRiskLevelRamp,
  buildRailLegend,
  TURBO_STOPS,
} from "../../utils/floodRaster";

const FloodHazardAnalysis = ({ parameter }) => {
  const mapRef = useRef();
  const { sharedValue, cityDetail } = useSharedState();

  const [railRoute, setRailRoute] = useState(null);
  const [railStop, setRailStop] = useState(null);
  const [railBuffer, setRailBuffer] = useState(null);
  const [loading, setLoading] = useState(false);

  const [viewMode, setViewMode] = useState("hazard");

  const showTransit = viewMode === "hazard" || viewMode === "railBuffer";

  const [exposureVisible, setExposureVisible] = useState(true);

  const [railLineVisible, setRailLineVisible] = useState(true);
  const [railStopVisible, setRailStopVisible] = useState(true);
  const [railBufferVisible, setRailBufferVisible] = useState(true);

  // These toggles exist only in the Data Layers view — Risk Analysis keeps its current look.
  const showRailLine =
    showTransit && (viewMode === "hazard" || railLineVisible);
  const showRailStop =
    showTransit && (viewMode === "hazard" || railStopVisible);
  const showRailBuffer = viewMode === "railBuffer" && railBufferVisible;

  const [selectedPlace, setSelectedPlace] = useState(null);
  const [showTooltip, setShowTooltip] = useState(false);

  const [dataSummary, setDataSummary] = useState({});

  const [selectedRailStop, setSelectedRailStop] = useState(null);

  const [profileLoading, setProfileLoading] = useState(false);
  const profileAbortRef = useRef(null);
  // Per-city raster. The .tif path is hardcoded in RASTER_SOURCES; the colour
  // domain comes from the exposure_stats API, which the fetchAll effect below
  // stores in dataSummary.exposureStats.
  const exposureSource = getRasterSource(sharedValue, "exposure");
  const exposureUrl = exposureSource?.url ?? FALLBACK_EXPOSURE_URL;
  // Only resolve a domain when this city actually has an exposure raster. If it
  // does not, we hide the layer rather than draw another city's COG.
  const { min: exposureMin, max: exposureMax } = useMemo(
    () =>
      resolveLayerDomain(sharedValue, "exposure", dataSummary?.exposureStats) ??
      {},
    [sharedValue, dataSummary?.exposureStats],
  );

  const exposureTilejsonUrl = useMemo(() => {
    if (exposureMin == null || exposureMax == null) return null;
    return buildTilejsonUrl(
      { ...exposureSource, url: exposureUrl },
      {
        min: exposureMin,
        max: exposureMax,
      },
    );
  }, [exposureSource, exposureUrl, exposureMin, exposureMax]);

  const colorExposure = useMemo(
    () =>
      exposureMin == null || exposureMax == null
        ? []
        : buildRamp(exposureMin, exposureMax, TURBO_STOPS),
    [exposureMin, exposureMax],
  );

  const riskLevelRamp = useMemo(
    () =>
      exposureMin == null || exposureMax == null
        ? []
        : buildRiskLevelRamp(exposureMin, exposureMax),
    [exposureMin, exposureMax],
  );

  // Transit legend: only the modes actually present in this city's routes.
  const railLegend = useMemo(
    () => buildRailLegend(railRoute?.features),
    [railRoute],
  );

  useEffect(() => {
    if (!sharedValue) return;

    let ignore = false;
    const payload = { city: sharedValue };
    const payload2 = { city: sharedValue, distance: 1000 };

    const fetchAll = async () => {
      setLoading(true);
      setRailRoute(null);
      setRailStop(null);
      setRailBuffer(null);
      setSelectedPlace(null);
      setShowTooltip(false);
      setSelectedRailStop(null);
      // Clear previous city's stats so the raster domain falls back to the
      // hardcoded min/max while the new city's API response is in flight.
      setDataSummary((prevSummary) => ({
        ...prevSummary,
        exposureStats: null,
        exposureStationLevels: null,
        ridershipData: null,
      }));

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

  const handleResetStation = () => {
    if (profileAbortRef.current) {
      profileAbortRef.current.abort();
      profileAbortRef.current = null;
    }

    setProfileLoading(false);
    setSelectedRailStop(null);
    setDataSummary((prevSummary) => {
      if (!("stationProfileData" in prevSummary)) return prevSummary;
      const nextSummary = { ...prevSummary };
      delete nextSummary.stationProfileData;
      return nextSummary;
    });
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
      {viewMode === "railBuffer" && (
        <div
          style={{
            position: "fixed",
            bottom: 40,
            left: "calc(1vw + 55px)",
            zIndex: 10,
          }}
        >
          <DataLayerToggles
            layers={[
              {
                id: "rail-line",
                label: "Rail Line",
                checked: railLineVisible,
                onChange: () => setRailLineVisible((v) => !v),
              },
              {
                id: "rail-stop",
                label: "Rail Stop",
                checked: railStopVisible,
                onChange: () => setRailStopVisible((v) => !v),
              },
              {
                id: "rail-buffer",
                label: "Rail Buffer",
                checked: railBufferVisible,
                onChange: () => setRailBufferVisible((v) => !v),
              },
            ]}
          />
        </div>
      )}
      {viewMode === "hazard" && exposureTilejsonUrl && (
        <Source
          key={sharedValue}
          id="exposure-raster"
          type="raster"
          url={exposureTilejsonUrl}
        >
          <Layer
            id="exposure-raster-layer"
            type="raster"
            layout={{
              visibility: exposureVisible ? "visible" : "none",
            }}
            paint={{
              "raster-opacity": 0.8,
              "raster-resampling": "nearest",
              "raster-fade-duration": 0,
            }}
          />
        </Source>
      )}
      {railRoute && (
        <Source id="rail-route" type="geojson" data={railRoute}>
          <Layer
            id="rail-route-line"
            type="line"
            layout={{
              visibility: showRailLine ? "visible" : "none",
              "line-join": "round",
              "line-cap": "round",
            }}
            paint={{
              "line-color":
                viewMode === "hazard"
                  ? "#1a1a1a"
                  : [
                      "match",
                      ROUTE_LEGEND_EXPRESSION,
                      ...buildRouteLegendMatch(railRoute.features),
                      DEFAULT_RAIL_COLOR,
                    ],
              "line-width": viewMode === "hazard" ? 2 : 7,
            }}
          />
        </Source>
      )}
      {railBuffer && (
        <Source id="rail-buffer" type="geojson" data={railBuffer}>
          <Layer
            id="rail-buffer-fill"
            type="fill"
            layout={{
              visibility: showRailBuffer ? "visible" : "none",
            }}
            paint={{
              "fill-color": [
                "match",
                ROUTE_LEGEND_EXPRESSION,
                ...buildRouteLegendMatch(railBuffer.features),
                DEFAULT_RAIL_COLOR,
              ],
              "fill-opacity": 0,
            }}
          />
          <Layer
            id="rail-buffer-line"
            type="line"
            layout={{
              visibility: showRailBuffer ? "visible" : "none",
            }}
            paint={{
              "line-color": [
                "match",
                ROUTE_LEGEND_EXPRESSION,
                ...buildRouteLegendMatch(railBuffer.features),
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
              visibility: showRailStop ? "visible" : "none",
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
                      ...riskLevelRamp.flatMap(({ value, color }) => [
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
      {viewMode === "railBuffer" ? (
        <RailLegend
          items={railLegend}
          title="Transit Lines"
          riskItems={RISK_LEVEL_LEGEND}
          riskTitle="Rail Stop Levels"
        />
      ) : viewMode === "hazard" ? (
        <RasterLegend
          colorScale={colorExposure}
          title="Exposure Index"
          checked={exposureVisible}
          onToggle={() => setExposureVisible((v) => !v)}
        />
      ) : null}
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
        gridTemplateColumns: "72% 28%",
        height: "calc(100vh - 116px)",
      }}
    >
      <div style={{ position: "relative", flex: "1 1 72%" }}>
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
          <React.Fragment key={`map-reload-${sharedValue}`}>
            {commonMapView}
          </React.Fragment>
        ) : (
          commonMapView
        )}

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
          minHeight: 0,
          overflowY: "auto",
          overflowX: "hidden",
        }}
      >
        <FloodRiskInfoPanel
          dataSummary={dataSummary}
          railRoute={railRoute}
          sharedValue={sharedValue}
          onSelectStation={handleSelectStation}
          onResetStation={handleResetStation}
          profileLoading={profileLoading}
          pendingStopName={selectedRailStop?.stop_name ?? null}
        />
      </div>
    </div>
  );
};

export default FloodHazardAnalysis;
