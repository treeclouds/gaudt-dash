import React, { useState, useEffect } from "react";
import Map, {
  NavigationControl,
  FullscreenControl,
} from "react-map-gl";
import { useSharedState } from "../../../../context/SharedStateContext";
import { OutlineBoundaryGlobal } from "@/utils/formatter";
import { MapCard, MapArea } from "./element";

const token =
  "pk.eyJ1Ijoia3Jpc3RpYW4yNyIsImEiOiJjbGZtN3d3aG0wOWF0NDNsbHdjZXRrd24zIn0.OekZakK-ssflmiDa2kdalw";

/**
 * FlowReportMap — stripped-down map that auto-centres on cityDetail
 * from sharedValue. No flow lines, no geometry layers — just the base map
 * with city boundary overlay.
 */
const FlowReportMap = () => {
  const { sharedValue, cityDetail } = useSharedState();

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

  const commonMapView = (
    <Map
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
      </MapArea>
    </MapCard>
  );
};

export default FlowReportMap;
