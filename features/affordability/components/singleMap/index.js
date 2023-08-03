import { useCallback, useMemo, useRef, useState } from "react";
import FilterComponent from "../filterAffordability";
import styles from "./singleMap.module.css";
import { Layer, Map, Marker, Source } from "react-map-gl";
import Image from "next/image";
import {
  dataLayer,
  filterLayer,
  filterPolygon,
  originLayer,
  originPolygon,
} from "./mapStyles";

const MAPBOX_TOKEN =
  "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ";

const SingleMap = ({
  setIsCompare,
  allData,
  origin,
  setOrigin,
  destination,
  setDestination,
  origin2,
  setOrigin2,
  destination2,
  setDestination2,
  transport,
  setTransport,
  transport2,
  setTransport2,
}) => {
  const [location, setLocation] = useState([]); // index 0 = origin, index 1 = destination
  const [viewPort, setViewPort] = useState({
    longitude: 106.80969,
    latitude: -6.20008,
    zoom: 12,
  });

  const [summary, setSummary] = useState(null);
  // const [origin, setOrigin] = useState(null);
  // const [destination, setDestination] = useState(null);
  const selectedOrigin = (origin && origin.WADMKD) || "";
  const selectedDestination = (destination && destination.WADMKD) || "";
  const filterOrigin = useMemo(
    () => ["in", "WADMKD", selectedOrigin],
    [selectedOrigin]
  );
  const filterDestination = useMemo(
    () => ["in", "WADMKD", selectedDestination],
    [selectedDestination]
  );

  const mapRef = useRef();
  const onMapLoad = useCallback(() => {}, []);

  const data = useMemo(() => {
    return allData;
  }, [allData]);

  const onClick = useCallback(
    (event) => {
      const feature = event.features && event.features[0];
      const clickedLatitude = event.lngLat.lat;
      const clickedLongitude = event.lngLat.lng;
      if (feature) {
        setViewPort({
          ...viewPort,
          longitude: clickedLongitude,
          latitude: clickedLatitude,
        });
        const temp = {
          ...viewPort,
          longitude: clickedLongitude,
          latitude: clickedLatitude,
          WADMKD: feature && feature.properties.WADMKD,
        };
        if (origin) {
          if (destination) {
            setOrigin(temp);
            setLocation([temp, null]);
            setDestination(null);
          } else {
            setLocation([location[0], temp]);
            setDestination(temp);
            console.log(temp);
          }
        } else {
          setLocation([temp, null]);
          setOrigin(temp);
        }
        setSummary(feature);
      }
    },
    [origin, destination, viewPort]
  );

  return (
    <div className={`${styles.container}`}>
      <FilterComponent
        setIsCompare={setIsCompare}
        origin={origin}
        setOrigin={setOrigin}
        destination={destination}
        setDestination={setDestination}
        origin2={origin2}
        setOrigin2={setOrigin2}
        destination2={destination2}
        setDestination2={setDestination2}
        transport={transport}
        setTransport={setTransport}
        transport2={transport2}
        setTransport2={setTransport2}
      />
      <Map
        mapboxAccessToken={MAPBOX_TOKEN}
        initialViewState={viewPort}
        onClick={onClick}
        style={{ width: "100%", height: "100%" }}
        mapStyle="mapbox://styles/mapbox/outdoors-v12"
        interactiveLayerIds={["data"]}
        // onMouseMove={onHover}
      >
        <Source type="geojson" data={allData}>
          <Layer beforeId="waterway-label" {...dataLayer} />
          <Layer {...originLayer} filter={filterOrigin} />
          <Layer {...originPolygon} filter={filterOrigin} />
          <Layer {...filterLayer} filter={filterDestination} />
          <Layer {...filterPolygon} filter={filterDestination} />
        </Source>
        {/* <Source type="geojson" data={allData}>
          <Layer beforeId="waterway-label" {...dataLayer} />
          <Layer
            {...filterLayer}
            filter={filterDestination}
          />
          <Layer
            {...filterPolygon}
            filter={filterDestination}
          />
        </Source> */}

        {/* <NavigateButton /> */}
        {origin ? (
          <Marker longitude={origin.longitude} latitude={origin.latitude}>
            <div style={{ fontSize: "24px" }}>
              <Image
                alt="/icons/dotsMap.svg"
                src="/icons/dotsMap.svg"
                width={44}
                height={44}
              />
            </div>
          </Marker>
        ) : null}

        {destination ? (
          <Marker
            longitude={destination.longitude}
            latitude={destination.latitude}
          >
            <div style={{ fontSize: "24px" }}>
              <Image
                alt="/icons/location.svg"
                src="/icons/location.svg"
                width={30}
                height={30}
              />
            </div>
          </Marker>
        ) : null}
      </Map>
    </div>
  );
};

export default SingleMap;
