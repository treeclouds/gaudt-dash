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
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJiYjlmZDQwNi1lZTk4LTRiMWEtYTZmNy1hYWQwMTE0NTA4YjAiLCJpZCI6MjMyMTczLCJpYXQiOjE3MjI1Njk5MTJ9.zYK14yfSExpMZOlnI7z116bF_2FR0iltHCxliN0Pat0";
    const viewer = new Viewer("cesiumContainer", {
      terrainProvider: createWorldTerrain(),
    });
    viewer.camera.flyTo({
      destination: new Cartesian3(
        -3955109.854745226,
        3361778.037915026,
        3700100.2694189543
      ),
      orientation: {
        direction: new Cartesian3(
          -0.5041450320679635,
          -0.6923245173006958,
          -0.5164693434893356
        ),
        up: new Cartesian3(
          -0.7628202030277528,
          0.2718774721142018,
          0.5867125733998238
        ),
      },
    });
    



    const buildingsTileset = createOsmBuildings();
    viewer.scene.primitives.add(buildingsTileset);
  }, []);
  return (
    <div id="cesiumContainer" style={{ height: "100vh", width: "100vw" }} />
  );
};
