import React, { useState, useEffect, useRef, useMemo } from "react";
import { circle as turfCircle } from "@turf/turf";
import {
  TITILER_BASE_URL,
  postRailRouteFunction,
  postRailStopFunction,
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
  colorHazard,
  RAIL_ROUTE_COLORS,
  DEFAULT_RAIL_COLOR,
  colorExposure,
} from "./constants";

const FloodHazardAnalysis = ({ parameter }) => {
  const mapRef = useRef();
  const { sharedValue, cityDetail } = useSharedState();

  const [railRoute, setRailRoute] = useState(null);
  const [railStop, setRailStop] = useState(null);
  const [loading, setLoading] = useState(false);

  // view switcher: 'hazard' = Risk Analysis, 'railBuffer' = Data Layers
  const [viewMode, setViewMode] = useState("hazard");

  const showTransit = viewMode === "hazard" || viewMode === "railBuffer";

  // exposure raster toggle — defaults to ON so the map looks identical to the
  // pre-toggle state. Wiring is in two places:
  //   1. <Layer layout.visibility> flips the raster on/off without unloading
  //      tiles (Mapbox keeps the Source warm, so re-enabling is instant).
  //   2. <RasterLegend> is unmounted when off so the gradient doesn't claim
  //      "what's on the map" while nothing is.
  // The toggle itself lives in FloodRiskInfoPanel's "Map Layers" section.
  const [exposureVisible, setExposureVisible] = useState(true);

  // address search marker — additional feature, independent of hazard layers
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [showTooltip, setShowTooltip] = useState(false);

  //dataSummary
  const [dataSummary, setDataSummary] = useState({});

  // rail-stop click marker — one at a time, moves on each click
  const [selectedRailStop, setSelectedRailStop] = useState(null);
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

    const fetchAll = async () => {
      setLoading(true);
      setRailRoute(null);
      setRailStop(null);
      setSelectedPlace(null);
      setShowTooltip(false);
      setSelectedRailStop(null);

      const [route, stop, ridership, exposureStats, exposureStationLevels] =
        await Promise.allSettled([
          postRailRouteFunction(payload),
          postRailStopFunction(payload),
          postRidershipFunction(payload),
          postExposureStatsFunction(payload),
          postExposureStationLevelsFunction(payload),
        ]);

      if (ignore) return;

      if (route.status === "fulfilled") {
        setRailRoute(route.value?.data ?? null);
        console.log("Rail route fetched successfully:", route.value?.data);
      } else {
        console.error("Error fetching rail route:", route.reason);
      }
      if (ridership.status === "fulfilled") {
        setDataSummary((prevSummary) => ({
          ...prevSummary,
          ridershipData: ridership.value?.data ?? null,
        }));
        console.log(
          "Ridership data fetched successfully:",
          ridership.value?.data,
        );
      } else {
        console.error("Error fetching ridership data:", ridership.reason);
      }

      if (exposureStats.status === "fulfilled") {
        setDataSummary((prevSummary) => ({
          ...prevSummary,
          exposureStats: exposureStats.value?.data ?? null,
        }));
        console.log(
          "Exposure stats fetched successfully:",
          exposureStats.value?.data,
        );
      } else {
        console.error("Error fetching exposure stats:", exposureStats.reason);
      }

      if (exposureStationLevels.status === "fulfilled") {
        setDataSummary((prevSummary) => ({
          ...prevSummary,
          exposureStationLevels: exposureStationLevels.value?.data ?? null,
        }));
        console.log(
          "Exposure station levels fetched successfully:",
          exposureStationLevels.value?.data,
        );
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

  const handleRailStopClick = async (event) => {
    const feature = event.features?.[0];
    if (!feature) return;

    const [lng, lat] = feature.geometry.coordinates;

    setSelectedRailStop({
      lng,
      lat,
      stop_name: feature.properties?.stop_name,
    });

    try {
      const result = await postStationProfileFunction({
        lat,
        lng,
        distance: 400,
        city: sharedValue,
      });

      if (result?.data) {
        setDataSummary((prevSummary) => ({
          ...prevSummary,
          stationProfileData: {
            ...result.data,
            stop_name: feature.properties?.stop_name,
          },
        }));
      }
    } catch (error) {
      console.error("Failed to fetch station profile:", error);
    }
  };

  // Called when the user clicks "Highest hazard" or "Lowest hazard" in the
  // info panel. BE gives us lat/lng directly (no coord lookup needed), so we
  // just set the marker, fly the map, and fetch the station profile — same
  // flow as clicking a stop on the map.
  const handleSelectStation = async (station) => {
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

    try {
      const result = await postStationProfileFunction({
        lat,
        lng,
        distance: 400,
        city: sharedValue,
      });

      if (result?.data) {
        setDataSummary((prevSummary) => ({
          ...prevSummary,
          stationProfileData: {
            ...result.data,
            stop_name,
          },
        }));
      }
    } catch (error) {
      console.error("Failed to fetch station profile:", error);
    }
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
        />
      </div>
    </div>
  );
};

export default FloodHazardAnalysis;
