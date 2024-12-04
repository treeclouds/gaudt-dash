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
import {
  ButtonOutlined,
  DropdownMenu,
  WarningMessage,
  Wrapper,
} from "./element";
import MiniMenu from "./MiniMenu";
import Summary from "./Summary";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import Legend from "./Legend";

const Map = () => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const markersRef = useRef([]);
  const circlesRef = useRef([]);
  const heatmapsRef = useRef([]);
  const poiRef = useRef([]);
  const labelsRef = useRef([]);
  const [clickCount, setClickCount] = useState(0);
  const [clickLabel, setClickLabel] = useState(0); //only for labeling on the navbar
  const [isClickDisabled, setIsClickDisabled] = useState(false);
  const locationCountRef = useRef(1);

  // search section
  const [isOpen, setIsopen] = useState(false);
  const [searching, setSearching] = useState("");
  const [userClickMap, setUserClickMap] = useState(false);
  const [searchPoint, setSearchPoint] = useState([]);
  const [displaySummary, setDisplaySummary] = useState(false);
  const [inputValue, setInputValue] = useState(""); // State to store text input
  const { sharedValue, userID, cityDetail } = useSharedState();
  console.log("cityDetail", cityDetail);
  const [heatmapData, setHeatmapData] = useState([]);
  const [poiData, setPOI] = useState([]);
  const [clickedCoordinates, setClickedCoordinates] = useState([]);
  const latestClick = useRef({ lng: null, lat: null });
  const [dataType, setDataType] = useState("default");
  const [isFetchingData, setIsFetchingData] = useState(false);
  const [selections, setSelections] = useState({
    mode: "default",
    time_period: "default",
    date_pick: "1",
  });
  const [loadingData, setLoadingData] = useState(false);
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

  const updateMarkerAndCircle = async (lng, lat, dataType = "default") => {
    if (isFetchingData) return;

    setDataType(dataType);
    if (latestClick.current.lng === lng && latestClick.current.lat === lat) {
      return;
    }

    setLoadingData(true);

    setTimeout(() => {
      setLoadingData(false); // After 3 seconds, set loading state to false
    }, 3000);

    latestClick.current = { lng, lat };
    setIsFetchingData(true);
    setDisplaySummary(true);

    // Add a new marker
    const newMarker = new maplibregl.Marker()
      .setLngLat([lng, lat])
      .addTo(map.current);

    // Store the new marker
    markersRef.current.push(newMarker);
    const id = `${new Date().getTime()}-${Math.random()
      .toString(36)
      .substring(2, 15)}`;

    addLabelLayer(lng, lat, id); // Pass updated count to addLabelLayer

    // Ensure only 2 markers at any time

    if (markersRef.current.length > 2) {
      removeTwoElement();
    }

    drawCircle([lng, lat], 250, id);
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

    const payloadPOI = {
      coordinates: `${lng},${lat}`,
      radius: 250,
      userid: 1,
      limit: 100,
      city: sharedValue.toUpperCase(),
    };

    try {
      const poiResult = await getPoiActivityDensityFunction(payloadPOI);

      if (poiResult) {
        // let centroid_poi = poiResult.data.centroid_poi || null;
        // addPOI(centroid_poi.features, `${id}_centroid-poi-id`, "fill");

        let poi_point = poiResult.data.poi_density || null;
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

  const removeTwoElement = () => {
    // Remove the oldest two markers
    const [oldMarker1, oldMarker2] = markersRef.current.splice(0, 2);
    oldMarker1?.remove(); // Safe call using optional chaining
    oldMarker2?.remove(); // Safe call using optional chaining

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

    oldPoiArray.forEach((oldPoi) => {
      if (oldPoi && oldPoi.sourceId && oldPoi.layerId) {
        removePOI(oldPoi.sourceId, oldPoi.layerId);
      }
    });

    const oldLabels = labelsRef.current.splice(0, 2);
    oldLabels.forEach(({ sourceId, layerId }) =>
      removeLabelLayer(sourceId, layerId)
    );
  };
  const removeEntireElementOnMap = () => {
    // Remove all markers
    markersRef.current.forEach((marker) => marker?.remove()); // Safe call using optional chaining
    markersRef.current = []; // Clear the markers array

    // Remove all circles
    circlesRef.current.forEach((circle) => removeCircle(circle));
    circlesRef.current = []; // Clear the circles array

    // Remove all heatmaps, with protection
    heatmapsRef.current.forEach((heatmap) => {
      if (heatmap && heatmap.sourceId && heatmap.layerId) {
        removeHeatmap(heatmap.sourceId, heatmap.layerId);
      }
    });
    heatmapsRef.current = []; // Clear the heatmaps array

    // Remove all POIs, with protection
    poiRef.current.forEach((poi) => {
      if (poi && poi.sourceId && poi.layerId) {
        removePOI(poi.sourceId, poi.layerId);
      }
    });
    poiRef.current = []; // Clear the POIs array

    // Remove all labels
    labelsRef.current.forEach(({ sourceId, layerId }) =>
      removeLabelLayer(sourceId, layerId)
    );
    labelsRef.current = []; // Clear the labels array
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
      paintProperties = {
        "circle-radius": ["coalesce", ["get", "visual_density_radius"], 6],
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
      paintProperties = {
        "fill-color": "#0080ff",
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

    // Add hover interaction
    map.current.on("mouseenter", id, (e) => {
      map.current.getCanvas().style.cursor = "pointer";

      const coordinates = e.features[0].geometry.coordinates.slice();
      const category = e.features[0].properties.category || "Unknown Category";
      const lat = coordinates[1].toFixed(6); // Format latitude to 6 decimal places
      const lng = coordinates[0].toFixed(6); // Format longitude to 6 decimal places

      // Create a popup with detailed information
      const popupContent = `
        <ul style="margin: 0; padding: 0; list-style-type: disc; padding-left: 20px;">
          <li><strong>Category:</strong> ${category}</li>
          <li><strong>Coordinates:</strong> ${lat}, ${lng}</li>
          <li><strong>Status:</strong> Open</li>
        </ul>
      `;

      const popup = new maplibregl.Popup({ closeOnClick: false })
        .setLngLat(coordinates)
        .setHTML(popupContent)
        .addTo(map.current);

      // Store the popup reference
      poiRef.current.push({ popup });
    });

    map.current.on("mouseleave", id, () => {
      map.current.getCanvas().style.cursor = "";
      // Remove all popups on leave
      poiRef.current.forEach((ref) => ref.popup?.remove());
    });

    // Store the sourceId and layerId for removal later
    poiRef.current.push({
      sourceId: id,
      layerId: id,
    });

    // Store POIs in state if needed
    setPOI((prevData) => [...prevData, ...poiFeatures]);
  };

  const addLabelLayer = (lng, lat, id, newCount) => {
    const mapInstance = map.current;

    const sourceId = `label-source-${id}`;
    const layerId = `label-layer-${id}`;

    // Add GeoJSON source for label
    mapInstance.addSource(sourceId, {
      type: "geojson",
      data: {
        type: "FeatureCollection",
        features: [
          {
            type: "Feature",
            geometry: {
              type: "Point",
              coordinates: [lng, lat],
            },
            properties: {
              label: `Location ${locationCountRef.current}`, // Static label for this use case
            },
          },
        ],
      },
    });

    // Add layer for the label
    mapInstance.addLayer({
      id: layerId,
      type: "symbol",
      source: sourceId,
      layout: {
        "text-field": ["get", "label"],
        "text-font": ["Open Sans Bold", "Arial Unicode MS Bold"],
        "text-size": 14,
        "text-offset": [0, 1.5], // Move label slightly above the point
        "text-anchor": "top",
      },
      paint: {
        "text-color": "#000000", // Black text
        "text-halo-color": "#ffffff", // White halo for better visibility
        "text-halo-width": 2,
      },
    });

    // Store source and layer IDs
    labelsRef.current.push({ sourceId, layerId });
  };

  const removeLabelLayer = (sourceId, layerId) => {
    const mapInstance = map.current;

    if (mapInstance.getLayer(layerId)) {
      console.log(`Removing layer: ${layerId}`);
      mapInstance.removeLayer(layerId);
    } else {
      console.log(`Layer ${layerId} not found`);
    }

    if (mapInstance.getSource(sourceId)) {
      console.log(`Removing source: ${sourceId}`);
      mapInstance.removeSource(sourceId);
    } else {
      console.log(`Source ${sourceId} not found`);
    }

    // Remove from labelsRef
    labelsRef.current = labelsRef.current.filter(
      (label) => label.layerId !== layerId
    );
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
    const coordinates = cityDetail?.coordinates;

    if (coordinates) {
      if (!map.current) {
        // Initialize the map if it doesn't exist
        map.current = new maplibregl.Map({
          container: mapContainer.current,
          style: `https://api.maptiler.com/maps/streets/style.json?key=T8ZBOZJf4snl6qVofKeC`,
          center: [coordinates?.[1], coordinates?.[0]],
          zoom: 12,
        });

        map.current.addControl(new maplibregl.NavigationControl(), "top-right");
      } else {
        // If the map already exists, change the center to the new coordinates
        map.current.setCenter([coordinates?.[1], coordinates?.[0]]);
      }
    }
  }, [sharedValue, cityDetail]);
  // useEffect(() => {
  //   if (map.current) {

  //     const handleClick = (e) => {
  //       if (isClickDisabled) {
  //         return; // Disable click when isClickDisabled is true
  //       }

  //       const { lng, lat } = e.lngLat;
  //       updateMarkerAndCircle(lng, lat);

  //       setClickCount((prevCount) => {
  //         const newCount = prevCount + 1;
  //         locationCountRef.current += 1;
  //         if (newCount === 2) {
  //           // Disable further clicks after 2 clicks
  //           setIsClickDisabled(true);
  //           setTimeout(() => {
  //             clickReset();
  //           }, 30000); //30 sec
  //         }

  //         return newCount;
  //       });
  //     };

  //     map.current.on("click", handleClick);

  //     return () => {
  //       map.current.off("click", handleClick);
  //     };
  //   }
  // }, [isClickDisabled]);

  useEffect(() => {
    if (map.current) {
      const handleClick = (e) => {
        const { lng, lat } = e.lngLat;
        updateMarkerAndCircle(lng, lat);

        setClickCount((prevCount) => {
          const newCount = prevCount + 1;
          locationCountRef.current += 1;
          if (newCount === 2) {
            // Disable further clicks after 2 clicks
            // setIsClickDisabled(true);
            resetAll();
          }

          return newCount;
        });

        //this is for only couting on the navbar..
        setClickLabel((prevCount) => {
          const newCount = prevCount + 1;
          if (newCount > 2) {
            setClickLabel((prev) => prev - prev + 1);
          }
          return newCount;
        });
      };

      map.current.on("click", handleClick);

      return () => {
        map.current.off("click", handleClick);
      };
    }
  }, []);

  const handleAiInsightBtn = () => {
    toggleMenu();
    setDisplaySummary(true);
    setDataType("ai_insight");
    setLoadingInsight(true);
    setTimeout(() => {
      setLoadingInsight(false); // After 3 seconds, set loading state to false
    }, 3000);
  };

  const handleUploadSummary = () => {
    toggleMenu();
    setDisplaySummary(true);
    setDataType("upload_summary");
  };

  const resetAll = () => {
    setClickCount(0); // Reset click count
    locationCountRef.current = 1;
    setIsClickDisabled(false); // Re-enable clicking
  };

  const [menuOpen, setMenuOpen] = useState(false);
  const [loadingInsight, setLoadingInsight] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  return (
    <div>
      {/* {clickCount === 2 && (
        <WarningMessage>
          Max. 2 clicks allowed.Try again in 30 seconds
        </WarningMessage>
      )} */}
      {dataType === "default" && (
        <Wrapper>
          <ButtonOutlined onClick={toggleMenu}>
            Generate AI insight
            <KeyboardArrowDownIcon fontSize="small" />
          </ButtonOutlined>
          <DropdownMenu show={menuOpen}>
            <ul>
              <li
                onClick={clickLabel === 2 ? handleAiInsightBtn : null}
                style={{
                  cursor: clickLabel === 2 ? "pointer" : "not-allowed",
                  opacity: clickLabel === 2 ? 1 : 0.5,
                }}
              >
                {clickLabel} selected locations (min.2 locations)
              </li>
              <li onClick={handleUploadSummary}>Upload CSV </li>
            </ul>
          </DropdownMenu>
          <Search
            setSearching={setSearching}
            setSearchPoint={setSearchPoint}
            userClickMap={userClickMap}
            setUserClickMap={setUserClickMap}
            isOpen={isOpen}
            setIsopen={setIsopen}
          />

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
      )}
      <div
        ref={mapContainer}
        style={{
          width: "100%",
          height:
            dataType === "upload_summary" || dataType === "ai_insight"
              ? "calc(100vh - 116px)"
              : "calc(100vh - 196px)",
        }}
      />

      {displaySummary ? (
        <Summary
          updateMarkerAndCircle={updateMarkerAndCircle}
          locationCountRef={locationCountRef}
          dataType={dataType}
          setDataType={setDataType}
          clickedCoordinates={clickedCoordinates}
          removeAll={removeEntireElementOnMap}
          setClickLabel={setClickLabel}
          resetAll={resetAll}
          setIsClickDisabled={setIsClickDisabled}
          setClickCount={setClickCount}
          setDisplaySummary={setDisplaySummary}
          loadingData={loadingData}
          loadingInsight={loadingInsight}
        />
      ) : null}

      <Legend />
    </div>
  );
};

export default Map;
