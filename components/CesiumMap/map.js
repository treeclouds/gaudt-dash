import {
  createWorldTerrain,
  createOsmBuildings,
  Cartesian3,
  Math as CesiumMath,
  Viewer,
  Ion,
} from "cesium";
import { useEffect } from "react";

// Name the component function to give it a display name
const CesiumMap = () => {
  useEffect(() => {
    Ion.defaultAccessToken =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJiYjlmZDQwNi1lZTk4LTRiMWEtYTZmNy1hYWQwMTE0NTA4YjAiLCJpZCI6MjMyMTczLCJpYXQiOjE3MjI1Njk5MTJ9.zYK14yfSExpMZOlnI7z116bF_2FR0iltHCxliN0Pat0";

    const viewer = new Viewer("cesiumContainer", {
      terrainProvider: createWorldTerrain(),
    });

    // Fly to the Imperial Palace, Chiyoda, Tokyo
    const imperialPalacePosition = Cartesian3.fromDegrees(
      139.7528, // Longitude of Imperial Palace
      35.6852, // Latitude of Imperial Palace
      500 // Height in meters above the ground
    );

    viewer.camera.flyTo({
      destination: imperialPalacePosition,
      orientation: {
        heading: CesiumMath.toRadians(-90), // Rotate the camera by 45 degrees
        pitch: CesiumMath.toRadians(-25), // Look down at a 30-degree angle
        roll: 0.0, // No roll for now
      },
    });

    // Add OSM buildings to the scene
    const buildingsTileset = createOsmBuildings();
    viewer.scene.primitives.add(buildingsTileset);
  }, []);

  return <div id="cesiumContainer" style={{ height: "100%", width: "100%" }} />;
};

// Export the named component
export default CesiumMap;
