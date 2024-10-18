import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import * as turf from "@turf/turf";
import { city, cityCoordinates } from "../../utils/config";
import { useSharedState } from "../../context/SharedStateContext";
import { Wrapper } from "./element";
import Search from "./dropDownSearch";
import {
  getActivityDensityFunction,
  getPoiActivityDensityFunctio,
  getUserIDCacheFunction,
  postUploadFileCSVFunction,
} from "../../api/saga";
import Button from "@mui/material/Button";
import { FormControl, MenuItem, Select, TextField } from "@mui/material";

const Map = () => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const marker = useRef(null);

  // search section
  const [isOpen, setIsopen] = useState(false);
  const [searching, setSearching] = useState("");
  const [userClickMap, setUserClickMap] = useState(false);
  const [searchPointA, setSearchPoint] = useState([]);

  const { sharedValue } = useSharedState();
  const [heatmapData, setHeatmapData] = useState([]);
  const [poiData, setPOI] = useState([]);

  const [circleData, setCircleData] = useState([]);
  const [markerList, setMarkerList] = useState([]);
  const [userID, setUserID] = useState(0);

  // Inside the component
  const [isFetchingData, setIsFetchingData] = useState(false);
  const [file, setFile] = useState(null);
  const [selections, setSelections] = useState({
    mode: "all",
    time_period: "all",
    date_pick: 1,
  });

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

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    // Check if the selected file is a CSV
    if (selectedFile && selectedFile.type === "text/csv") {
      setFile(selectedFile);
      console.log("CSV file selected:", selectedFile.name);
      // Further processing of the file can be done here
    } else {
      alert("Please select a valid CSV file.");
    }
  };

  const triggerFileInput = () => {
    document.getElementById("fileInput").click(); // Trigger the file input
  };
  const drawCircle = (center, radius, id) => {
    const circle = turf.circle(center, radius / 1000, {
      steps: 64,
      units: "kilometers",
    });

    map.current.addSource(`circle-${id}`, {
      type: "geojson",
      data: circle,
    });

    map.current.addLayer({
      id: `circle-fill-${id}`,
      type: "fill",
      source: `circle-${id}`,
      paint: {
        "fill-opacity": 0,
      },
    });

    map.current.addLayer({
      id: `circle-line-${id}`,
      type: "line",
      source: `circle-${id}`,
      paint: {
        "line-color": "rgba(255, 0, 0, 1)",
        "line-width": 2,
        "line-dasharray": [2, 2],
      },
    });

    return circle;
  };

  const updateMarkerAndCircle = async (lng, lat) => {
    if (isFetchingData) return; // Prevent multiple requests

    setIsFetchingData(true); // Set the flag to true to indicate data fetch in progress

    const id = new Date().getTime().toString();

    const newMarker = new maplibregl.Marker()
      .setLngLat([lng, lat])
      .addTo(map.current);
    setMarkerList((prevMarkers) => [...prevMarkers, newMarker]);

    const circle = drawCircle([lng, lat], 800, id);
    setCircleData((prevData) => [...prevData, circle]);

    const payload = {
      coordinates: `${lng},${lat}`,
      radius: 800,
      userid: userID,
      limit: 5,
    };

    let finalPayload = { ...payload, ...selections };

    try {
      const result = await getActivityDensityFunction(finalPayload);
      const poiResult = await getPoiActivityDensityFunctio(finalPayload);

      if (poiResult) {
        let centroid_poi = poiResult.data.centroid_poi
          ? JSON.parse(poiResult.data.centroid_poi)
          : null;
        let poi_point = poiResult.data.poi_point
          ? JSON.parse(poiResult.data.poi_point)
          : null;

        addPOI(
          centroid_poi.features,
          `${id}_centroid-poi-id`,
          "#FF0000",
          "fill"
        ); // Red for centroid POI
        addPOI(poi_point.features, `${id}_poi-point-id`, "#0000FF", "circle"); // Blue for regular POI
      }

      addHeatmap(result?.data?.features, `${id}_heatmap`);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsFetchingData(false); // Reset the flag after data fetch completes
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

    map.current.addSource(`heatmap-${id}`, heatmapSource);

    map.current.addLayer({
      id: `heatmap-${id}`,
      type: "heatmap",
      source: `heatmap-${id}`,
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
    setHeatmapData((prevData) => [...prevData, features]);
  };

  const addPOI = (poiFeatures, id, color, displayMode) => {
    // Create a GeoJSON source for the POIs
    const poiSource = {
      type: "geojson",
      data: {
        type: "FeatureCollection",
        features: poiFeatures,
      },
    };

    // Add the source to the map
    if (!map.current.getSource(id)) {
      map.current.addSource(id, poiSource);
    }

    // Define paint properties based on display mode
    let paintProperties;
    if (displayMode === "circle") {
      paintProperties = {
        "circle-radius": 6,
        "circle-color": color,
        "circle-opacity": 0.8,
      };
    } else if (displayMode === "fill") {
      paintProperties = {
        "fill-color": color,
        "fill-opacity": 0.5,
        "fill-outline-color": "#000000",
      };
    }

    // Add a layer to display the POIs with the specified color and display mode
    if (!map.current.getLayer(id)) {
      map.current.addLayer({
        id,
        type: displayMode,
        source: id,
        paint: paintProperties,
      });
    } else {
      // Update the existing layer if it already exists
      map.current.getSource(id).setData(poiSource.data);
      map.current.setPaintProperty(
        id,
        displayMode === "circle" ? "circle-color" : "fill-color",
        color
      );
    }

    setPOI((prevData) => [...prevData, poiFeatures]); // Store in state if needed
  };
  useEffect(() => {
    const cityKey = Object.keys(city).find((key) => city[key] === sharedValue);
    const coordinates = cityKey ? cityCoordinates[cityKey] : null;

    if (coordinates) {
      if (!map.current) {
        // Initialize the map if it doesn't exist
        map.current = new maplibregl.Map({
          container: mapContainer.current,
          style: `https://api.maptiler.com/maps/streets/style.json?key=${process.env.NEXT_PUBLIC_MAPTILER_API_KEY}`,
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
    const getID = async () => {
      try {
        const result = await getUserIDCacheFunction();
        console.log("id", result);
        if (result?.data?.message) {
          setUserID(result.data.message);
        } else {
          console.error("No message found in result", result);
        }
      } catch (error) {
        console.error("Error fetching user ID:", error);
      }
    };

    getID();

    if (map.current) {
      map.current.on("click", (e) => {
        updateMarkerAndCircle(e.lngLat.lng, e.lngLat.lat);
      });
    }
  }, []);

  const uploadFile = async () => {
    if (!file) {
      alert("Please select a file before uploading.");
      return;
    }

    const formData = new FormData();
    formData.append("files", file);
    formData.append("userid", userID);

    try {
      const result = await postUploadFileCSVFunction(formData);

      console.log("Upload successful:", result);
      alert("File uploaded successfully!");
    } catch (error) {
      console.error("Error uploading file:", error);
      alert("Failed to upload file. Please try again.");
    }
  };

  return (
    <div>
      <Wrapper>
        <div>Location</div>
        <Search
          setSearching={setSearching}
          setSearchPoint={setSearchPoint}
          userClickMap={userClickMap}
          setUserClickMap={setUserClickMap}
          isOpen={isOpen}
          setIsopen={setIsopen}
        />

        <div className="dropdown-section">
          {/* Travel Mode Dropdown */}
          <FormControl fullWidth>
            <TextField
              select
              variant="outlined"
              value={selections.mode}
              onChange={(event) => handleChange(event, "mode")}
            >
              <MenuItem value="all">All</MenuItem>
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
              <MenuItem value="all">All</MenuItem>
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
              <MenuItem value="1">Today</MenuItem>
              <MenuItem value="2">Last 7 Days</MenuItem>
              <MenuItem value="3">Last Month</MenuItem>
            </TextField>
          </FormControl>
        </div>

        {/* Add Upload Section */}
        <div className="upload-section">
          <div>Upload Dataset</div>
          <input
            id="fileInput"
            type="file"
            accept=".csv"
            onChange={handleFileChange}
            style={{ display: "none" }} // Keep the input hidden
          />
          <Button variant="outlined" onClick={triggerFileInput}>
            {file ? "File Selected: " + file.name : "Choose File"}
          </Button>

          <Button variant="contained" onClick={uploadFile} disabled={!file}>
            Upload
          </Button>
        </div>
      </Wrapper>
      <div ref={mapContainer} style={{ width: "100%", height: "100vh" }} />
    </div>
  );
};

export default Map;
