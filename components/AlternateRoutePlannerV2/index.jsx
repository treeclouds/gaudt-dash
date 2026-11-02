import React, { useState, useEffect } from "react";
import Tooltip from "@mui/material/Tooltip";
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
import {
  postRoutePlannerAlternatifeFunction,
  postRoutePlannerAlternatifeFunctionV3,
  postSpaceSyntaxFunction,
  postThroughputeffFunction,
} from "../../api/saga";
import Image from "next/image";
import { useSharedState } from "../../context/SharedStateContext";
import { FormControl, Select, MenuItem } from "@mui/material";
import { ROUTE_COLORS } from "./constant";
import { OutlineBoundaryGlobal } from "@/utils/formatter";
import { VaranasiOverlayMap } from "..";
import { MapDisclaimer } from "../CrowdFlowRate/element";
const RoadPlanner = () => {
  const [direction, setDirection] = useState(null);
  const [mapDirectionDriving, setMapDirectionDriving] = useState(null);
  const [mapIcon, setMapIcon] = useState(null);
  const [summarySection, setSummarySection] = useState([]);
  const [pointStartTransit, setTransitStartPoint] = useState([]);
  const [pointEndTransit, setTransitEndPoint] = useState([]);
  const [startPoint, setStartPoint] = useState(null);
  const [endPoint, setEndPoint] = useState(null);
  const [clickMode, setClickMode] = useState("start");
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState([
    { label: "Transit", value: "transit" },
  ]);
  const [throughputeff, setThroughputeff] = useState(null);
  const [apiGeoJson, setApiGeoJson] = useState({});
  const [miniReload, setMiniReload] = useState(false);
  const [isClick, setIsClick] = useState(false);
  const [origin, setOrigin] = useState(null);
  const [destination, setDestination] = useState(null);

  const [esriRoute, setEsriRoute] = useState(null); // V3 ESRI route
  const [esriIconMap, setEsriIconMap] = useState(null); // V3 ESRI icon map
  const [summaryEsriSection, setSummaryEsriSection] = useState([]); // V3 ESRI summary
  const [summaryLoading, setSummaryLoading] = useState(true); // V2 DT/DTA in flight
  const [esriLoading, setEsriLoading] = useState(true); // V3 DTAC in flight

  const resetMapStates = () => {
    setDirection(null);
    setMapDirectionDriving(null);
    setMapIcon(null);
    setSummarySection([]);
    setTransitStartPoint([]);
    setTransitEndPoint([]);
    setEsriRoute(null);
    setEsriIconMap(null);
    setSummaryEsriSection([]);
    setThroughputeff(null);
    setSummaryLoading(true);
    setEsriLoading(true);
  };
  const handleMapClick = (event) => {
    setIsClick(true);
    resetMapStates();
    if (clickMode === "start") {
      const newStartPoint = [event?.lngLat.lat, event?.lngLat.lng];
      setStartPoint(newStartPoint);
      setClickMode("end");
      if (endPoint) {
        setEndPoint(null);
      }
    } else if (clickMode === "end") {
      const newEndPoint = [event?.lngLat.lat, event?.lngLat.lng];
      setEndPoint(newEndPoint);
      setClickMode("start");
      setFilter([{ label: "Transit", value: "transit" }]);
    }
  };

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
  useEffect(() => {
    let isMounted = true;
    if (startPoint && endPoint) {
      resetMapStates();
      // Fetch V2 API (existing/stable)
      const fetchV2Routes = async () => {
        setSummaryLoading(true);
        try {
          const payload = {
            city: sharedValue,
            origin: startPoint,
            destination: endPoint,
          };
          const drivingResult =
            await postRoutePlannerAlternatifeFunction(payload);
          if (!isMounted) return;

          const amenitiesGeoJSON = {
            type: "FeatureCollection",
            features: drivingResult.data.amenities.features.map((item) => ({
              type: "Feature",
              geometry: item.geometry,
              properties: {
                name: item.properties.name,
                category: item.properties.category,
                place_id: item.properties.place_id,
              },
            })),
          };

          console.log("✅ V2 Driving Result:", drivingResult);
          setMapIcon(amenitiesGeoJSON);
          setMapDirectionDriving(drivingResult?.data?.route);
          setSummarySection(drivingResult?.data);
        } catch (err) {
          console.error("❌ V2 Error:", err);
        } finally {
          if (isMounted) setSummaryLoading(false);
        }
      };

      // Fetch V3 API (new ESRI)
      const fetchV3EsriRoute = async () => {
        setEsriLoading(true);
        try {
          const payload = {
            city: sharedValue,
            stops: `${startPoint[1]},${startPoint[0]};${endPoint[1]},${endPoint[0]}`,
          };
          const esriResult =
            await postRoutePlannerAlternatifeFunctionV3(payload);

          if (!isMounted) return;
          console.log("✅ V3 ESRI Result:", esriResult);

          // Store ESRI route separately
          setEsriRoute(esriResult?.data?.route); // New state for ESRI
          const amenitiesGeoJSON = {
            type: "FeatureCollection",
            features: esriResult.data.amenities.features.map((item) => ({
              type: "Feature",
              geometry: item.geometry,
              properties: {
                name: item.properties.name,
                category: item.properties.category,
                place_id: item.properties.place_id,
              },
            })),
          };

          setEsriIconMap(amenitiesGeoJSON);
          setSummaryEsriSection(esriResult?.data);
        } catch (err) {
          console.error("❌ V3 ESRI Error:", err);
        } finally {
          if (isMounted) setEsriLoading(false);
        }
      };

      const fetchThroughputeff = async () => {
        try {
          const payload = {
            city: sharedValue,
            stops: `${startPoint[1]},${startPoint[0]};${endPoint[1]},${endPoint[0]}`,
          };
          const result = await postThroughputeffFunction(payload);
          if (!isMounted) return;

          console.log("✅ postThroughputeffFunction", result.data);

          // Store ESRI route separately
          setThroughputeff(result?.data);
        } catch (err) {
          console.error("❌ V3 ESRI Error:", err);
        }
      };

      // Call both independently
      fetchV2Routes();
      fetchV3EsriRoute();
      fetchThroughputeff();
    }

    return () => {
      isMounted = false;
    };
  }, [startPoint, endPoint]);

  const token =
    "pk.eyJ1Ijoia3Jpc3RpYW4yNyIsImEiOiJjbGZtN3d3aG0wOWF0NDNsbHdjZXRrd24zIn0.OekZakK-ssflmiDa2kdalw";

  const [viewport, setViewport] = useState({
    width: "100%",
    height: "100vh",
    latitude: -6.17468,
    longitude: 106.82744,
    zoom: 15,
  });

  const { sharedValue, cityDetail } = useSharedState();
  const [selectedLayer, setSelectedLayer] = useState(1); // default layer 1

  useEffect(() => {
    async function fetchSpaceSyntax() {
      try {
        let param = {
          city: sharedValue,
        };
        const res = await postSpaceSyntaxFunction(param);
        setApiGeoJson(res.data);
      } catch (err) {
        console.error("API error:", err);
      }
    }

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
      setMiniReload((prevReload) => !prevReload); // More common toggle approach
      fetchSpaceSyntax();
    }
  }, [sharedValue, cityDetail]);

  const commonMapView = (
    <Map
      initialViewState={{
        longitude: viewport.longitude || startPoint?.longitude,
        latitude: viewport.latitude || endpoint?.longitude,
        zoom: viewport.zoom,
      }}
      style={{ height: "calc(100vh - 116px)", width: "100vw" }}
      mapStyle="mapbox://styles/mapbox/streets-v12"
      mapboxAccessToken={token}
      onClick={handleMapClick}
    >
      <VaranasiOverlayMap left={"80px"} bottom={"40px"} />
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
      {selectedLayer === 1 && (
        <Source id="trafficSource" type="geojson" data={apiGeoJson}>
          <Layer
            id="trafficLayer"
            type="line"
            paint={{
              "line-color": [
                "interpolate",
                ["linear"],
                ["get", "T1024_Total_Depth_Angular_Con_3"],
                0,
                "#c7e9c0",
                100,
                "#a1d99b",
                200,
                "#74c476",
                300,
                "#41ab5d",
                400,
                "#238b45",
                500,
                "#005a32",
              ],
              "line-width": 3,
              "line-opacity": 0.6,
            }}
          />
        </Source>
      )}

      {selectedLayer === 2 && (
        <Source id="trafficSource3" type="geojson" data={apiGeoJson}>
          <Layer
            id="trafficLayer3"
            type="line"
            paint={{
              "line-color": [
                "interpolate",
                ["linear"],
                ["get", "T1024_Integration_Angular_Con_3"],
                0,
                "#deebf7",
                10,
                "#c6dbef",
                20,
                "#9ecae1",
                30,
                "#6baed6",
                40,
                "#3182bd",
                50,
                "#08519c",
              ],
              "line-width": 3,
              "line-opacity": 0.5,
            }}
          />
        </Source>
      )}

      {selectedLayer === 3 && (
        <Source id="trafficSource2" type="geojson" data={apiGeoJson}>
          <Layer
            id="trafficLayer2"
            type="line"
            paint={{
              "line-color": [
                "interpolate",
                ["linear"],
                ["get", "T1024_Choice_Angular_Connecti_3"],
                0,
                "#fee5d9",
                100,
                "#fcbba1",
                200,
                "#fc9272",
                300,
                "#fb6a4a",
                400,
                "#de2d26",
                500,
                "#a50f15",
              ],
              "line-width": 3,
              "line-opacity": 0.7,
            }}
          />
        </Source>
      )}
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
      {startPoint !== null &&
      endPoint !== null &&
      pointStartTransit.length > 0 &&
      filter[0].value === "transit"
        ? pointStartTransit.map((point, index) => {
            return (
              <div key={index}>
                <Marker
                  longitude={point.geometry.coordinates[0]}
                  latitude={point.geometry.coordinates[1]}
                  offsetTop={-20}
                  offsetLeft={-10}
                >
                  <div style={{ color: "red", fontSize: "24px" }}>
                    <Image
                      src={getModeIconPath(point.properties.mode)}
                      alt="Icon"
                      width={30}
                      height={30}
                    />
                  </div>
                </Marker>
              </div>
            );
          })
        : null}

      {startPoint !== null &&
      endPoint !== null &&
      pointEndTransit.length > 0 &&
      filter[0].value === "transit"
        ? pointEndTransit.map((point, index) => {
            return (
              <div key={index}>
                <Marker
                  longitude={point.geometry.coordinates[0]}
                  latitude={point.geometry.coordinates[1]}
                  offsetTop={-20}
                  offsetLeft={-10}
                >
                  <div style={{ color: "blue", fontSize: "24px" }}>
                    <Image
                      src={getModeIconPath(point.properties.mode)}
                      alt="Icon"
                      width={30}
                      height={30}
                    />
                  </div>
                </Marker>
              </div>
            );
          })
        : null}

      {/* This for line map */}

      {startPoint && endPoint && !loading && mapDirectionDriving ? (
        <>
          {/* Route utama di atas outline */}
          <Source
            key={`v2-driving-${startPoint[0]}-${startPoint[1]}-${endPoint[0]}-${endPoint[1]}`}
            id="isoDriving"
            type="geojson"
            data={mapDirectionDriving}
          >
            <Layer
              id="isoDrivingLayer"
              type="line"
              paint={{
                "line-color": [
                  "match",
                  ["get", "rank"],
                  1,
                  ROUTE_COLORS[1].primary,
                  2,
                  ROUTE_COLORS[2].primary,
                  3,
                  ROUTE_COLORS[3].primary,
                  ROUTE_COLORS.default.primary,
                ],
                "line-width": 6,
                "line-opacity": 0.85,
                "line-offset": ["match", ["get", "rank"], 1, 0, 2, 4, 3, -4, 0],
              }}
            />
          </Source>
        </>
      ) : null}
      {startPoint && endPoint && !loading && esriRoute ? (
        <Source
          key={`v3-esri-${startPoint[0]}-${startPoint[1]}-${endPoint[0]}-${endPoint[1]}`}
          id="esriRoute"
          type="geojson"
          data={esriRoute}
        >
          <Layer
            id="esriRouteLayer"
            type="line"
            paint={{
              "line-color": "#8B5CF6", // Purple
              "line-width": 6,
              "line-opacity": 0.9,
              "line-offset": -8, // Opposite side
            }}
          />
        </Source> // ✅ Hanya render kalau data ADA
      ) : null}

      {mapIcon?.features?.map((feature, index) => {
        const iconSize = 12;

        return (
          <Marker
            key={`amenity-${index}`}
            longitude={feature.geometry.coordinates[0]}
            latitude={feature.geometry.coordinates[1]}
            offsetTop={-15}
            offsetLeft={-15}
          >
            <Tooltip title={feature.properties.name} placement="top">
              <div style={{ cursor: "pointer", textAlign: "center" }}>
                <Image
                  src={`/icons_maki/${feature.properties.category}.svg`}
                  alt={feature.properties.name}
                  width={iconSize}
                  height={iconSize}
                />
              </div>
            </Tooltip>
          </Marker>
        );
      })}

      {esriIconMap?.features?.map((feature, index) => {
        const iconSize = 12;

        return (
          <Marker
            key={`amenity-${index}`}
            longitude={feature.geometry.coordinates[0]}
            latitude={feature.geometry.coordinates[1]}
            offsetTop={-15}
            offsetLeft={-15}
          >
            <Tooltip title={feature.properties.name} placement="top">
              <div style={{ cursor: "pointer", textAlign: "center" }}>
                <Image
                  src={`/icons_maki/${feature.properties.category}.svg`}
                  alt={feature.properties.name}
                  width={iconSize}
                  height={iconSize}
                />
              </div>
            </Tooltip>
          </Marker>
        );
      })}

      {startPoint && endPoint && !loading && throughputeff && (
        <Source
          key={`throughput-${startPoint[0]}-${startPoint[1]}-${endPoint[0]}-${endPoint[1]}`}
          id="throughputSource"
          type="geojson"
          data={throughputeff}
        >
          <Layer
            id="throughputLayer"
            type="line"
            paint={{
              "line-color": [
                "match",
                ["get", "throughput_efficiency_label"],
                "Overused Road",
                "#ef4444",
                "orange",
                "#f97316",
                "yellow",
                "#eab308",
                "green",
                "#22c55e",
                "#6b7280",
              ],
              "line-width": 8, // ✅ Thicker line
              "line-opacity": [
                // ✅ Reduced opacity for red
                "match",
                ["get", "throughput_efficiency_label"],
                "red",
                0.4, // Low opacity for red
                0.8, // Normal opacity for others
              ],
            }}
          />
        </Source>
      )}
    </Map>
  );

  return (
    <div>
      <FormControl
        sx={{
          position: "absolute",
          bottom: 40,
          left: 80,
          zIndex: 1000,
          minWidth: 350,
          backgroundColor: "white",
          borderRadius: 1,
        }}
      >
        <Select
          labelId="layer-select-label"
          id="layer-select"
          value={selectedLayer}
          label="Select Layer"
          variant="outlined"
          sx={{
            "& .MuiOutlinedInput-notchedOutline": {
              border: "none",
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              border: "none",
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              border: "none",
            },
          }}
          onChange={(e) => setSelectedLayer(e.target.value)}
        >
          <MenuItem value={1}>
            🟢 Total Depth (Easiest-to-access route)
          </MenuItem>
          <MenuItem value={3}>🔴 Choice (Most favored route)</MenuItem>
          <MenuItem value={2}>🔵 Integration (Best-connected route)</MenuItem>
        </Select>
      </FormControl>

      <div>
        {miniReload ? (
          <React.Fragment key="map-reload">{commonMapView}</React.Fragment>
        ) : (
          commonMapView
        )}
      </div>

      <MapDisclaimer>
        Displayed route lines may not precisely align with underlying base map
        roads due to differences in data sources and resolution.
      </MapDisclaimer>

      {startPoint && endPoint ? (
        <Summary
          isClick={isClick}
          labelsearchOrigin={origin?.name || ""}
          labelsearchDestination={destination?.name || ""}
          direction={direction}
          filter={filter}
          setFilter={setFilter}
          summarySection={summarySection}
          summaryEsriSection={summaryEsriSection}
          summaryLoading={summaryLoading}
          esriLoading={esriLoading}
        />
      ) : (
        <EmptyContent />
      )}
    </div>
  );
};

export default RoadPlanner;
