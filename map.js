window.CESIUM_BASE_URL = "/Cesium";

import {
  Cartesian3,
  createOsmBuildingsAsync,
  Ion,
  Math as CesiumMath,
  Terrain,
  Viewer,
} from "cesium";
import "cesium/Build/Cesium/Widgets/widgets.css";
Ion.defaultAccessToken =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiI0MTcyYjBmZC0zYTg4LTQ3YmUtYjUwYS0yMzg2YTM2YThlZGQiLCJpZCI6MjM2NTIyLCJpYXQiOjE3MjQzOTUxMDV9.e4aMcVb1IqVcSRYTzgGkSkMmGyRIKB8_irmPr387FOo";
import { useEffect } from "react";
export default () => {
  useEffect(() => {
    const initializeCesium = async () => {
      const viewer = await new Viewer("cesiumContainer", {
        terrain: Terrain.fromWorldTerrain(),
      });

      viewer.camera.flyTo({
        destination: Cartesian3.fromDegrees(-122.4175, 37.655, 400),
        orientation: {
          heading: CesiumMath.toRadians(0.0),
          pitch: CesiumMath.toRadians(-15.0),
        },
      });

      const buildingsTileset = await createOsmBuildingsAsync();
      viewer.scene.primitives.add(buildingsTileset);
    };

    initializeCesium();
  }, []);
  return (
    <div id="cesiumContainer" style={{ height: "100vh", width: "100vw" }} />
  );
};
