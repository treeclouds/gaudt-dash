"use client"; // If you're on Next.js 13+

import { useEffect, useRef } from "react";
import {
  Viewer,
  Ion,
  Cesium3DTileset,
  Cartesian3,
  Math as CesiumMath,
} from "cesium";
import "cesium/Build/Cesium/Widgets/widgets.css";

const CesiumViewer = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    // Disable Ion access token (or set if needed)
    Ion.defaultAccessToken = process.env.NEXT_PUBLIC_CESIUM_TOKEN;

    const viewer = new Viewer(containerRef.current, {
      imageryProvider: false,
      baseLayerPicker: false,
    });
    const imperialPalacePosition = Cartesian3.fromDegrees(
      139.7528, // Longitude
      35.6852, // Latitude
      130 // Height
    );

    viewer.scene.camera.flyTo({
      destination: imperialPalacePosition,
      orientation: {
        heading: CesiumMath.toRadians(0.0),
        pitch: CesiumMath.toRadians(-30.0),
        roll: 0.0,
      },
    });

    Cesium3DTileset.fromUrl(
      `https://tile.googleapis.com/v1/3dtiles/root.json?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`
    )
      .then((tileset) => {
        viewer.scene.primitives.add(tileset);
        viewer.zoomTo(tileset);
      })
      .catch((err) => {
        console.error("Failed to load tileset:", err);
      });

    return () => {
      viewer.destroy();
    };
  }, []);

  return (
    <div
      id="cesiumContainer"
      ref={containerRef}
      style={{ width: "100%", height: "100vh" }}
    />
  );
};

export default CesiumViewer;
