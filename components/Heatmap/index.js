import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import * as turf from "@turf/turf";
import { city, cityCoordinates } from "../../utils/config";
import { useSharedState } from "../../context/SharedStateContext";

const Map = () => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const marker = useRef(null);
  const [lngLat, setLngLat] = useState([106.84513, -6.21462]); // Jakarta coordinates
  const { sharedValue } = useSharedState();
  // Example heatmap data points
  const [heatmapData, setHeatmapData] = useState([]);

  useEffect(() => {
    const cityKey = Object.keys(city).find((key) => city[key] === sharedValue);
    const coordinates = cityCoordinates[cityKey];

    if (!map.current) {
      map.current = new maplibregl.Map({
        container: mapContainer.current,
        style: `https://api.maptiler.com/maps/streets/style.json?key=${process.env.NEXT_PUBLIC_MAPTILER_API_KEY}`,
        center: [coordinates.lng, coordinates.lat],
        zoom: 12,
      });

      // Wait for the style to load before adding the marker and circle
      map.current.on("style.load", () => {
        // Add marker
        marker.current = new maplibregl.Marker()
          .setLngLat([coordinates.lng, coordinates.lat])
          .addTo(map.current);

        // Draw initial circle
        drawCircle([coordinates.lng, coordinates.lat], 800);
        addHeatmap();
      });

      map.current.addControl(new maplibregl.NavigationControl(), "top-right");

      map.current.on("click", (e) => {
        const { lng, lat } = e.lngLat;
        marker.current.setLngLat([lng, lat]);
        setLngLat([lng, lat]);
        drawCircle([lng, lat], 800); // Draw circle on click
        const newHeatmapPoints = generateHeatmapPoints([lng, lat], 800, 10);
        setHeatmapData(newHeatmapPoints);
        addHeatmap(newHeatmapPoints);
      });
    } else {
      map.current.setCenter([coordinates.lng, coordinates.lat]);
      marker.current.setLngLat([coordinates.lng, coordinates.lat]);
      drawCircle([coordinates.lng, coordinates.lat], 800);
    }
  }, [sharedValue]);

  const drawCircle = (center, radius) => {
    const circle = turf.circle(center, radius / 1000, {
      steps: 64,
      units: "kilometers",
    });

    if (map.current.getSource("circle")) {
      map.current.getSource("circle").setData(circle);
    } else {
      map.current.addSource("circle", {
        type: "geojson",
        data: circle,
      });

      // Add the fill layer for the circle (transparent)
      map.current.addLayer({
        id: "circle-fill",
        type: "fill",
        source: "circle",
        layout: {},
        paint: {
          "fill-opacity": 0, // Make the fill transparent
        },
      });

      // Add the line layer for the dotted border
      map.current.addLayer({
        id: "circle-line",
        type: "line",
        source: "circle",
        layout: {
          "line-cap": "round",
          "line-join": "round",
        },
        paint: {
          "line-color": "rgba(255, 0, 0, 1)", // Border color
          "line-width": 2,
          "line-dasharray": [2, 2], // Dotted line
        },
      });
    }
  };

  const addHeatmap = (newPoints) => {
    // Create a heatmap source
    const heatmapSource = {
      type: "geojson",
      data: {
        type: "FeatureCollection",
        features: newPoints.map((point) => ({
          type: "Feature",
          geometry: {
            type: "Point",
            coordinates: [point.lng, point.lat],
          },
          properties: {
            intensity: point.value,
          },
        })),
      },
    };

    // Add heatmap source
    if (!map.current.getSource("heatmap")) {
      map.current.addSource("heatmap", heatmapSource);

      // Add heatmap layer
      map.current.addLayer({
        id: "heatmap",
        type: "heatmap",
        source: "heatmap",
        maxzoom: 15,
        paint: {
          "heatmap-weight": [
            "interpolate",
            ["linear"],
            ["get", "intensity"],
            0,
            0,
            100,
            1,
          ],
          "heatmap-intensity": 1,
          "heatmap-radius": 20,
          "heatmap-opacity": 0.8,
        },
      });
    } else {
      // Update heatmap data if it already exists
      map.current.getSource("heatmap").setData({
        type: "FeatureCollection",
        features: newPoints.map((point) => ({
          type: "Feature",
          geometry: {
            type: "Point",
            coordinates: [point.lng, point.lat],
          },
          properties: {
            intensity: point.value,
          },
        })),
      });
    }
  };
  const generateHeatmapPoints = (center, radius, count) => {
    const points = [];
    for (let i = 0; i < count; i++) {
      // Generate random angle and distance
      const angle = Math.random() * 2 * Math.PI;
      const distance = Math.random() * radius;

      // Calculate new point's latitude and longitude
      const newLng = center[0] + (distance * Math.cos(angle)) / 111320; // Convert meters to degrees
      const newLat = center[1] + (distance * Math.sin(angle)) / 110540; // Convert meters to degrees

      // Create a point with random intensity value
      points.push({ lng: newLng, lat: newLat, value: Math.random() * 100 });
    }
    return points;
  };

  return (
    <div>
      <div ref={mapContainer} style={{ width: "100%", height: "100vh" }} />
    </div>
  );
};

export default Map;
