
import React, { useState, useEffect } from "react";
import DropDownCardAfforadbility from "./Components/dropDownCardAfforadbility";
import { Wrapper } from "./element";
import Summary from "./Summary";
import Map, { Layer, Source, Marker, NavigationControl,FullscreenControl } from "react-map-gl";
import EmptyContent from "./Components/EmptyContent";
import "mapbox-gl/dist/mapbox-gl.css";
import {
  getDirectionAPIFunction,
  getDirectionDetailsTransitOrDrivingFunction,
} from "../../api/saga"
import Image from "next/image"
import { useSharedState } from "../../context/SharedStateContext";

const RoadPlanner = () => {
  const [direction, setDirection] = useState(null);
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
  const handleMapClick = (event) => {
    setIsClick(true);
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
    // Check if both startPoint and endPoint are not null before proceeding
    if (startPoint !== null && endPoint !== null) {
      setLoading(true);
      const getDirection = async function () {
        let payload = {
          start: startPoint.join(","),
          end: endPoint.join(","),
          mode: "transit",
        };

        try {
          const result = await getDirectionAPIFunction(
            payload.start,
            payload.end,
            payload.mode
          );

          if (result.status === 200) {
            setDirection(result.data);
            let filteredTransitPoints = result?.data?.features.filter(
              (obj) =>
                obj?.properties.travel_mode === "TRANSIT" &&
                transitVehicle?.includes(obj?.properties?.mode)
            );

            const startPoint = filteredTransitPoints?.map((point) => {
              const firstCoordinate = point.geometry.coordinates[0];

              return {
                geometry: {
                  coordinates: [firstCoordinate[0], firstCoordinate[1]],
                },
                properties: {
                  travel_mode: point.properties.travel_mode,
                  mode: point.properties.mode,
                },
              };
            });

            const lastPoint = filteredTransitPoints?.map((point) => {
              const lastCoordinate =
                point.geometry.coordinates[
                  point.geometry.coordinates.length - 1
                ];

              return {
                geometry: {
                  coordinates: [lastCoordinate[0], lastCoordinate[1]],
                },
                properties: {
                  travel_mode: point.properties.travel_mode,
                  mode: point.properties.mode,
                },
              };
            });

            setTransitStartPoint(startPoint);
            setTransitEndPoint(lastPoint);

            let geoJsonFileName =
              result?.data?.features?.[0]?.properties?.geojson_filename;
            if (geoJsonFileName) {
              const replacedString = geoJsonFileName
                ?.replace(/\+/g, "%2B")
                ?.replace("_transit", "_driving");
              const drivingResult =
                await getDirectionDetailsTransitOrDrivingFunction(
                  replacedString
                );
              if (drivingResult.status === 200) {
                setMapDirectionDriving(drivingResult.data);
              }
            }
          }
        } catch (error) {
          // Handle error appropriately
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
  }, [startPoint, endPoint]);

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
    zoom: 12,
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
      setMiniReload((prevReload) => !prevReload); // More common toggle approach
    }
  }, [sharedValue, cityDetail]);

  const commonMapView = (
    <Map
      initialViewState={{
        longitude: viewport.longitude || startPoint?.longitude,
        latitude: viewport.latitude || endpoint?.longitude,
        zoom: viewport.zoom,
        maxZoom: 15,
      }}
      style={{ height: "calc(100vh - 196px)", width: "100vw" }}
      mapStyle="mapbox://styles/mapbox/streets-v12"
      mapboxAccessToken={token}
      onClick={handleMapClick}
    >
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
      {startPoint && endPoint && loading === false ? (
        <>
          <Source id="iso" type="geojson" data={direction}>
            <Layer
              id="isoLayer"
              type="line"
              paint={{
                "line-color": [
                  "match",
                  ["get", "travel_mode"],
                  "WALKING",
                  "green",
                  "DRIVING",
                  "#45B2EF",
                  "TRANSIT",
                  [
                    "match",
                    ["get", "mode"],
                    "BUS",
                    "#3064B9",
                    "TRAIN",
                    "#F04438",
                    "MRT",
                    "#32D583",
                    "LRT",
                    "#F79009",
                    "micro-bus",
                    "#64B6E1",
                    "OTHERS",
                    "#663ABA",
                    "#AAAAAA",
                  ],
                  "#AAAAAA",
                ],
                "line-width": 4,
                "line-opacity": filter[0].value === "transit" ? 1 : 0.2,
              }}
            />
          </Source>

          <Source id="isoDriving" type="geojson" data={mapDirectionDriving}>
            <Layer
              id="isoDrivingLayer"
              type="line"
              paint={{
                "line-color": "#45B2EF",
                "line-width": 4,
                "line-opacity": filter[0].value === "transit" ? 0.2 : 1,
              }}
            />
          </Source>
        </>
      ) : null}
    </Map>
  );

  return (
    <div>
      <Wrapper>
        <div>Filter</div>
        <div style={{ zIndex: "200" }}>
          <DropDownCardAfforadbility
            placeholder={"Select Origin and Destination"}
            setStartPoint={setStartPoint}
            setEndPoint={setEndPoint}
            isOpen={isOpenLocation}
            handleOpen={handleLocationOpen}
            handleClose={() => {
              setIsOpenLocation(false);
            }}
            endAddress={direction?.features?.[0].properties?.end_address || ""}
            startAddress={
              direction?.features?.[0].properties?.start_address || ""
            }
            setMiniReload={setMiniReload}
            miniReload={miniReload}
            clickState={[isClick, setIsClick]}
            searchOrigin={[origin, setOrigin]}
            searchDestination={[destination, setDestination]}
          />
        </div>
      </Wrapper>

      <div>
        {miniReload ? (
          <React.Fragment key="map-reload">{commonMapView}</React.Fragment>
        ) : (
          commonMapView
        )}
      </div>

      {startPoint && endPoint ? (
        <Summary
          isClick={isClick}
          labelsearchOrigin={origin?.name || ""}
          labelsearchDestination={destination?.name || ""}
          direction={direction}
          filter={filter}
          setFilter={setFilter}
        />
      ) : (
        <EmptyContent />
      )}
    </div>
  );
};

export default RoadPlanner
