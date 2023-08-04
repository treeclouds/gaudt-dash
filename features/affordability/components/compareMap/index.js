import { Layer, Map, Source } from "react-map-gl";
import FilterCompare from "../filterCompare";
import styles from "./compareMap.module.css";
import { useCallback, useMemo, useState } from "react";
import { dataLayer, filterLayer, filterPolygon, originLayer, originPolygon } from "./mapStyles";

const MAPBOX_TOKEN =
  "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ";

const CompareMap = ({
  isCompare,
  allData,
  setIsCompare,
  origin,
  setOrigin,
  destination,
  destination2,
  origin2,
  setOrigin2,
  setDestination2,
  setDestination,
  transport,
  setTransport,
  transport2,
  setTransport2,
}) => {
  const [viewState, setViewState] = useState({
    longitude: -122.43,
    latitude: 37.78,
    zoom: 12,
    pitch: 30,
  });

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

  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.map}`}>
        <FilterCompare
          setIsCompare={setIsCompare}
          origin={origin}
          setOrigin={setOrigin}
          destination={destination}
          setDestination={setDestination}
        />
        <Map
          id="left-map"
          mapboxAccessToken={MAPBOX_TOKEN}
          initialViewState={{
            longitude: 106.80969,
            latitude: -6.20008,
            zoom: 12,
          }}
          style={{ width: 530, height: 800 }}
          mapStyle="mapbox://styles/mapbox/streets-v9"
        >
          <Source type="geojson" data={allData}>
            <Layer beforeId="waterway-label" {...dataLayer} />
            <Layer {...originLayer} filter={filterOrigin} />
            <Layer {...originPolygon} filter={filterOrigin} />
            <Layer {...filterLayer} filter={filterDestination} />
            <Layer {...filterPolygon} filter={filterDestination} />
          </Source>
        </Map>
      </div>
      <div className={`${styles.map}`}>
        <FilterCompare
          setIsCompare={setIsCompare}
          origin={origin2}
          setOrigin={setOrigin2}
          destination={destination2}
          setDestination={setDestination2}
        />
        <Map
          id="right-map"
          mapboxAccessToken={MAPBOX_TOKEN}
          initialViewState={{
            longitude: 106.80969,
            latitude: -6.20008,
            zoom: 12,
          }}
          style={{ width: 530, height: 800 }}
          mapStyle="mapbox://styles/mapbox/streets-v9"
        >
          <Source type="geojson" data={allData}>
            <Layer beforeId="waterway-label" {...dataLayer} />
            <Layer {...originLayer} filter={filterOrigin} />
            <Layer {...originPolygon} filter={filterOrigin} />
            <Layer {...filterLayer} filter={filterDestination} />
            <Layer {...filterPolygon} filter={filterDestination} />
          </Source>
        </Map>
      </div>
    </div>
  );
};

export default CompareMap;
