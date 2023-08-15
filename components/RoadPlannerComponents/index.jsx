import React, { useState, useEffect } from "react";
import DropDownCardAfforadbility from "../../features/affordability/components/dropDownCardAfforadbility";
import { Wrapper } from "./element";
import Summary from "./Summary";
import Map, { Layer, Source, Marker } from "react-map-gl";
import EmptyContent from "./Components/EmptyContent";
import "mapbox-gl/dist/mapbox-gl.css";
import {
  getDirectionAPIFunction,
  getDirectionDetailsTransitOrDrivingFunction,
} from "../../api/saga";
import Image from "next/image";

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

  const handleMapClick = (event) => {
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
                (obj?.properties.mode === "BUS" ||
                  obj?.properties.mode === "TRAIN")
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

  const [origin, setOrigin] = useState(null);
  const [destination, setDestination] = useState(null);
  const [isOpenLocation, setIsOpenLocation] = useState(false);
  const [isOpenMode, setIsOpenMode] = useState(false);

  function handleLocationOpen() {
    setIsOpenLocation(!isOpenLocation);
    setIsOpenMode(false);
  }

  const [viewport, setViewport] = useState({
    width: "100%",
    height: "100vh",
    latitude: -6.17468, // Replace with the latitude of your starting point
    longitude: 106.82744, // Replace with the longitude of your starting point
    zoom: 15,
  });

  return (
    <div>
      <Wrapper>
        <div>Layer</div>
        <div style={{ zIndex: "200" }}>
          <DropDownCardAfforadbility
            placeholder={"Select Origin and Destination"}
            origin={origin}
            setOrigin={setOrigin}
            destination={destination}
            setDestination={setDestination}
            // setFilter={setLocation}
            isOpen={isOpenLocation}
            handleOpen={handleLocationOpen}
            handleClose={() => {
              setIsOpenLocation(false);
            }}
          />
        </div>
      </Wrapper>

      <Map
        initialViewState={{
          longitude: viewport.longitude,
          latitude: viewport.latitude,
          zoom: viewport.zoom,
        }}
        style={{ height: "80vh", width: "100vw" }}
        mapStyle="mapbox://styles/mapbox/streets-v12"
        mapboxAccessToken={token}
        onClick={handleMapClick}
      >
        {startPoint && (
          <Marker
            latitude={startPoint[0]}
            longitude={startPoint[1]}
            offsetTop={-20}
            offsetLeft={-10}
          >
            <div style={{ color: "blue", fontSize: "24px" }}>
              <Image
                src="/icons/blue-dot.svg"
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
              <Image
                src="/icons/anchor.svg"
                alt="Icon"
                width={20}
                height={20}
              />
            </div>
          </Marker>
        )}
        {pointStartTransit.length > 0 && filter[0].value === "transit"
          ? pointStartTransit.map((point, index) => {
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
                        src={
                          point.properties.mode === "BUS"
                            ? "/icons/bus-blue-icon-map.svg"
                            : "/icons/train-red-icon-map.svg"
                        }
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

        {pointEndTransit.length > 0 && filter[0].value === "transit"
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
                        src={
                          point.properties.mode === "BUS"
                            ? "/icons/bus-blue-icon-map.svg"
                            : "/icons/train-red-icon-map.svg"
                        }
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

        {startPoint && endPoint && loading === false ? (
          <Source
            id="iso"
            type="geojson"
            data={
              filter[0].value === "transit" ? direction : mapDirectionDriving
            }
          >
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
                    "#AAAAAA",
                  ],
                  "#AAAAAA",
                ],
                "line-width": 4,
                "line-opacity": 1,
              }}
            />
          </Source>
        ) : null}
      </Map>

      {startPoint && endPoint ? (
        <Summary direction={direction} filter={filter} setFilter={setFilter} />
      ) : (
        <EmptyContent />
      )}
    </div>
  );
};

export default RoadPlanner;
