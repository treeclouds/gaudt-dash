import {
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  MenuItem,
  TextField,
} from "@mui/material";
import * as turf from "@turf/turf";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef, useState } from "react";
import {
  getActivityDensityFunction,
  getPoiActivityDensityFunction,
} from "../../api/saga";
import { useSharedState } from "../../context/SharedStateContext";
import { city, cityCoordinates } from "../../utils/config";
import Search from "./dropDownSearch";
import { WarningMessage, Wrapper } from "./element";
import MiniMenu from "./MiniMenu";
import Summary from "./Summary";

const Map = () => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const markersRef = useRef([]);
  const circlesRef = useRef([]);
  const heatmapsRef = useRef([]);
  const poiRef = useRef([]);

  const [clickCount, setClickCount] = useState(0);
  const [isClickDisabled, setIsClickDisabled] = useState(false);
  const popups = useRef([]);

  // search section
  const [isOpen, setIsopen] = useState(false);
  const [searching, setSearching] = useState("");
  const [userClickMap, setUserClickMap] = useState(false);
  const [searchPoint, setSearchPoint] = useState([]);
  const [displaySummary, setDisplaySummary] = useState(false);
  const [inputValue, setInputValue] = useState(""); // State to store text input
  const { sharedValue, userID } = useSharedState();
  const [heatmapData, setHeatmapData] = useState([]);
  const [poiData, setPOI] = useState([]);
  const [clickedCoordinates, setClickedCoordinates] = useState([]);
  const latestClick = useRef({ lng: null, lat: null });

  const [isFetchingData, setIsFetchingData] = useState(false);
  const [selections, setSelections] = useState({
    mode: "default",
    time_period: "default",
    date_pick: "1",
  });

  const userIDRef = useRef(userID); // Create a ref to store the latest userID

  useEffect(() => {
    userIDRef.current = userID; // Keep the ref updated with the latest userID
  }, [userID]);

  const handleChange = (event, key) => {
    const value =
      key === "date_pick"
        ? parseInt(event.target.value, 10)
        : event.target.value;
    setSelections((prevState) => ({
      ...prevState,
      [key]: value,
    }));
  };

  const drawCircle = (center, radius, id) => {
    const circle = turf.circle(center, radius / 1000, {
      steps: 64,
      units: "kilometers",
    });

    const sourceId = `circle-${id}`;
    const fillLayerId = `circle-fill-${id}`;
    const lineLayerId = `circle-line-${id}`;

    map.current.addSource(sourceId, {
      type: "geojson",
      data: circle,
    });

    map.current.addLayer({
      id: fillLayerId,
      type: "fill",
      source: sourceId,
      paint: {
        "fill-opacity": 0,
      },
    });

    map.current.addLayer({
      id: lineLayerId,
      type: "line",
      source: sourceId,
      paint: {
        "line-color": "rgba(255, 0, 0, 1)",
        "line-width": 2,
        "line-dasharray": [2, 2],
      },
    });

    return id;
  };

  const updateMarkerAndCircle = async (lng, lat) => {
    if (isFetchingData) return;

    if (latestClick.current.lng === lng && latestClick.current.lat === lat) {
      return;
    }

    latestClick.current = { lng, lat };
    setIsFetchingData(true);

    // Add a new marker
    const newMarker = new maplibregl.Marker()
      .setLngLat([lng, lat])
      .addTo(map.current);

    // Store the new marker
    markersRef.current.push(newMarker);

    // Ensure only 2 markers at any time
    if (markersRef.current.length > 2) {
      // Remove the oldest two markers
      const [oldMarker1, oldMarker2] = markersRef.current.splice(0, 2);
      oldMarker1.remove();
      oldMarker2.remove();

      // Remove the oldest two circles
      const [oldCircle1, oldCircle2] = circlesRef.current.splice(0, 2);
      removeCircle(oldCircle1);
      removeCircle(oldCircle2);

      // Remove the oldest two heatmaps, with protection
      const [oldHeatmap1, oldHeatmap2] = heatmapsRef.current.splice(0, 2);
      if (oldHeatmap1 && oldHeatmap1.sourceId && oldHeatmap1.layerId) {
        removeHeatmap(oldHeatmap1.sourceId, oldHeatmap1.layerId);
      }
      if (oldHeatmap2 && oldHeatmap2.sourceId && oldHeatmap2.layerId) {
        removeHeatmap(oldHeatmap2.sourceId, oldHeatmap2.layerId);
      }

      // Remove the oldest two POIs, with protection
      const oldPoiArray = poiRef.current.splice(0, 4); // Always take first two POIs
      console.log("Removing POIs:", oldPoiArray);
      oldPoiArray.forEach((oldPoi) => {
        if (oldPoi && oldPoi.sourceId && oldPoi.layerId) {
          removePOI(oldPoi.sourceId, oldPoi.layerId);
        }
      });
    }

    const id = `${new Date().getTime()}-${Math.random()
      .toString(36)
      .substring(2, 15)}`;
    drawCircle([lng, lat], 800, id);
    circlesRef.current.push(id);

    setClickedCoordinates((prevCoords) => {
      const newCoord = { lng, lat };
      const isDuplicate = prevCoords.some(
        (coord) => coord.lng === newCoord.lng && coord.lat === newCoord.lat
      );
      return isDuplicate ? prevCoords : [...prevCoords, newCoord];
    });

    const payload = {
      coordinates: `${lng},${lat}`,
      radius: 800,
      userid: userID,
      limit: 5,
      ...Object.fromEntries(
        Object.entries(selections).map(([key, value]) => {
          if (value === "default") {
            return [key, key === "date_pick" ? 0 : ""];
          }
          return [key, key === "date_pick" ? parseInt(value, 10) : value];
        })
      ),
    };

    try {
      // const [result, poiResult] = await Promise.all([
      //   getActivityDensityFunction(payload),
      //   getPoiActivityDensityFunction(payload),
      // ]);

      const poiResult = await getPoiActivityDensityFunction(payload);

      // const dummyTest = [
      //   {
      //     type: "Feature",
      //     properties: {
      //       category: "bakery",
      //       radius: 5, // Smaller radius
      //     },
      //     geometry: {
      //       type: "Point",
      //       coordinates: [106.8283, -6.1745], // Jakarta coordinates
      //     },
      //   },
      //   {
      //     type: "Feature",
      //     properties: {
      //       category: "restaurant",
      //       radius: 10, // Medium radius
      //     },
      //     geometry: {
      //       type: "Point",
      //       coordinates: [106.8284, -6.1755],
      //     },
      //   },
      //   {
      //     type: "Feature",
      //     properties: {
      //       category: "cafe",
      //       radius: 15, // Larger radius
      //     },
      //     geometry: {
      //       type: "Point",
      //       coordinates: [106.8290, -6.1760],
      //     },
      //   },
      //   {
      //     type: "Feature",
      //     properties: {
      //       category: "other", // Fallback category
      //       radius: 20, // Largest radius
      //     },
      //     geometry: {
      //       type: "Point",
      //       coordinates: [106.8300, -6.1770],
      //     },
      //   },
      // ];

      if (poiResult) {
        let centroid_poi = poiResult.data.centroid_poi || null;
        let poi_point = poiResult.data.poi_point || null;

        addPOI(centroid_poi.features, `${id}_centroid-poi-id`, "fill");
        addPOI(poi_point.features, `${id}_poi-point-id`, "circle");
      }

      // if (result) {
      //   addHeatmap(result?.data?.features, `${id}_heatmap`);
      // }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsFetchingData(false);
    }
  };

  const addHeatmap = (features, id) => {
    const heatmapSource = {
      type: "geojson",
      data: {
        type: "FeatureCollection",
        features,
      },
    };

    const heatmapSourceId = `heatmap-${id}`;
    const heatmapLayerId = `heatmap-${id}`;

    map.current.addSource(heatmapSourceId, heatmapSource);

    map.current.addLayer({
      id: heatmapLayerId,
      type: "heatmap",
      source: heatmapSourceId,
      maxzoom: 15,
      paint: {
        "heatmap-weight": [
          "interpolate",
          ["linear"],
          ["get", "trip_scaled_ratio"],
          0,
          0.1,
          50,
          0.5,
          100,
          1.0,
          150,
          2.0,
        ],
        "heatmap-intensity": ["interpolate", ["linear"], ["zoom"], 0, 1, 15, 3],
        "heatmap-radius": 20,
        "heatmap-opacity": 0.8,
      },
    });

    // Add the current heatmap to the reference array
    heatmapsRef.current.push({
      sourceId: heatmapSourceId,
      layerId: heatmapLayerId,
    });

    // Ensure only 2 heatmaps are displayed
    if (heatmapsRef.current.length > 2) {
      // Remove the oldest heatmap
      const oldHeatmap = heatmapsRef.current.shift();
      removeHeatmap(oldHeatmap.sourceId, oldHeatmap.layerId);
    }

    setHeatmapData((prevData) => [...prevData, features]);
  };

  const categoryColors = {
    bakery: "#f37ac5", // Pink color for bakery
    restaurant: "#52ff00", // Green color for restaurant
    cafe: "#ffb7a1",
    default: "#0000FF", // Default color for other categories
  };

  const addPOI = (poiFeatures, id, displayMode) => {
    const poiSource = {
      type: "geojson",
      data: {
        type: "FeatureCollection",
        features: poiFeatures, // Add all features at once
      },
    };

    // Add the source to the map
    if (!map.current.getSource(id)) {
      map.current.addSource(id, poiSource);
    } else {
      map.current.getSource(id).setData(poiSource.data); // Update the data if source already exists
    }

    // Define paint properties based on display mode
    let paintProperties;
    if (displayMode === "circle") {
      // Use category-based colors for circles
      paintProperties = {
        // "circle-stroke-width": 2,
        // "circle-stroke-color": "#000000",
        // "circle-stroke-opacity": 0.8,
        "circle-radius": [
          "coalesce",
          ["get", "radius"], // First, try to get the 'radius'
          ["get", "size"], // If 'radius' is not available, try 'size'
          6, // Default value (6) if neither is present
        ],
        "circle-color": [
          "match",
          ["get", "category"],
          "bakery",
          categoryColors["bakery"],
          "restaurant",
          categoryColors["restaurant"],
          "cafe",
          categoryColors["cafe"],
          categoryColors["default"], // Fallback color
        ],
        "circle-opacity": 0.5,
      };
    } else if (displayMode === "fill") {
      // Use a default fill color and style for fill mode
      paintProperties = {
        "fill-color": "#0080ff", // Fixed color for fill layers
        "fill-opacity": 0.2,
        "fill-outline-color": "#000000",
      };
    }

    // Add or update the layer
    if (!map.current.getLayer(id)) {
      map.current.addLayer({
        id,
        type: displayMode,
        source: id,
        paint: paintProperties,
      });
    } else {
      map.current.setPaintProperty(
        id,
        displayMode === "circle" ? "circle-color" : "fill-color",
        paintProperties
      );
    }
    // Store the sourceId and layerId for removal later
    poiRef.current.push({
      sourceId: id, // Using the `id` as the sourceId
      layerId: id, // You can also use the `id` for the layerId
    });
    // Store POIs in state if needed
    setPOI((prevData) => [...prevData, ...poiFeatures]);
  };

  const removePOI = (sourceId, layerId) => {
    if (map.current.getLayer(layerId)) {
      console.log(`Removing layer: ${layerId}`);
      map.current.removeLayer(layerId); // Remove the layer
    } else {
      console.log(`Layer ${layerId} not found`);
    }

    if (map.current.getSource(sourceId)) {
      console.log(`Removing source: ${sourceId}`);
      map.current.removeSource(sourceId); // Remove the source
    } else {
      console.log(`Source ${sourceId} not found`);
    }
  };
  const removeHeatmap = (sourceId, layerId) => {
    if (map.current.getLayer(layerId)) {
      map.current.removeLayer(layerId);
    }
    if (map.current.getSource(sourceId)) {
      map.current.removeSource(sourceId);
    }
  };
  const removeCircle = (id) => {
    const sourceId = `circle-${id}`;
    const fillLayerId = `circle-fill-${id}`;
    const lineLayerId = `circle-line-${id}`;

    if (map.current.getLayer(fillLayerId)) {
      map.current.removeLayer(fillLayerId);
    }

    if (map.current.getLayer(lineLayerId)) {
      map.current.removeLayer(lineLayerId);
    }

    if (map.current.getSource(sourceId)) {
      map.current.removeSource(sourceId);
    }
  };

  useEffect(() => {
    const cityKey = Object.keys(city).find((key) => city[key] === sharedValue);
    const coordinates = cityKey ? cityCoordinates[cityKey] : null;

    if (coordinates) {
      if (!map.current) {
        // Initialize the map if it doesn't exist
        map.current = new maplibregl.Map({
          container: mapContainer.current,
          style: `https://api.maptiler.com/maps/streets/style.json?key=T8ZBOZJf4snl6qVofKeC`,
          center: [coordinates.lng, coordinates.lat],
          zoom: 12,
        });

        map.current.addControl(new maplibregl.NavigationControl(), "top-right");
      } else {
        // If the map already exists, change the center to the new coordinates
        map.current.setCenter([coordinates.lng, coordinates.lat]);
      }
    }
  }, [sharedValue]);
  useEffect(() => {
    if (map.current) {
      const handleClick = (e) => {
        if (isClickDisabled) {
          return; // Disable click when isClickDisabled is true
        }

        const { lng, lat } = e.lngLat;
        updateMarkerAndCircle(lng, lat);

        setClickCount((prevCount) => {
          const newCount = prevCount + 1;

          if (newCount === 2) {
            // Disable further clicks after 2 clicks
            setIsClickDisabled(true);
            setTimeout(() => {
              setClickCount(0); // Reset click count
              setIsClickDisabled(false); // Re-enable clicking
            }, 30000); // 1 minute
          }

          return newCount;
        });
      };

      map.current.on("click", handleClick);

      return () => {
        map.current.off("click", handleClick);
      };
    }
  }, [isClickDisabled]);

  // Add markers based on fetched coordinates
  // useEffect(() => {
  //   if (map.current && coordinates.length > 0) {
  //     coordinates.forEach(({ lng, lat }) => {
  //       new maplibregl.Marker().setLngLat([lng, lat]).addTo(map.current);
  //     });
  //   }
  // }, [coordinates]);
  return (
    <div>
      <Wrapper>
        <Search
          setSearching={setSearching}
          setSearchPoint={setSearchPoint}
          userClickMap={userClickMap}
          setUserClickMap={setUserClickMap}
          isOpen={isOpen}
          setIsopen={setIsopen}
        />

        {clickCount === 2 && (
          <WarningMessage>
            Max. 2 clicks allowed.Try again in 30 second
          </WarningMessage>
        )}
        {/* Travel Mode Dropdown */}
        <FormControl fullWidth>
          <TextField
            select
            variant="outlined"
            value={selections.mode}
            onChange={(event) => handleChange(event, "mode")}
          >
            <MenuItem value="default" disabled>
              Travel Mode
            </MenuItem>
            <MenuItem value="driving">Driving</MenuItem>
            <MenuItem value="walking">Walking</MenuItem>
            <MenuItem value="cycling">Cycling</MenuItem>
          </TextField>
        </FormControl>
        {/* Time Period Dropdown */}
        <FormControl fullWidth>
          <TextField
            select
            variant="outlined"
            value={selections.time_period}
            onChange={(event) => handleChange(event, "time_period")}
          >
            <MenuItem value="default" disabled>
              Time Period
            </MenuItem>

            <MenuItem value="morning">Morning</MenuItem>
            <MenuItem value="afternoon">Afternoon</MenuItem>
            <MenuItem value="evening">Evening</MenuItem>
            <MenuItem value="night">Night</MenuItem>
          </TextField>
        </FormControl>
        {/* Date Pick Dropdown */}
        <FormControl fullWidth>
          <TextField
            select
            variant="outlined"
            value={selections.date_pick}
            onChange={(event) => handleChange(event, "date_pick")}
          >
            <MenuItem value="default" disabled>
              Date Pick
            </MenuItem>

            <MenuItem value="1">Today</MenuItem>
            <MenuItem value="2">Last 7 Days</MenuItem>
            <MenuItem value="3">Last Month</MenuItem>
          </TextField>
        </FormControl>
      </Wrapper>

      <div
        ref={mapContainer}
        style={{
          width: "100%",
          height: "88vh",
        }}
      />

      <MiniMenu setDisplaySummary={setDisplaySummary} userID={userID} />

      {displaySummary ? (
        <Summary setDisplaySummary={setDisplaySummary} />
      ) : null}
    </div>
  );
};

export default Map;
