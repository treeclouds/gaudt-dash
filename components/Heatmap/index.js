import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import * as turf from "@turf/turf";
import { city, cityCoordinates } from "../../utils/config";
import { useSharedState } from "../../context/SharedStateContext";
import { Wrapper, WrapperAction } from "./element";
import Search from "./dropDownSearch";
import {
  getActivityDensityFunction,
  getPoiActivityDensityFunction,
  getUserIDCacheFunction,
  postUploadFileCSVFunction,
} from "../../api/saga";

import { FormControl, MenuItem, Select, TextField } from "@mui/material";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
} from "@mui/material";

function DataModal({ open, onClose, data }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle>Property Details</DialogTitle>
      <DialogContent>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Geometry</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Location</TableCell>
                <TableCell>Land Area (m2)</TableCell>
                <TableCell>Building Size (m2)</TableCell>
                <TableCell>Building Type</TableCell>
                <TableCell>Developer Name</TableCell>
                <TableCell>Lat</TableCell>
                <TableCell>Long</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((property, index) => (
                <TableRow key={index}>
                  <TableCell>{property.geometry}</TableCell>
                  <TableCell>{property.price}</TableCell>
                  <TableCell>{property.location}</TableCell>
                  <TableCell>{property.landArea}</TableCell>
                  <TableCell>{property.buildingSize}</TableCell>
                  <TableCell>{property.buildingType}</TableCell>
                  <TableCell>{property.developerName}</TableCell>
                  <TableCell>{property.lat}</TableCell>
                  <TableCell>{property.long}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </DialogContent>
    </Dialog>
  );
}

function DataModalAnalyze({ open, onClose, questions }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle>Analyze Data</DialogTitle>
      <DialogContent>
        {questions?.length > 0 ? questions : "No Data at the moment"}
      </DialogContent>
    </Dialog>
  );
}

function DataModalInsight({ open, onClose, questions }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle>Insight Data</DialogTitle>
      <DialogContent>
        {questions?.length > 0 ? questions : "No Data at the moment"}
      </DialogContent>
    </Dialog>
  );
}
const Map = () => {
  const [open, setOpen] = useState(false);
  const [openAnalyze, setOpenAnalyze] = useState(false);
  const [openInsight, setOpenInsight] = useState(false);

  const fakeData = [
    {
      geometry: "Polygon",
      price: "$500,000",
      location: "Downtown",
      landArea: 250,
      buildingSize: 120,
      buildingType: "Residential",
      developerName: "ABC Developers",
      lat: "-6.200000",
      long: "106.816666",
    },
    {
      geometry: "Polygon",
      price: "$750,000",
      location: "Uptown",
      landArea: 300,
      buildingSize: 150,
      buildingType: "Commercial",
      developerName: "XYZ Developers",
      lat: "-6.210000",
      long: "106.826666",
    },
    {
      geometry: "Polygon",
      price: "$1,000,000",
      location: "Midtown",
      landArea: 500,
      buildingSize: 200,
      buildingType: "Mixed Use",
      developerName: "DEF Developers",
      lat: "-6.220000",
      long: "106.836666",
    },
  ];

  const mapContainer = useRef(null);
  const map = useRef(null);
  const marker = useRef(null);

  // search section
  const [isOpen, setIsopen] = useState(false);
  const [searching, setSearching] = useState("");
  const [userClickMap, setUserClickMap] = useState(false);
  const [searchPoint, setSearchPoint] = useState([]);

  const [inputValue, setInputValue] = useState(""); // State to store text input

  const handleInputChange = (event) => {
    setInputValue(event.target.value); // Update state with input value
  };

  const { sharedValue, userID } = useSharedState();
  const [heatmapData, setHeatmapData] = useState([]);
  const [poiData, setPOI] = useState([]);

  const [circleData, setCircleData] = useState([]);
  const [markerList, setMarkerList] = useState([]);
  const [clickedCoordinates, setClickedCoordinates] = useState([]);
  const latestClick = useRef({ lng: null, lat: null });
  // Inside the component
  const [isFetchingData, setIsFetchingData] = useState(false);
  const [file, setFile] = useState(null);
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

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    // Check if the selected file is a CSV
    if (selectedFile && selectedFile.type === "text/csv") {
      setFile(selectedFile);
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
    // Check if we are already fetching data
    if (isFetchingData) return;

    // Avoid unnecessary API calls by comparing with the latest click
    if (latestClick.current.lng === lng && latestClick.current.lat === lat) {
      return; // If the same coordinates are clicked, return early
    }

    // Update the latest click coordinates
    latestClick.current = { lng, lat };

    setIsFetchingData(true); // Mark that we are fetching data

    const id = new Date().getTime().toString();
    const newMarker = new maplibregl.Marker()
      .setLngLat([lng, lat])
      .addTo(map.current);
    const circle = drawCircle([lng, lat], 800, id);

    // Store the clicked coordinates without duplicates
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
      const [result, poiResult] = await Promise.all([
        getActivityDensityFunction(payload),
        getPoiActivityDensityFunction(payload),
      ]);

      // const result = await getActivityDensityFunction(payload);
      // await new Promise((resolve) => setTimeout(resolve, 10000)); // Waits for 10 seconds
      // const poiResult = await getPoiActivityDensityFunction(payload);

      console.log("result", result);
      console.log("poiResult", poiResult);

      if (poiResult) {
        let centroid_poi = poiResult.data.centroid_poi || null;
        let poi_point = poiResult.data.poi_point || null;

        addPOI(
          centroid_poi.features,
          `${id}_centroid-poi-id`,

          "fill"
        );
        addPOI(poi_point.features, `${id}_poi-point-id`, "circle");
      }

      if (result) {
        addHeatmap(result?.data?.features, `${id}_heatmap`);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsFetchingData(false); // Reset flag after data fetch completes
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
          ["get", "trip_scaled_ratio"],
          0,
          0.5, // Default low weight
          25,
          0.7, // `trip_scaled_ratio` > 25 -> intensity 0.7
          50,
          0.8, // `trip_scaled_ratio` > 50 -> intensity 0.8
          75,
          1.0, // `trip_scaled_ratio` > 75 -> intensity 1.0
        ],
        "heatmap-intensity": 1,
        "heatmap-radius": 20,
        "heatmap-opacity": 0.8,
      },
    });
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
        "circle-radius": 6,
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

    setPOI((prevData) => [...prevData, ...poiFeatures]); // Store in state if needed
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
    formData.append("file", file);
    formData.append("userid", userID);

    try {
      const result = await postUploadFileCSVFunction(formData);
      alert("File uploaded successfully!");
    } catch (error) {
      console.error("Error uploading file:", error);
      alert("Failed to upload file. Please try again.");
    }
  };

  return (
    <div>
      <Wrapper>
        <div>Location </div>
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
            {file
              ? file.name.length > 10
                ? `${file.name.substring(0, 10)}...csv`
                : file.name
              : "Choose File"}
          </Button>

          <Button variant="contained" onClick={uploadFile} disabled={!file}>
            Upload
          </Button>
        </div>
      </Wrapper>

      <WrapperAction>
        <div>Actions </div>
        <div className="btn-action-section">
          <Button variant="outlined" onClick={() => setOpen(true)}>
            Show Table
          </Button>
          <TextField
            size="small"
            variant="outlined"
            label="Ask anything"
            type="search"
            value={inputValue} // Bind input value to state
            onChange={handleInputChange} // Update state on input change
            style={{ marginRight: "1rem" }}
          />
          <Button variant="outlined" onClick={() => setOpenAnalyze(true)}>
            Analyze Data
          </Button>
          <Button variant="outlined" onClick={() => setOpenInsight(true)}>
            Insight
          </Button>
        </div>
      </WrapperAction>
      <div ref={mapContainer} style={{ width: "100%", height: "100vh" }} />
      {/* <iframe
        src="http://ec2-13-229-199-247.ap-southeast-1.compute.amazonaws.com/pmvt/activitydensity"
        width="100%"
        height="100%"
      ></iframe> */}

      <DataModal open={open} onClose={() => setOpen(false)} data={fakeData} />

      <DataModalAnalyze
        open={openAnalyze}
        onClose={() => setOpenAnalyze(false)}
        questions={inputValue}
      />
      <DataModalInsight
        open={openInsight}
        onClose={() => setOpenInsight(false)}
        questions={inputValue}
      />
    </div>
  );
};

export default Map;
