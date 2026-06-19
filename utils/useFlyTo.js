// hooks/useRoadFlyTo.js
import { useCallback } from "react";

const useRoadFlyTo = (mapRef) => {
  const flyToRoad = useCallback(
    (roadGeometryData) => {
      const coords = roadGeometryData?.features?.flatMap((feature) => {
        const geom = feature?.geometry;
        if (!geom) return [];

        if (geom.type === "Polygon") {
          return geom.coordinates[0];
        } else if (geom.type === "MultiPolygon") {
          return geom.coordinates.flatMap((poly) => poly[0]);
        }
        return [];
      });

      if (coords?.length && mapRef.current) {
        const avgLng = coords.reduce((sum, c) => sum + c[0], 0) / coords.length;
        const avgLat = coords.reduce((sum, c) => sum + c[1], 0) / coords.length;

        mapRef.current.flyTo({
          center: [avgLng, avgLat],
          zoom: 13,
          speed: 1.5,
          curve: 1.8,
        });
      }
    },
    [mapRef],
  );

  return { flyToRoad };
};

export default useRoadFlyTo;
