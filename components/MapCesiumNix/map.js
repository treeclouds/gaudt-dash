"use client";

import { useEffect, useRef, useState } from "react";
import {
  Viewer,
  Ion,
  Cesium3DTileset,
  Cartesian3,
  Cartographic,
  Math as CesiumMath,
  ScreenSpaceEventType,
} from "cesium";
import "cesium/Build/Cesium/Widgets/widgets.css";

const CesiumViewer = () => {
  const containerRef = useRef(null);
  const [popup, setPopup] = useState(null); // 👈 store lat/lng/height

  useEffect(() => {
    Ion.defaultAccessToken = process.env.NEXT_PUBLIC_CESIUM_TOKEN;

    const viewer = new Viewer(containerRef.current, {
      imageryProvider: false,
      baseLayerPicker: false,
      geocoder: true,
      homeButton: false,
      sceneModePicker: false,
      navigationHelpButton: false,
      animation: false,
      timeline: false,
      fullscreenButton: false,
      infoBox: false, // 👈 disable broken Cesium InfoBox
      selectionIndicator: false,
    });

    viewer.scene.camera.flyTo({
      destination: Cartesian3.fromDegrees(-73.9654, 40.7829, 1500),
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

    // Handle clicks
    viewer.screenSpaceEventHandler.setInputAction((movement) => {
      const picked = viewer.scene.pick(movement.position);
      const cartesian = viewer.scene.pickPosition(movement.position);

      if (picked && cartesian) {
        const cartographic = Cartographic.fromCartesian(cartesian);
        const longitude = CesiumMath.toDegrees(cartographic.longitude);
        const latitude = CesiumMath.toDegrees(cartographic.latitude);
        const height = cartographic.height;

        // Save popup info
        setPopup({
          lat: latitude.toFixed(6),
          lng: longitude.toFixed(6),
          height: height.toFixed(2),
        });
      } else {
        setPopup(null);
      }
    }, ScreenSpaceEventType.LEFT_CLICK);

    return () => {
      viewer.destroy();
    };
  }, []);

  return (
    <div style={{ position: "relative", width: "100%", height: "100vh" }}>
      <div
        id="cesiumContainer"
        ref={containerRef}
        style={{ width: "100%", height: "100%" }}
      />

      {popup && (
        <div
          style={{
            position: "absolute",
            top: 50,
            right: 20,
            backgroundColor: "white",
            padding: "10px",
            borderRadius: "6px",
            boxShadow: "0 0 10px rgba(0,0,0,0.3)",
            zIndex: 1000,
          }}
        >
          <h3>📍 Clicked Position</h3>
          <p>
            <b>Lat:</b> {popup.lat}
          </p>
          <p>
            <b>Lng:</b> {popup.lng}
          </p>
          <p>
            <b>Height:</b> {popup.height} m
          </p>
        </div>
      )}
    </div>
  );
};

export default CesiumViewer;
