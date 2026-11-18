import React, { useState, useEffect, useRef, useMemo } from "react";
import Map, {
  NavigationControl,
  FullscreenControl,
  Source,
  Layer,
} from "react-map-gl";
import { useSharedState } from "../../../../context/SharedStateContext";
import {
  OutlineBoundaryGlobal,
  RoadGeometryLayerSearchResult,
  LoadingGeometryLayer,
} from "@/utils/formatter";
import useRoadFlyTo from "@/utils/useFlyTo";
import {
  MapCard,
  MapArea,
  MapLegend,
  LegendTitle,
  LegendItem,
  LegendSwatch,
  LegendDivider,
  LegendSubTitle,
  LegendDashSwatch,
  LegendPatternItem,
  MapLoadingBadge,
} from "./element";

const token =
  "pk.eyJ1Ijoia3Jpc3RpYW4yNyIsImEiOiJjbGZtN3d3aG0wOWF0NDNsbHdjZXRrd24zIn0.OekZakK-ssflmiDa2kdalw";

// Fallback palette — mirrors metadata.classification.profile_colors.
// Live values are read off the response; this covers a response that
// omits metadata.
const PROFILE_FALLBACK_COLORS = {
  "Chronic critical": "#7F0000",
  "Mostly critical": "#D7191C",
  "Critical episodes": "#E05A00",
  "Low with critical spikes": "#FDAE61",
  "Mostly moderate": "#FEE08B",
  "Mostly low, some moderate": "#A6D96A",
  Calm: "#1A9641",
  Mixed: "#74ADD1",
};

/**
 * FlowReportMap — map for the Flow Report page.
 *
 * Auto-centres on cityDetail from sharedValue, draws the city outline, and
 * paints the road risk FeatureCollection from /report/road_risk_ranking as a
 * data-driven line layer.
 *
 * Props:
 *  - riskData: GeoJSON FeatureCollection | null
 *  - riskLoading: boolean
 *  - roadGeometry: GeoJSON FeatureCollection of the selected road | null
 *  - roadGeometryLoading: boolean
 *  - sidebarExpanded: boolean — when true the report sidebar covers the
 *    entire map, so the legend is hidden to avoid rendering behind it.
 */
const FlowReportMap = ({
  riskData,
  riskLoading = false,
  roadGeometry,
  roadGeometryLoading = false,
  sidebarExpanded = false,
}) => {
  const { sharedValue, cityDetail } = useSharedState();

  const mapRef = useRef(null);
  const { flyToRoad } = useRoadFlyTo(mapRef);

  const [viewport, setViewport] = useState({
    latitude: -6.17468,
    longitude: 106.82744,
    zoom: 12,
  });
  const [miniReload, setMiniReload] = useState(false);

  // Update map centre when sharedValue / cityDetail changes
  useEffect(() => {
    if (
      cityDetail &&
      Array.isArray(cityDetail.coordinates) &&
      cityDetail.coordinates.length >= 2
    ) {
      setViewport((prev) => ({
        ...prev,
        latitude: cityDetail.coordinates[0],
        longitude: cityDetail.coordinates[1],
      }));
      setMiniReload((prev) => !prev);
    }
  }, [sharedValue, cityDetail]);

  // Fly to the picked road once its geometry lands.
  useEffect(() => {
    if (!roadGeometry) return;
    flyToRoad(roadGeometry);
  }, [roadGeometry, flyToRoad]);

  const hasRiskData = Boolean(
    riskData &&
      Array.isArray(riskData.features) &&
      riskData.features.length > 0,
  );

  // Legend colours come straight from the API so the legend can never drift
  // from what the map paints.
  const profileColors = useMemo(() => {
    const fromApi =
      riskData?.metadata?.classification?.profile_colors ?? null;
    return { ...PROFILE_FALLBACK_COLORS, ...(fromApi ?? {}) };
  }, [riskData]);

  const profileLegend = useMemo(
    () =>
      Object.entries(PROFILE_FALLBACK_COLORS).map(([label, fallback]) => ({
        label,
        color: profileColors[label] ?? fallback,
      })),
    [profileColors],
  );

  const commonMapView = (
    <Map
      ref={mapRef}
      initialViewState={{
        longitude: viewport.longitude,
        latitude: viewport.latitude,
        zoom: viewport.zoom,
      }}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
      }}
      mapStyle="mapbox://styles/mapbox/streets-v12"
      mapboxAccessToken={token}
    >
      <NavigationControl position="bottom-left" />
      <FullscreenControl position="bottom-left" />
      <OutlineBoundaryGlobal />

      {hasRiskData && (
        <Source id="road-risk" type="geojson" data={riskData}>
          <Layer
            id="road-risk-line"
            type="line"
            layout={{
              "line-join": "round",
              "line-cap": "round",
              // Draw calm -> severe so the handful of severe segments are never
              // covered by the (much more numerous) calm mesh.
              "line-sort-key": [
                "match",
                ["get", "profile"],
                "Chronic critical",
                8,
                "Mostly critical",
                7,
                "Critical episodes",
                6,
                "Low with critical spikes",
                5,
                "Mostly moderate",
                4,
                "Mostly low, some moderate",
                3,
                "Calm",
                2,
                "Mixed",
                1,
                1,
              ],
            }}
            paint={{
              // Each feature carries its own hex; coalesce keeps painting even
              // if profile_color is missing.
              "line-color": [
                "coalesce",
                ["get", "profile_color"],
                "#74ADD1",
              ],
              "line-width": [
                "match",
                ["get", "profile"],
                "Chronic critical",
                4,
                "Mostly critical",
                3.5,
                "Critical episodes",
                3,
                "Low with critical spikes",
                2.5,
                "Mostly moderate",
                2.5,
                "Mostly low, some moderate",
                2,
                "Calm",
                1.5,
                "Mixed",
                2,
                1.5,
              ],
              // Pale profiles stay translucent so they don't shout over the
              // basemap.
              "line-opacity": [
                "match",
                ["get", "profile"],
                "Chronic critical",
                1,
                "Mostly critical",
                0.95,
                "Critical episodes",
                0.9,
                "Low with critical spikes",
                0.85,
                "Mostly moderate",
                0.75,
                "Mostly low, some moderate",
                0.7,
                "Calm",
                0.6,
                "Mixed",
                0.65,
                0.6,
              ],
              // sustained = solid (critical hours run uninterrupted);
              // scattered = dashed (critical hours broken up).
              //
              // Roads with NO critical hours at all have no hourly pattern to
              // show, so they stay solid — the backend's "scattered" flag
              // covers them too (38% of scattered roads never hit critical),
              // and dashing them would imply a pattern that isn't there.
              "line-dasharray": [
                "case",
                ["==", ["get", "critical_hours"], 0],
                ["literal", [1]],
                [
                  "match",
                  ["get", "modifier"],
                  "scattered",
                  ["literal", [2, 1.5]],
                  ["literal", [1]],
                ],
              ],
            }}
          />
        </Source>
      )}

      {/* Road picked from the "Select Road Name" dropdown. */}
      <RoadGeometryLayerSearchResult roadGeometry={roadGeometry} />
      {roadGeometryLoading && <LoadingGeometryLayer />}
    </Map>
  );

  return (
    <MapCard>
      <MapArea>
        {miniReload ? (
          <React.Fragment key="map-reload">{commonMapView}</React.Fragment>
        ) : (
          commonMapView
        )}

        {riskLoading && <MapLoadingBadge>Loading road risk...</MapLoadingBadge>}

        {/* Legend is hidden when the sidebar is expanded — the panel covers
           the entire map so there is nothing to see behind it. */}
        {!sidebarExpanded && (
          <MapLegend>
            <LegendTitle>Risk Profile</LegendTitle>
            {profileLegend.map((item) => (
              <LegendItem key={item.label}>
                <LegendSwatch style={{ background: item.color }} />
                {item.label}
              </LegendItem>
            ))}

            <LegendDivider />
            <LegendSubTitle>Critical-hour pattern</LegendSubTitle>
            <LegendPatternItem>
              <LegendDashSwatch $dashed={false} />
              <span>Sustained</span>
            </LegendPatternItem>
            <LegendPatternItem>
              <LegendDashSwatch $dashed />
              <span>Scattered</span>
            </LegendPatternItem>
          </MapLegend>
        )}
      </MapArea>
    </MapCard>
  );
};

export default FlowReportMap;
