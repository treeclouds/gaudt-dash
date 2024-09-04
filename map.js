import {
  createWorldTerrain,
  createOsmBuildings,
  Cartesian3,
  Math as CesiumMath,
  Viewer,
  Ion,
} from "cesium";
import { useEffect } from "react";
export default () => {
  useEffect(() => {
    Ion.defaultAccessToken =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiI0MTcyYjBmZC0zYTg4LTQ3YmUtYjUwYS0yMzg2YTM2YThlZGQiLCJpZCI6MjM2NTIyLCJpYXQiOjE3MjQzOTUxMDV9.e4aMcVb1IqVcSRYTzgGkSkMmGyRIKB8_irmPr387FOo";
    const viewer = new Viewer("cesiumContainer", {
      terrainProvider: createWorldTerrain(),
    });
    viewer.camera.flyTo({
      destination: Cartesian3.fromDegrees(-104.9903, 39.7392, 400), // Denver, Colorado
      orientation: {
        heading: CesiumMath.toRadians(0.0),
        pitch: CesiumMath.toRadians(-15.0),
      },
    });



    const buildingsTileset = createOsmBuildings();
    viewer.scene.primitives.add(buildingsTileset);
  }, []);
  return (
    <div id="cesiumContainer" style={{ height: "100vh", width: "100vw" }} />
  );
};
