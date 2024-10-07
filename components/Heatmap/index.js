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
  const [randomMarkers, setRandomMarkers] = useState([]);

  const updateMarkerAndCircle = (lng, lat) => {
    marker.current.setLngLat([lng, lat]);
    drawCircle([lng, lat], 800);
    const newHeatmapPoints = generateHeatmapPoints([lng, lat], 800, 10);
    setHeatmapData(newHeatmapPoints);
    addHeatmap(newHeatmapPoints);
  };

  const addRandomMarkers = (center, radius) => {
    // Remove existing markers from the map directly
    randomMarkers.forEach((marker) => marker.remove());

    // Generate new markers within the specified radius around the center
    const newMarkers = Array.from({ length: 5 }).map(() => {
      const angle = Math.random() * 2 * Math.PI;
      const distance = Math.random() * radius;
      const lng = center[0] + (distance * Math.cos(angle)) / 111320;
      const lat = center[1] + (distance * Math.sin(angle)) / 110540;

      const type = Math.random() > 0.5 ? "hospital" : "school";
      const color = type === "hospital" ? "red" : "blue";

      // Create and add the new marker to the map
      return new maplibregl.Marker({ color })
        .setLngLat([lng, lat])
        .setPopup(new maplibregl.Popup().setText(type))
        .addTo(map.current);
    });

    // Update the state with the new markers immediately
    console.log(newMarkers);
    setRandomMarkers(newMarkers);
  };

  useEffect(() => {
    return () => {
      // Clear markers on component unmount if any remain
      randomMarkers.forEach((marker) => marker.remove());
    };
  }, [randomMarkers]);

  useEffect(() => {
    const cityKey = Object.keys(city).find((key) => city[key] === sharedValue);
    const coordinates = cityKey ? cityCoordinates[cityKey] : null;

    if (!map.current && coordinates) {
      map.current = new maplibregl.Map({
        container: mapContainer.current,
        style: `https://api.maptiler.com/maps/streets/style.json?key=${process.env.NEXT_PUBLIC_MAPTILER_API_KEY}`,
        center: [coordinates.lng, coordinates.lat],
        zoom: 12,
      });

      map.current.on("style.load", () => {
        marker.current = new maplibregl.Marker()
          .setLngLat([coordinates.lng, coordinates.lat])
          .addTo(map.current);
        drawCircle([coordinates.lng, coordinates.lat], 800);
        addHeatmap([coordinates.lng, coordinates.lat]);
      });

      map.current.addControl(new maplibregl.NavigationControl(), "top-right");
    } else if (coordinates) {
      updateMarkerAndCircle(coordinates.lng, coordinates.lat);
    }

    return () => {
      randomMarkers.forEach((marker) => marker.remove());
      setRandomMarkers([]);
      if (map.current) {
        map.current.off("click");
        map.current.remove();
        map.current = null;
      }
    };
  }, [sharedValue]);

  useEffect(() => {
    if (map.current) {
      map.current.on("click", (e) => {
        updateMarkerAndCircle(e.lngLat.lng, e.lngLat.lat);
        addRandomMarkers([e.lngLat.lng, e.lngLat.lat], 800);
      });
    }
  }, []);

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

  const addHeatmap = (newPoints = []) => {
    // Safely handle cases where newPoints might be empty initially
    const features = newPoints.map((point) => ({
      type: "Feature",
      geometry: {
        type: "Point",
        coordinates: [point.lng, point.lat],
      },
      properties: {
        intensity: point.value,
      },
    }));

    const heatmapSource = {
      type: "geojson",
      data: {
        type: "FeatureCollection",
        features,
      },
    };

    if (!map.current.getSource("heatmap")) {
      map.current.addSource("heatmap", heatmapSource);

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
      map.current.getSource("heatmap").setData({
        type: "FeatureCollection",
        features,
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
