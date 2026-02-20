import React, { useState, useEffect, useRef, useMemo } from "react";
import DropDownCardAfforadbility from "./Components/dropDownCardAfforadbility";
import { Wrapper } from "./element";
import Summary from "./Summary";
import Map, {
  Layer,
  Source,
  Marker,
  NavigationControl,
  FullscreenControl,
} from "react-map-gl";
import EmptyContent from "./Components/EmptyContent";
import "mapbox-gl/dist/mapbox-gl.css";
import { postRouteDiversionFunction } from "../../api/saga";
import Image from "next/image";
import { useSharedState } from "../../context/SharedStateContext";
import "@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css";
import { OutlineBoundaryGlobal } from "@/utils/formatter";
import { VaranasiOverlayMap } from "..";

// Move transitVehicle outside component to prevent recreation on every render
const transitVehicle = [
  "BUS",
  "TRAIN",
  "MRT",
  "LRT",
  "WALKING",
  "ANGKOT",
  "MIKROTRANS",
  "OTHERS",
];

const RouteDiversionAnalyzer = () => {
  const mapRef = useRef();
  const [draw, setDraw] = useState(null);
  const [drawnShapes, setDrawnShapes] = useState([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentDrawMode, setCurrentDrawMode] = useState(null);

  // Custom drawing states
  const [drawnCircles, setDrawnCircles] = useState([]);
  const [drawnPolygons, setDrawnPolygons] = useState([]);
  const [drawnSquares, setDrawnSquares] = useState([]);
  const [drawnPoints, setDrawnPoints] = useState([]);
  const [drawnLines, setDrawnLines] = useState([]);
  const [drawnStraightLines, setDrawnStraightLines] = useState([]);
  const [currentPolygonPoints, setCurrentPolygonPoints] = useState([]);
  const [currentLinePoints, setCurrentLinePoints] = useState([]);
  const [currentStraightLinePoints, setCurrentStraightLinePoints] = useState(
    [],
  );

  // Interactive drawing states
  const [isInteractiveDrawing, setIsInteractiveDrawing] = useState(false);
  const [drawingType, setDrawingType] = useState(null);
  const [dragStart, setDragStart] = useState(null);
  const [dragCurrent, setDragCurrent] = useState(null);
  const [tempShapeId, setTempShapeId] = useState(null);
  const [isMouseDown, setIsMouseDown] = useState(false);

  const DISABLED_ALL = useMemo(() => {
    return (
      drawnCircles.length +
        drawnSquares.length +
        drawnPolygons.length +
        drawnPoints.length +
        drawnStraightLines.length ===
      3
    );
  }, [
    drawnCircles,
    drawnSquares,
    drawnPolygons,
    drawnPoints,
    drawnStraightLines,
  ]);

  // Freeshape polygon states
  const [isDrawingPolygon, setIsDrawingPolygon] = useState(false);
  const [polygonPoints, setPolygonPoints] = useState([]);
  const [tempPolygonId, setTempPolygonId] = useState(null);

  // Straight line drawing states
  const [isDrawingStraightLine, setIsDrawingStraightLine] = useState(false);
  const [straightLineTempId, setStraightLineTempId] = useState(null);

  // Shape selection states
  const [selectedShapeId, setSelectedShapeId] = useState(null);
  const [selectionMode, setSelectionMode] = useState(false);

  // Road display states
  const [displayRoadMode, setDisplayRoadMode] = useState(false);
  const [direction, setDirection] = useState(null);
  const [direction2, setDirection2] = useState(null);
  const [mapDirectionDriving, setMapDirectionDriving] = useState(null);
  const [pointStartTransit, setTransitStartPoint] = useState([]);
  const [pointEndTransit, setTransitEndPoint] = useState([]);
  const [startPoint, setStartPoint] = useState(null);
  const [endPoint, setEndPoint] = useState(null);
  const [clickMode, setClickMode] = useState("start");
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState([
    { label: "Transit", value: "transit" },
  ]);
  const [miniReload, setMiniReload] = useState(false);
  const [isClick, setIsClick] = useState(false);
  const [origin, setOrigin] = useState(null);
  const [destination, setDestination] = useState(null);
  // Point placement mode
  const [isPlacingPoint, setIsPlacingPoint] = useState(false);

  const getModeIconPath = (mode) => {
    switch (mode) {
      case "BUS":
        return "/icons/bus-blue-icon-map.svg";
      case "TRAIN":
        return "/icons/train-red-icon-map.svg";
      case "MRT":
        return "/icons/MRT_square.svg";
      case "LRT":
        return "/icons/LRT_square.svg";
      case "MIKROTRANS":
      case "ANGKOT":
        return "/icons/Microbus_square.svg";
      case "OTHERS":
        return "/icons/Others_square.svg";
      default:
        return "/icons/Others_square.svg";
    }
  };

  // Road direction API call effect
  useEffect(() => {
    if (startPoint !== null && endPoint !== null) {
      setLoading(true);
      const getDirection = async function () {
        let payload = {
          city: sharedValue,
          stops: `${startPoint[1]},${startPoint[0]};${endPoint[1]},${endPoint[0]}`,
        };
        let payload2 = generateGeoJSONWithBarriers(
          sharedValue,
          `${startPoint[1]},${startPoint[0]};${endPoint[1]},${endPoint[0]}`,
        );

        console.log("Payload for direction API:", payload2);
        try {
          const [result1, result2] = await Promise.all([
            postRouteDiversionFunction(payload),
            postRouteDiversionFunction(payload2),
          ]);

          if (result1.status === 200) setDirection(result1.data);
          if (result2.status === 200) setDirection2(result2.data);
        } catch (error) {
          console.error("Error fetching directions:", error);
        } finally {
          setLoading(false);
        }
      };

      getDirection();

      return () => {
        setDirection(null);
        setMapDirectionDriving(null);
      };
    }
  }, [
    startPoint,
    endPoint,
    drawnCircles,
    drawnSquares,
    drawnPolygons,
    drawnPoints,
    drawnStraightLines,
  ]);

  const addFinalPoint = (shapeId, lngLat, color = "#e11d48") => {
    const map = mapRef.current?.getMap();
    if (!map) return;

    map.addSource(shapeId, {
      type: "geojson",
      data: {
        type: "Feature",
        geometry: { type: "Point", coordinates: lngLat }, // [lng, lat]
      },
    });

    map.addLayer({
      id: shapeId,
      type: "circle",
      source: shapeId,
      paint: {
        "circle-radius": 6,
        "circle-color": color,
        "circle-stroke-width": 2,
        "circle-stroke-color": "#ffffff",
      },
    });
  };

  // Helper functions for creating shapes
  const createCircleCoordinates = (center, radiusInKm) => {
    const points = [];
    const distanceX =
      radiusInKm / (111.32 * Math.cos((center[0] * Math.PI) / 180));
    const distanceY = radiusInKm / 110.54;

    for (let i = 0; i < 64; i++) {
      const theta = (i / 64) * (2 * Math.PI);
      const x = distanceX * Math.cos(theta);
      const y = distanceY * Math.sin(theta);
      points.push([center[1] + x, center[0] + y]);
    }
    points.push(points[0]);
    return points;
  };

  const createSquareCoordinates = (corner1, corner2) => {
    const [lat1, lng1] = corner1;
    const [lat2, lng2] = corner2;

    return [
      [lng1, lat1],
      [lng2, lat1],
      [lng2, lat2],
      [lng1, lat2],
      [lng1, lat1],
    ];
  };

  const calculateDistance = (point1, point2) => {
    const [lat1, lng1] = point1;
    const [lat2, lng2] = point2;

    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const addOrUpdateTempShape = (
    shapeId,
    coordinates,
    type,
    color = "#ff0000",
    fillColor = "rgba(255, 0, 0, 0.1)",
  ) => {
    const map = mapRef.current?.getMap();
    if (!map) return;

    // Remove existing temp shape if it exists
    if (map.getLayer(`${shapeId}-fill`)) {
      map.removeLayer(`${shapeId}-fill`);
    }
    if (map.getLayer(shapeId)) {
      map.removeLayer(shapeId);
    }
    if (map.getSource(shapeId)) {
      map.removeSource(shapeId);
    }

    // Add new temp shape source
    map.addSource(shapeId, {
      type: "geojson",
      data: {
        type: "Feature",
        geometry: {
          type: "Polygon",
          coordinates: [coordinates],
        },
      },
    });

    // Add fill layer (background) - IMPORTANT: Add fill layer FIRST, then outline
    map.addLayer({
      id: `${shapeId}-fill`,
      type: "fill",
      source: shapeId,
      paint: {
        "fill-color": fillColor,
        "fill-opacity": 0.4,
      },
    });

    // Add outline layer
    map.addLayer({
      id: shapeId,
      type: "line",
      source: shapeId,
      paint: {
        "line-color": color,
        "line-width": 2,
        "line-opacity": 1.0,
        "line-dasharray": [3, 3],
      },
    });
  };

  const removeTempShape = (shapeId) => {
    const map = mapRef.current?.getMap();
    if (!map) return;

    if (map.getLayer(`${shapeId}-fill`)) {
      map.removeLayer(`${shapeId}-fill`);
    }
    if (map.getLayer(shapeId)) {
      map.removeLayer(shapeId);
    }
    if (map.getSource(shapeId)) {
      map.removeSource(shapeId);
    }
  };

  const addFinalShape = (
    shapeId,
    coordinates,
    type,
    color,
    fillColor,
    isSelected = false,
  ) => {
    const map = mapRef.current?.getMap();
    if (!map) return;

    map.addSource(shapeId, {
      type: "geojson",
      data: {
        type: "Feature",
        geometry: {
          type: "Polygon",
          coordinates: [coordinates],
        },
      },
    });

    // Add fill layer (background) - IMPORTANT: Add fill layer FIRST
    map.addLayer({
      id: `${shapeId}-fill`,
      type: "fill",
      source: shapeId,
      paint: {
        "fill-color": fillColor,
        "fill-opacity": 0.5,
      },
    });

    // Add outline layer
    map.addLayer({
      id: shapeId,
      type: "line",
      source: shapeId,
      paint: {
        "line-color": isSelected ? "#ff0000" : color,
        "line-width": isSelected ? 4 : 3,
        "line-opacity": 1.0,
      },
    });
  };

  // Function to add temp polygon points visualization
  const addTempPolygonPoints = (points, tempId) => {
    const map = mapRef.current?.getMap();
    if (!map || points.length < 1) return;

    // Remove existing temp polygon if it exists
    if (map.getLayer(`${tempId}-points`)) {
      map.removeLayer(`${tempId}-points`);
    }
    if (map.getLayer(`${tempId}-lines`)) {
      map.removeLayer(`${tempId}-lines`);
    }
    if (map.getSource(tempId)) {
      map.removeSource(tempId);
    }

    // Create points for visualization
    const pointFeatures = points.map((point, index) => ({
      type: "Feature",
      properties: { index },
      geometry: {
        type: "Point",
        coordinates: [point[1], point[0]], // lng, lat
      },
    }));

    // Create lines between points
    let lineFeatures = [];
    if (points.length > 1) {
      const lineCoordinates = points.map((point) => [point[1], point[0]]);
      lineFeatures = [
        {
          type: "Feature",
          geometry: {
            type: "LineString",
            coordinates: lineCoordinates,
          },
        },
      ];
    }

    // Add source with both points and lines
    map.addSource(tempId, {
      type: "geojson",
      data: {
        type: "FeatureCollection",
        features: [...pointFeatures, ...lineFeatures],
      },
    });

    // Add point visualization
    map.addLayer({
      id: `${tempId}-points`,
      type: "circle",
      source: tempId,
      filter: ["==", "$type", "Point"],
      paint: {
        "circle-radius": 5,
        "circle-color": "#ff6b35",
        "circle-stroke-width": 2,
        "circle-stroke-color": "#ffffff",
      },
    });

    // Add line visualization
    if (lineFeatures.length > 0) {
      map.addLayer({
        id: `${tempId}-lines`,
        type: "line",
        source: tempId,
        filter: ["==", "$type", "LineString"],
        paint: {
          "line-color": "#ff6b35",
          "line-width": 2,
          "line-dasharray": [2, 2],
        },
      });
    }
  };

  // Helper function to get original shape color
  const getShapeColor = (shapeId) => {
    if (shapeId.includes("circle")) return "#007cbf";
    if (shapeId.includes("square")) return "#28a745";
    if (shapeId.includes("polygon")) return "#ff6b35";
    if (shapeId.includes("point")) return "#e11d48";
    if (shapeId.includes("straightline")) return "#ffa500";
    return "#007cbf";
  };

  // Function to update shape selection styling
  const updateShapeSelection = (shapeId, isSelected) => {
    const map = mapRef.current?.getMap();
    if (!map || !map.getLayer(shapeId)) return;

    const layer = map.getLayer(shapeId);
    if (!layer) return;

    if (layer.type === "line") {
      map.setPaintProperty(
        shapeId,
        "line-color",
        isSelected ? "#ff0000" : getShapeColor(shapeId),
      );
      map.setPaintProperty(shapeId, "line-width", isSelected ? 4 : 3);
    } else if (layer.type === "circle") {
      map.setPaintProperty(
        shapeId,
        "circle-color",
        isSelected ? "#ff0000" : getShapeColor(shapeId),
      );
      map.setPaintProperty(shapeId, "circle-radius", isSelected ? 8 : 6);
    }
  };

  // Function to handle polygon clicks
  const handlePolygonClick = (e) => {
    if (!isDrawingPolygon) return;

    const clickPoint = [e.lngLat.lat, e.lngLat.lng];
    const newPoints = [...polygonPoints, clickPoint];

    console.log(`Added polygon point ${newPoints.length}:`, clickPoint);
    setPolygonPoints(newPoints);

    // Update temp visualization
    if (tempPolygonId) {
      addTempPolygonPoints(newPoints, tempPolygonId);
    }
  };

  // Function to handle shape clicking for selection
  const handleShapeClick = (e) => {
    if (!selectionMode) return;

    const map = mapRef.current?.getMap();
    if (!map) return;

    const features = map.queryRenderedFeatures(e.point);

    // Find clicked shape
    let clickedShapeId = null;
    for (const feature of features) {
      const layerId = feature.layer.id;
      if (
        layerId.includes("circle-") ||
        layerId.includes("square-") ||
        layerId.includes("polygon-") ||
        layerId.includes("point-") ||
        layerId.includes("straightline-")
      ) {
        // Remove -fill suffix if present
        clickedShapeId = layerId.replace("-fill", "");
        break;
      }
    }

    if (clickedShapeId) {
      // Deselect previous shape
      if (selectedShapeId && selectedShapeId !== clickedShapeId) {
        updateShapeSelection(selectedShapeId, false);
      }

      // Select new shape
      if (selectedShapeId === clickedShapeId) {
        // Deselect if clicking the same shape
        setSelectedShapeId(null);
        updateShapeSelection(clickedShapeId, false);
      } else {
        setSelectedShapeId(clickedShapeId);
        updateShapeSelection(clickedShapeId, true);
      }
    } else {
      // Clicked empty space, deselect all
      if (selectedShapeId) {
        updateShapeSelection(selectedShapeId, false);
        setSelectedShapeId(null);
      }
    }
  };

  // Function to finish polygon drawing
  const finishPolygon = () => {
    if (polygonPoints.length < 3) {
      alert("A polygon needs at least 3 points. Click more points on the map.");
      return;
    }

    console.log("Finishing polygon with points:", polygonPoints);

    // Create closed polygon coordinates (add first point at the end)
    const closedCoordinates = [
      ...polygonPoints.map((point) => [point[1], point[0]]),
      [polygonPoints[0][1], polygonPoints[0][0]],
    ];

    const polygonId = `polygon-${Date.now()}`;
    const color = "#ff6b35";
    const fillColor = "#ff6b35";

    const polygonData = {
      id: polygonId,
      type: "polygon",
      coordinates: [closedCoordinates],
      points: polygonPoints,
    };

    // Remove temp visualization
    if (tempPolygonId) {
      removeTempShape(tempPolygonId);
      const map = mapRef.current?.getMap();
      if (map) {
        if (map.getLayer(`${tempPolygonId}-points`)) {
          map.removeLayer(`${tempPolygonId}-points`);
        }
        if (map.getLayer(`${tempPolygonId}-lines`)) {
          map.removeLayer(`${tempPolygonId}-lines`);
        }
      }
    }

    // Add final polygon
    addFinalShape(polygonId, closedCoordinates, "polygon", color, fillColor);

    // Save to state
    setDrawnPolygons((prev) => [...prev, polygonData]);

    // Reset polygon drawing state
    setIsDrawingPolygon(false);
    setPolygonPoints([]);
    setTempPolygonId(null);

    console.log("Polygon drawing completed:", polygonData);
  };

  // Function to cancel polygon drawing
  const cancelPolygon = () => {
    console.log("Cancelling polygon drawing");

    // Remove temp visualization
    if (tempPolygonId) {
      removeTempShape(tempPolygonId);
      const map = mapRef.current?.getMap();
      if (map) {
        if (map.getLayer(`${tempPolygonId}-points`)) {
          map.removeLayer(`${tempPolygonId}-points`);
        }
        if (map.getLayer(`${tempPolygonId}-lines`)) {
          map.removeLayer(`${tempPolygonId}-lines`);
        }
      }
    }

    // Reset state
    setIsDrawingPolygon(false);
    setPolygonPoints([]);
    setTempPolygonId(null);
  };

  // Function to add a straight line to the map
  const addFinalStraightLine = (lineId, coordinates, color = "#ffa500") => {
    const map = mapRef.current?.getMap();
    if (!map) return;

    map.addSource(lineId, {
      type: "geojson",
      data: {
        type: "Feature",
        geometry: {
          type: "LineString",
          coordinates: coordinates,
        },
      },
    });

    map.addLayer({
      id: lineId,
      type: "line",
      source: lineId,
      paint: {
        "line-color": color,
        "line-width": 3,
        "line-opacity": 1.0,
      },
    });
  };

  // Function to visualize temporary straight line points and segments
  const addTempStraightLinePoints = (points, tempId) => {
    const map = mapRef.current?.getMap();
    if (!map || points.length < 1) return;

    // Remove existing temp visualization
    if (map.getLayer(`${tempId}-points`)) map.removeLayer(`${tempId}-points`);
    if (map.getLayer(`${tempId}-lines`)) map.removeLayer(`${tempId}-lines`);
    if (map.getSource(tempId)) map.removeSource(tempId);

    // Add new source with points and lines
    map.addSource(tempId, {
      type: "geojson",
      data: {
        type: "FeatureCollection",
        features: [
          ...points.map((point, index) => ({
            type: "Feature",
            properties: { index },
            geometry: {
              type: "Point",
              coordinates: point,
            },
          })),
          points.length > 1
            ? {
                type: "Feature",
                geometry: {
                  type: "LineString",
                  coordinates: points,
                },
              }
            : null,
        ].filter(Boolean),
      },
    });

    // Add point visualization
    map.addLayer({
      id: `${tempId}-points`,
      type: "circle",
      source: tempId,
      filter: ["==", "$type", "Point"],
      paint: {
        "circle-radius": 5,
        "circle-color": "#ffa500",
        "circle-stroke-width": 2,
        "circle-stroke-color": "#ffffff",
      },
    });

    // Add line visualization
    if (points.length > 1) {
      map.addLayer({
        id: `${tempId}-lines`,
        type: "line",
        source: tempId,
        filter: ["==", "$type", "LineString"],
        paint: {
          "line-color": "#ffa500",
          "line-width": 2,
          "line-dasharray": [2, 2],
        },
      });
    }
  };

  // Function to handle straight line clicks
  const handleStraightLineClick = (e) => {
    console.log("handleStraightLineClick called", {
      isDrawingStraightLine,
      straightLineTempId,
      currentPointsCount: currentStraightLinePoints.length,
    });

    if (!isDrawingStraightLine) {
      console.log("Not in straight line drawing mode, returning");
      return;
    }

    const clickPoint = [e.lngLat.lng, e.lngLat.lat];
    const newPoints = [...currentStraightLinePoints, clickPoint];

    console.log(`Added straight line point ${newPoints.length}:`, clickPoint);
    setCurrentStraightLinePoints(newPoints);

    if (straightLineTempId) {
      console.log("Updating temp visualization with points:", newPoints);
      addTempStraightLinePoints(newPoints, straightLineTempId);
    } else {
      console.log("No straightLineTempId found!");
    }
  };

  // Function to finish straight line drawing
  const finishStraightLine = () => {
    if (currentStraightLinePoints.length < 2) {
      alert(
        "A straight line needs at least 2 points. Click more points on the map.",
      );
      return;
    }

    const lineId = `straightline-${Date.now()}`;
    const color = "#ffa500";

    const lineData = {
      id: lineId,
      type: "straightline",
      coordinates: currentStraightLinePoints,
    };

    // Remove temp visualization
    if (straightLineTempId) {
      const map = mapRef.current?.getMap();
      if (map) {
        if (map.getLayer(`${straightLineTempId}-points`))
          map.removeLayer(`${straightLineTempId}-points`);
        if (map.getLayer(`${straightLineTempId}-lines`))
          map.removeLayer(`${straightLineTempId}-lines`);
        if (map.getSource(straightLineTempId))
          map.removeSource(straightLineTempId);
      }
    }

    addFinalStraightLine(lineId, currentStraightLinePoints, color);
    setDrawnStraightLines((prev) => [...prev, lineData]);

    setIsDrawingStraightLine(false);
    setCurrentStraightLinePoints([]);
    setStraightLineTempId(null);
  };

  // Function to cancel straight line drawing
  const cancelStraightLine = () => {
    if (straightLineTempId) {
      const map = mapRef.current?.getMap();
      if (map) {
        if (map.getLayer(`${straightLineTempId}-points`))
          map.removeLayer(`${straightLineTempId}-points`);
        if (map.getLayer(`${straightLineTempId}-lines`))
          map.removeLayer(`${straightLineTempId}-lines`);
        if (map.getSource(straightLineTempId))
          map.removeSource(straightLineTempId);
      }
    }

    setIsDrawingStraightLine(false);
    setCurrentStraightLinePoints([]);
    setStraightLineTempId(null);
  };

  // Function to delete selected shape
  const deleteSelectedShape = () => {
    if (!selectedShapeId) {
      alert(
        'Please select a shape first by clicking "Select Shape" and then clicking on a shape.',
      );
      return;
    }

    const map = mapRef.current?.getMap();
    if (map) {
      // Remove layers
      if (map.getLayer(`${selectedShapeId}-fill`)) {
        map.removeLayer(`${selectedShapeId}-fill`);
      }
      if (map.getLayer(selectedShapeId)) {
        map.removeLayer(selectedShapeId);
      }
      if (map.getSource(selectedShapeId)) {
        map.removeSource(selectedShapeId);
      }

      // Remove from state arrays
      if (selectedShapeId.includes("circle")) {
        setDrawnCircles((prev) =>
          prev.filter((circle) => circle.id !== selectedShapeId),
        );
      } else if (selectedShapeId.includes("square")) {
        setDrawnSquares((prev) =>
          prev.filter((square) => square.id !== selectedShapeId),
        );
      } else if (selectedShapeId.includes("polygon")) {
        setDrawnPolygons((prev) =>
          prev.filter((polygon) => polygon.id !== selectedShapeId),
        );
      } else if (selectedShapeId.includes("point")) {
        setDrawnPoints((prev) => prev.filter((p) => p.id !== selectedShapeId));
      } else if (selectedShapeId.includes("straightline")) {
        setDrawnStraightLines((prev) =>
          prev.filter((line) => line.id !== selectedShapeId),
        );
      }

      setSelectedShapeId(null);
      console.log(`Deleted shape: ${selectedShapeId}`);
    }
  };

  // Function to generate GeoJSON FeatureCollection
  const generateGeoJSONWithBarriers = (city, coordinate) => {
    const polygonFeatures = [];
    const pointFeatures = [];
    const polylinebarriers = [];

    // Circles
    drawnCircles.forEach((circle) => {
      polygonFeatures.push({
        type: "Feature",
        properties: {},
        geometry: {
          type: "Polygon",
          coordinates: [circle.coordinates],
        },
      });
    });

    // Squares
    drawnSquares.forEach((square) => {
      polygonFeatures.push({
        type: "Feature",
        properties: {},
        geometry: {
          type: "Polygon",
          coordinates: [square.coordinates],
        },
      });
    });

    // Polygons
    drawnPolygons.forEach((polygon) => {
      polygonFeatures.push({
        type: "Feature",
        properties: {},
        geometry: {
          type: "Polygon",
          coordinates: polygon.coordinates,
        },
      });
    });

    // Straight Lines
    drawnStraightLines.forEach((line) => {
      polylinebarriers.push({
        type: "Feature",
        properties: {},
        geometry: {
          type: "LineString",
          coordinates: line.coordinates, // [lng, lat]
        },
      });
    });

    // Points
    drawnPoints.forEach((pt) => {
      pointFeatures.push({
        type: "Feature",
        properties: {},
        geometry: {
          type: "Point",
          coordinates: pt.coordinates, // [lng, lat]
        },
      });
    });

    const result = {
      city,
      stops: coordinate,
    };

    if (polygonFeatures.length > 0) {
      result.polygonbarriers = { features: polygonFeatures };
    }
    if (polylinebarriers.length > 0) {
      result.polylinebarriers = { features: polylinebarriers };
    }
    if (pointFeatures.length > 0) {
      result.barriers = { features: pointFeatures };
    }

    return result;
  };

  // Custom drawing functionality
  useEffect(() => {
    console.log("Interactive drawing system initialized");

    if (mapRef.current) {
      const map = mapRef.current.getMap();

      const handleMouseDown = (e) => {
        if (!isInteractiveDrawing || !drawingType) return;

        console.log(`Starting ${drawingType} drawing at:`, [
          e.lngLat.lat,
          e.lngLat.lng,
        ]);
        setDragStart([e.lngLat.lat, e.lngLat.lng]);
        setIsMouseDown(true);

        const tempId = `temp-${drawingType}-${Date.now()}`;
        setTempShapeId(tempId);

        map.dragPan.disable();

        // Immediately create initial shape
        const currentPos = [e.lngLat.lat, e.lngLat.lng];
        let coordinates;
        let color;
        let fillColor;

        if (drawingType === "circle") {
          coordinates = createCircleCoordinates(currentPos, 0.1);
          color = "#007cbf";
          fillColor = "#007cbf";
        } else if (drawingType === "square") {
          const offset = 0.001;
          coordinates = createSquareCoordinates(currentPos, [
            currentPos[0] + offset,
            currentPos[1] + offset,
          ]);
          color = "#28a745";
          fillColor = "#28a745";
        }

        if (coordinates) {
          addOrUpdateTempShape(
            tempId,
            coordinates,
            drawingType,
            color,
            fillColor,
          );
        }
      };

      const handleMouseMove = (e) => {
        if (
          !isInteractiveDrawing ||
          !drawingType ||
          !dragStart ||
          !tempShapeId ||
          !isMouseDown
        )
          return;

        const currentPos = [e.lngLat.lat, e.lngLat.lng];
        setDragCurrent(currentPos);

        let coordinates;
        let color;
        let fillColor;

        if (drawingType === "circle") {
          const radius = calculateDistance(dragStart, currentPos);
          const minRadius = 0.1;
          const actualRadius = Math.max(radius, minRadius);
          coordinates = createCircleCoordinates(dragStart, actualRadius);
          color = "#007cbf";
          fillColor = "#007cbf";
        } else if (drawingType === "square") {
          coordinates = createSquareCoordinates(dragStart, currentPos);
          color = "#28a745";
          fillColor = "#28a745";
        }

        if (coordinates) {
          addOrUpdateTempShape(
            tempShapeId,
            coordinates,
            drawingType,
            color,
            fillColor,
          );
        }
      };

      const handleMouseUp = (e) => {
        if (
          !isInteractiveDrawing ||
          !drawingType ||
          !dragStart ||
          !tempShapeId ||
          !isMouseDown
        )
          return;

        const endPos = [e.lngLat.lat, e.lngLat.lng];
        console.log(`Finishing ${drawingType} drawing at:`, endPos);

        let coordinates;
        let color;
        let fillColor;
        let shapeData;

        if (drawingType === "circle") {
          const radius = calculateDistance(dragStart, endPos);
          const minRadius = 0.1;
          const actualRadius = Math.max(radius, minRadius);
          coordinates = createCircleCoordinates(dragStart, actualRadius);
          color = "#007cbf";
          fillColor = "#007cbf";

          const circleId = `circle-${Date.now()}`;
          shapeData = {
            id: circleId,
            type: "circle",
            coordinates: coordinates,
            center: dragStart,
            radius: actualRadius,
          };

          removeTempShape(tempShapeId);
          addFinalShape(circleId, coordinates, "circle", color, fillColor);
          setDrawnCircles((prev) => [...prev, shapeData]);
        } else if (drawingType === "square") {
          coordinates = createSquareCoordinates(dragStart, endPos);
          color = "#28a745";
          fillColor = "#28a745";

          const squareId = `square-${Date.now()}`;
          shapeData = {
            id: squareId,
            type: "square",
            coordinates: coordinates,
            corner1: dragStart,
            corner2: endPos,
          };

          removeTempShape(tempShapeId);
          addFinalShape(squareId, coordinates, "square", color, fillColor);
          setDrawnSquares((prev) => [...prev, shapeData]);
        }

        // Reset drawing state
        setDragStart(null);
        setDragCurrent(null);
        setTempShapeId(null);
        setIsMouseDown(false);
        setIsInteractiveDrawing(false);
        setDrawingType(null);

        map.dragPan.enable();
        console.log(`${drawingType} drawing completed:`, shapeData);
      };

      // Function to handle map clicks
      const handleMapClick = (e) => {
        const clickPoint = [e.lngLat.lng, e.lngLat.lat]; // [lng, lat]

        // Check if click is inside any existing shape
        const isInsideShape = isPointInsideAnyShape(clickPoint);

        // Priority 0: Point placement
        if (isPlacingPoint && drawingType === "point") {
          const pointId = `point-${Date.now()}`;
          addFinalPoint(pointId, clickPoint);
          setDrawnPoints((prev) => [
            ...prev,
            { id: pointId, type: "point", coordinates: clickPoint },
          ]);
          // end point mode after one placement (same behavior as circle/square)
          setIsPlacingPoint(false);
          setDrawingType(null);
          return;
        }

        // Priority 1: Straight line drawing
        if (isDrawingStraightLine) {
          handleStraightLineClick(e);
          return;
        }

        // Priority 2: Polygon drawing
        if (isDrawingPolygon) {
          handlePolygonClick(e);
          return;
        }

        // Priority 3: Road display
        if (displayRoadMode && !isInteractiveDrawing) {
          if (isInsideShape) {
            alert(
              "You can't click here. This area is covered by an existing shape.",
            );
            return;
          }
          console.log("Handling road display click");
          setIsClick(true);
          if (clickMode === "start") {
            const newStartPoint = [e.lngLat.lat, e.lngLat.lng];
            setStartPoint(newStartPoint);
            setClickMode("end");
            if (endPoint) {
              setEndPoint(null);
            }
          } else if (clickMode === "end") {
            const newEndPoint = [e.lngLat.lat, e.lngLat.lng];
            setEndPoint(newEndPoint);
            setClickMode("start");
            setFilter([{ label: "Transit", value: "transit" }]);
          }
          return;
        }

        // Priority 4: Shape selection
        if (selectionMode) {
          handleShapeClick(e);
          return;
        }
      };

      // Helper function to check if a point is inside any shape
      const isPointInsideAnyShape = (point) => {
        const [lng, lat] = point;

        // Check circles
        for (const circle of drawnCircles) {
          if (isPointInCircle([lat, lng], circle.center, circle.radius)) {
            return true;
          }
        }

        // Check squares
        for (const square of drawnSquares) {
          if (isPointInPolygon([lng, lat], square.coordinates)) {
            return true;
          }
        }

        // Check polygons
        for (const polygon of drawnPolygons) {
          if (isPointInPolygon([lng, lat], polygon.coordinates[0])) {
            return true;
          }
        }

        return false;
      };

      // check circle
      const isPointInCircle = (point, center, radiusKm) => {
        const distance = calculateDistance(point, center);
        return distance <= radiusKm;
      };

      // check polygon (using ray casting algorithm) DAMN IM AWESOME
      const isPointInPolygon = (point, polygon) => {
        const [x, y] = point;
        let inside = false;

        for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
          const [xi, yi] = polygon[i];
          const [xj, yj] = polygon[j];

          const intersect =
            yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;

          if (intersect) inside = !inside;
        }

        return inside;
      };
      map.on("mousedown", handleMouseDown);
      map.on("mousemove", handleMouseMove);
      map.on("mouseup", handleMouseUp);
      map.on("click", handleMapClick);

      return () => {
        map.off("mousedown", handleMouseDown);
        map.off("mousemove", handleMouseMove);
        map.off("mouseup", handleMouseUp);
        map.off("click", handleMapClick);
      };
    }
  }, [
    isInteractiveDrawing,
    drawingType,
    dragStart,
    tempShapeId,
    isMouseDown,
    selectionMode,
    selectedShapeId,
    displayRoadMode,
    clickMode,
    endPoint,
    isDrawingPolygon,
    polygonPoints,
    tempPolygonId,
    isDrawingStraightLine,
    currentStraightLinePoints,
    straightLineTempId,
    isPlacingPoint,
  ]);

  const token =
    "pk.eyJ1Ijoia3Jpc3RpYW4yNyIsImEiOiJjbGZtN3d3aG0wOWF0NDNsbHdjZXRrd24zIn0.OekZakK-ssflmiDa2kdalw";

  const [isOpenLocation, setIsOpenLocation] = useState(false);
  const [isOpenMode, setIsOpenMode] = useState(false);

  function handleLocationOpen() {
    setIsOpenLocation(!isOpenLocation);
    setIsOpenMode(false);
  }

  const [viewport, setViewport] = useState({
    width: "100%",
    height: "100vh",
    latitude: -6.17468,
    longitude: 106.82744,
    zoom: 14,
  });

  const { sharedValue, cityDetail } = useSharedState();
  useEffect(() => {
    if (
      cityDetail &&
      Array.isArray(cityDetail.coordinates) &&
      cityDetail.coordinates.length >= 2
    ) {
      setViewport((prevViewport) => ({
        ...prevViewport,
        latitude: cityDetail.coordinates[0],
        longitude: cityDetail.coordinates[1],
      }));
      setMiniReload((prevReload) => !prevReload);
    }
  }, [sharedValue, cityDetail]);

  const commonMapView = (
    <Map
      ref={mapRef}
      initialViewState={{
        longitude: viewport.longitude || startPoint?.longitude,
        latitude: viewport.latitude || endPoint?.latitude,
        zoom: viewport.zoom,
        maxZoom: 15,
      }}
      style={{ height: "94vh", width: "100vw" }}
      mapStyle="mapbox://styles/mapbox/streets-v12"
      mapboxAccessToken={token}
    >
      <VaranasiOverlayMap bottom={"10px"} left={"300px"} />
      <OutlineBoundaryGlobal />
      <NavigationControl
        position="bottom-left"
        style={{
          position: "fixed",
          bottom: 30,
          left: "1vw",
          borderRadius: " 0px 0px 5px 5px",
        }}
      />
      <FullscreenControl
        position="bottom-left"
        style={{
          position: "fixed",
          bottom: 118,
          left: "1vw",
          borderBottom: 0,
          borderRadius: "5px 5px 0 0",
        }}
      />

      {/* Road display markers */}
      {startPoint && (
        <Marker
          latitude={startPoint[0]}
          longitude={startPoint[1]}
          offsetTop={-20}
          offsetLeft={-10}
        >
          <div style={{ color: "blue", fontSize: "24px" }}>
            <Image
              src="/icons/start-point.svg"
              alt="Icon"
              width={20}
              height={20}
            />
          </div>
        </Marker>
      )}
      {endPoint && (
        <Marker
          latitude={endPoint[0]}
          longitude={endPoint[1]}
          offsetTop={-20}
          offsetLeft={-10}
        >
          <div style={{ color: "blue", fontSize: "24px" }}>
            <Image src="/icons/anchor.svg" alt="Icon" width={20} height={20} />
          </div>
        </Marker>
      )}

      {/* Road lines */}
      {startPoint && endPoint && loading === false ? (
        <>
          <Source id="iso2" type="geojson" data={direction2}>
            <Layer
              id="isoLayer2"
              type="line"
              paint={{
                "line-color": "red", // differentiate visually
                "line-width": 4,
                "line-offset": 1, // shift line to the right
              }}
            />
          </Source>

          <Source id="iso1" type="geojson" data={direction}>
            <Layer
              id="isoLayer1"
              type="line"
              paint={{
                "line-color": "#3eb03e",
                "line-width": 4,
                "line-offset": -1, // shift line to the left
              }}
            />
          </Source>
        </>
      ) : null}
    </Map>
  );

  return (
    <div>
      <div>
        {miniReload ? (
          <React.Fragment key="map-reload">{commonMapView}</React.Fragment>
        ) : (
          commonMapView
        )}
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 10,
          left: 10,
          zIndex: 1000,
          background: "white",
          padding: "10px",
          borderRadius: "5px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          maxWidth: "280px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {/* Draw Shape Buttons */}
          <div style={{ borderBottom: "1px solid #eee", paddingBottom: "8px" }}>
            <div
              style={{
                fontSize: "14px",
                fontWeight: "bold",
                marginBottom: "6px",
              }}
            >
              Draw Shape
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
              {/* Circle Button */}
              <button
                disabled={DISABLED_ALL || isInteractiveDrawing}
                onClick={() => {
                  console.log("Starting interactive circle drawing");
                  setIsInteractiveDrawing(true);
                  setDrawingType("circle");
                  setDisplayRoadMode(false);
                  setSelectionMode(false);
                  setIsDrawingPolygon(false);
                  if (tempPolygonId) cancelPolygon();
                }}
                style={{
                  padding: "8px 6px",
                  backgroundColor: DISABLED_ALL
                    ? "#ccc"
                    : isInteractiveDrawing && drawingType === "circle"
                      ? "#005a8b"
                      : "#007cbf",
                  color: DISABLED_ALL ? "#999" : "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: DISABLED_ALL ? "not-allowed" : "pointer",
                  fontSize: "11px",
                  flex: "1",
                  minWidth: "60px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "2px",
                  opacity: DISABLED_ALL ? 0.5 : 1,
                  pointerEvents: DISABLED_ALL ? "none" : "auto",
                }}
              >
                <span style={{ fontSize: "14px" }}>⭕</span>
                <span>
                  {isInteractiveDrawing && drawingType === "circle"
                    ? "Drawing..."
                    : "Circle"}
                </span>
              </button>

              {/* Polygon Button */}
              <button
                disabled={DISABLED_ALL || isDrawingPolygon}
                onClick={() => {
                  console.log("Starting freeshape polygon drawing");
                  setIsDrawingPolygon(true);
                  setPolygonPoints([]);
                  setTempPolygonId(`temp-polygon-${Date.now()}`);
                  setIsInteractiveDrawing(false);
                  setDrawingType(null);
                  setDisplayRoadMode(false);
                  setSelectionMode(false);
                }}
                style={{
                  padding: "8px 6px",
                  backgroundColor: DISABLED_ALL
                    ? "#ccc"
                    : isDrawingPolygon
                      ? "#ccc"
                      : "#ff6b35",
                  color: DISABLED_ALL ? "#999" : "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: DISABLED_ALL
                    ? "not-allowed"
                    : isDrawingPolygon
                      ? "not-allowed"
                      : "pointer",
                  fontSize: "11px",
                  flex: "1",
                  minWidth: "60px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "2px",
                  opacity: DISABLED_ALL ? 0.5 : isDrawingPolygon ? 0.5 : 1,
                  pointerEvents: DISABLED_ALL ? "none" : "auto",
                }}
              >
                <span style={{ fontSize: "14px" }}>🔺</span>
                <span>{isDrawingPolygon ? "Drawing..." : "Polygon"}</span>
              </button>

              {/* Point Button */}
              <button
                disabled={DISABLED_ALL}
                onClick={() => {
                  console.log("Starting point placement");
                  setIsPlacingPoint(true);
                  setDrawingType("point");
                  setDisplayRoadMode(false);
                  setSelectionMode(false);
                  setIsInteractiveDrawing(false);
                  setIsMouseDown(false);
                  setIsDrawingPolygon(false);
                  if (tempPolygonId) cancelPolygon();
                }}
                style={{
                  padding: "8px 6px",
                  backgroundColor: DISABLED_ALL
                    ? "#ccc"
                    : isPlacingPoint
                      ? "#e11d48"
                      : "#ef4444",
                  color: DISABLED_ALL ? "#999" : "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: DISABLED_ALL ? "not-allowed" : "pointer",
                  fontSize: "11px",
                  flex: "1",
                  minWidth: "60px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "2px",
                  opacity: DISABLED_ALL ? 0.5 : 1,
                  pointerEvents: DISABLED_ALL ? "none" : "auto",
                }}
              >
                <span style={{ fontSize: "14px" }}>📍</span>
                <span>{isPlacingPoint ? "Placing..." : "Point"}</span>
              </button>

              {/* Line Button */}
              <button
                disabled={DISABLED_ALL || isDrawingStraightLine}
                onClick={() => {
                  console.log("Starting straight line drawing");
                  setIsDrawingStraightLine(true);
                  setCurrentStraightLinePoints([]);
                  setStraightLineTempId(`temp-straightline-${Date.now()}`);
                  setIsInteractiveDrawing(false);
                  setDrawingType(null);
                  setDisplayRoadMode(false);
                  setSelectionMode(false);
                  setIsDrawingPolygon(false);
                  if (tempPolygonId) cancelPolygon();
                }}
                style={{
                  padding: "8px 6px",
                  backgroundColor: DISABLED_ALL
                    ? "#ccc"
                    : isDrawingStraightLine
                      ? "#ccc"
                      : "#ffa500",
                  color: DISABLED_ALL ? "#999" : "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: DISABLED_ALL ? "not-allowed" : "pointer",
                  fontSize: "11px",
                  flex: "1",
                  minWidth: "60px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "2px",
                  opacity: DISABLED_ALL ? 0.5 : 1,
                  pointerEvents: DISABLED_ALL ? "none" : "auto",
                }}
              >
                <span style={{ fontSize: "14px" }}>📏</span>
                <span>{isDrawingStraightLine ? "Drawing..." : "Line"}</span>
              </button>
            </div>

            {isDrawingStraightLine && (
              <div style={{ marginTop: "6px", display: "flex", gap: "4px" }}>
                <button
                  onClick={finishStraightLine}
                  disabled={currentStraightLinePoints.length < 2}
                  style={{
                    padding: "4px 8px",
                    backgroundColor:
                      currentStraightLinePoints.length >= 2
                        ? "#28a745"
                        : "#ccc",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor:
                      currentStraightLinePoints.length >= 2
                        ? "pointer"
                        : "not-allowed",
                    fontSize: "11px",
                    flex: "1",
                  }}
                >
                  ✓ Finish ({currentStraightLinePoints.length} pts)
                </button>
                <button
                  onClick={cancelStraightLine}
                  style={{
                    padding: "4px 8px",
                    backgroundColor: "#dc3545",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "11px",
                    flex: "1",
                  }}
                >
                  ✗ Cancel
                </button>
              </div>
            )}
            {isDrawingPolygon && (
              <div style={{ marginTop: "6px", display: "flex", gap: "4px" }}>
                <button
                  onClick={finishPolygon}
                  disabled={polygonPoints.length < 3}
                  style={{
                    padding: "4px 8px",
                    backgroundColor:
                      polygonPoints.length >= 3 ? "#28a745" : "#ccc",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor:
                      polygonPoints.length >= 3 ? "pointer" : "not-allowed",
                    fontSize: "11px",
                    flex: "1",
                  }}
                >
                  ✓ Finish ({polygonPoints.length} pts)
                </button>
                <button
                  onClick={cancelPolygon}
                  style={{
                    padding: "4px 8px",
                    backgroundColor: "#dc3545",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "11px",
                    flex: "1",
                  }}
                >
                  ✗ Cancel
                </button>
              </div>
            )}
          </div>

          {/* Road Display Button */}
          <div style={{ borderBottom: "1px solid #eee", paddingBottom: "8px" }}>
            <div
              style={{
                fontSize: "14px",
                fontWeight: "bold",
                marginBottom: "6px",
              }}
            >
              Route
            </div>
            <button
              onClick={() => {
                console.log("Toggling road display mode");
                setDisplayRoadMode(!displayRoadMode);
                setIsInteractiveDrawing(false);
                setDrawingType(null);
                setSelectionMode(false);
                setIsDrawingPolygon(false);
                if (tempPolygonId) cancelPolygon();
                if (!displayRoadMode) {
                  setStartPoint(null);
                  setEndPoint(null);
                  setClickMode("start");
                }
              }}
              style={{
                padding: "6px 10px",
                backgroundColor: displayRoadMode ? "#dc3545" : "#6f42c1",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontSize: "12px",
                width: "100%",
              }}
            >
              🛣️{" "}
              {displayRoadMode
                ? "Stop Generate diversion"
                : "Generate diversion"}
            </button>
            {displayRoadMode && (
              <div
                style={{ fontSize: "11px", color: "#666", marginTop: "4px" }}
              >
                Click two points on map to show route
                <br />
                Mode:{" "}
                {clickMode === "start"
                  ? "Select start point"
                  : "Select end point"}
              </div>
            )}
          </div>

          {/* Edit Shape Buttons */}
          <div style={{ borderBottom: "1px solid #eee", paddingBottom: "8px" }}>
            <div
              style={{
                fontSize: "14px",
                fontWeight: "bold",
                marginBottom: "6px",
              }}
            >
              Edit Shape
            </div>
            <div style={{ display: "flex", gap: "4px" }}>
              <button
                onClick={() => {
                  console.log("Toggling selection mode");
                  setSelectionMode(!selectionMode);
                  setDisplayRoadMode(false);
                  setIsInteractiveDrawing(false);
                  setDrawingType(null);
                  setIsDrawingPolygon(false);
                  if (tempPolygonId) cancelPolygon();
                  if (!selectionMode) {
                    if (selectedShapeId) {
                      updateShapeSelection(selectedShapeId, false);
                      setSelectedShapeId(null);
                    }
                  }
                }}
                style={{
                  padding: "6px 8px",
                  backgroundColor: selectionMode ? "#dc3545" : "#17a2b8",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "11px",
                  flex: "1",
                }}
              >
                👆 {selectionMode ? "Stop Select" : "Select Shape"}
              </button>
              <button
                onClick={deleteSelectedShape}
                disabled={!selectedShapeId}
                style={{
                  padding: "6px 8px",
                  backgroundColor: selectedShapeId ? "#dc3545" : "#ccc",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: selectedShapeId ? "pointer" : "not-allowed",
                  fontSize: "11px",
                  flex: "1",
                }}
              >
                🗑️ Delete
              </button>
            </div>
            {selectedShapeId && (
              <div
                style={{ fontSize: "11px", color: "#666", marginTop: "4px" }}
              >
                Selected: {selectedShapeId.replace(/-(\d+)/, "")}
              </div>
            )}
            {selectionMode && !selectedShapeId && (
              <div
                style={{ fontSize: "11px", color: "#666", marginTop: "4px" }}
              >
                Click on a shape to select it
              </div>
            )}
          </div>

          {/* Utility Buttons */}
          <div>
            <div style={{ display: "flex", gap: "4px" }}>
              <button
                onClick={() => {
                  console.log("Clearing all custom shapes");
                  const map = mapRef.current?.getMap();
                  if (map) {
                    [
                      ...drawnCircles,
                      ...drawnSquares,
                      ...drawnPolygons,
                      ...drawnPoints,
                      ...drawnStraightLines,
                    ].forEach((shape) => {
                      if (map.getLayer(`${shape.id}-fill`)) {
                        map.removeLayer(`${shape.id}-fill`);
                      }
                      if (map.getLayer(shape.id)) {
                        map.removeLayer(shape.id);
                      }
                      if (map.getSource(shape.id)) {
                        map.removeSource(shape.id);
                      }
                    });

                    if (tempShapeId) removeTempShape(tempShapeId);
                    if (tempPolygonId) cancelPolygon();
                    if (straightLineTempId) cancelStraightLine();
                  }
                  setDrawnPoints([]);
                  setDrawnCircles([]);
                  setDrawnSquares([]);
                  setDrawnPolygons([]);
                  setDrawnStraightLines([]);
                  setSelectedShapeId(null);
                  setIsInteractiveDrawing(false);
                  setDrawingType(null);
                  setTempShapeId(null);
                  setIsMouseDown(false);
                }}
                style={{
                  padding: "6px 8px",
                  backgroundColor: "#dc3545",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "11px",
                  flex: "1",
                }}
              >
                🗑️ Clear All
              </button>
              {/* <button
                onClick={() => {
                  const geoJsonCollection = generateGeoJSONWithBarriers();
                  console.log("=== GEOJSON FEATURECOLLECTION ===");
                  console.log(JSON.stringify(geoJsonCollection, null, 2));
                  console.log(geoJsonCollection);
                  console.log("=====================================");
                  console.log("Individual shape data:");
                  console.log("Circles:", drawnCircles);
                  console.log("Squares:", drawnSquares);
                  console.log("Polygons:", drawnPolygons);
                  console.log("Selected shape:", selectedShapeId);
                  console.log(
                    "Total shapes:",
                    drawnCircles.length +
                      drawnSquares.length +
                      drawnPolygons.length
                  );
                }}
                style={{
                  padding: "6px 8px",
                  backgroundColor: "#17a2b8",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "11px",
                  flex: "1",
                }}
              >
                📊 Debug
              </button> */}
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: "10px",
            padding: "8px",
            backgroundColor: "#f8f9fa",
            borderRadius: "4px",
            fontSize: "11px",
            color: "#6c757d",
          }}
        >
          <strong>Status:</strong>
          <br />• Shapes:{" "}
          {drawnCircles.length +
            drawnSquares.length +
            drawnPolygons.length +
            drawnPoints.length +
            drawnStraightLines.length}
          <br />• Active Mode:{" "}
          {isInteractiveDrawing
            ? `Drawing ${drawingType}`
            : isDrawingPolygon
              ? `Drawing Polygon (${polygonPoints.length} pts)`
              : displayRoadMode
                ? "Road Display"
                : selectionMode
                  ? "Shape Selection"
                  : "None"}
          <br />
          {(startPoint || endPoint) && (
            <>
              • Route: {startPoint ? "✓" : "○"} → {endPoint ? "✓" : "○"}
            </>
          )}
          {isDrawingPolygon && (
            <>
              <br />• Click points on map, then &quot;Finish&quot; (min 3 pts)
            </>
          )}
          <div
            style={{
              marginTop: "8px",
              borderTop: "1px solid #dee2e6",
              paddingTop: "6px",
            }}
          >
            <strong>Legend:</strong>
            <br />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                marginTop: "4px",
              }}
            >
              <div
                style={{
                  width: "20px",
                  height: "6px",
                  backgroundColor: "#3eb03e",
                  marginRight: "6px",
                  borderRadius: "2px",
                }}
              ></div>
              <span>Default Road</span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                marginTop: "4px",
              }}
            >
              <div
                style={{
                  width: "20px",
                  height: "6px",
                  backgroundColor: "red",
                  marginRight: "6px",
                  borderRadius: "2px",
                }}
              ></div>
              <span>Diversion Path</span>
            </div>
          </div>
        </div>
      </div>

      <Summary direction={direction} direction2={direction2} />
    </div>
  );
};

export default RouteDiversionAnalyzer;
