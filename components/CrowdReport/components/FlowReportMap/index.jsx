import React, { useState, useEffect, useRef } from "react";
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
  MapLoadingBadge,
} from "./element";

const token =
  "pk.eyJ1Ijoia3Jpc3RpYW4yNyIsImEiOiJjbGZtN3d3aG0wOWF0NDNsbHdjZXRrd24zIn0.OekZakK-ssflmiDa2kdalw";

// Risk tiers come straight from the API's metadata.risk_tiers.
// Low Risk stays muted on purpose: it covers ~96% of all road segments, so a
// saturated colour there would bury the segments that actually matter.
const RISK_COLORS = {
  "High Risk": "#ef4444",
  "Moderate Risk": "#f59e0b",
  "Low Risk": "#94a3b8",
};

const RISK_LEGEND = [
  { label: "High Risk", color: RISK_COLORS["High Risk"] },
  { label: "Moderate Risk", color: RISK_COLORS["Moderate Risk"] },
  { label: "Low Risk", color: RISK_COLORS["Low Risk"] },
];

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
 */
const FlowReportMap = ({
  riskData,
  riskLoading = false,
  roadGeometry,
  roadGeometryLoading = false,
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
              // Draw low -> high so the handful of high-risk segments never
              // get covered by the low-risk mesh.
              "line-sort-key": [
                "match",
                ["get", "risk_level"],
                "High Risk",
                3,
                "Moderate Risk",
                2,
                1,
              ],
            }}
            paint={{
              "line-color": [
                "match",
                ["get", "risk_level"],
                "High Risk",
                RISK_COLORS["High Risk"],
                "Moderate Risk",
                RISK_COLORS["Moderate Risk"],
                "Low Risk",
                RISK_COLORS["Low Risk"],
                "#94a3b8",
              ],
              "line-width": [
                "match",
                ["get", "risk_level"],
                "High Risk",
                4,
                "Moderate Risk",
                2.5,
                1.5,
              ],
              "line-opacity": [
                "match",
                ["get", "risk_level"],
                "High Risk",
                1,
                "Moderate Risk",
                0.9,
                0.55,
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

        {hasRiskData && (
          <MapLegend>
            <LegendTitle>Road Risk</LegendTitle>
            {RISK_LEGEND.map((item) => (
              <LegendItem key={item.label}>
                <LegendSwatch style={{ background: item.color }} />
                {item.label}
              </LegendItem>
            ))}
          </MapLegend>
        )}
      </MapArea>
    </MapCard>
  );
};

export default FlowReportMap;
