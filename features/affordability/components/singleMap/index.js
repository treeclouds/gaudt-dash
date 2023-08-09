import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import FilterComponent from "../filterAffordability";
import styles from "./singleMap.module.css";
import { Layer, Map, Marker, Popup, Source } from "react-map-gl";
import Image from "next/image";
import {
  commonLayer,
  dataLayer,
  destinationLayer,
  filterLayer,
  filterPolygon,
  originLayer,
  originPolygon,
} from "./mapStyles";
import { AddAPhoto } from "@mui/icons-material";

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
  setLoading,
  setSelectedData,
}) => {
  const [location, setLocation] = useState({}); // index 0 = origin, index 1 = destination
  const [viewPort, setViewPort] = useState({
    longitude: 106.80969,
    latitude: -6.20008,
    zoom: 12,
  });

  const [summary, setSummary] = useState(null);
  const [layer, setLayer] = useState({});
  const [hoverInfo, setHoverInfo] = useState({
    longitude: null,
    latitude:  null,
    countyName: ""
  });

  function getColor(d) {
    return d > 23000
      ? "#800026"
      : d > 19000
      ? "#BD0026"
      : d > 16000
      ? "#E31A1C"
      : d > 13000
      ? "#FC4E2A"
      : d > 10000
      ? "#FD8D3C"
      : d > 5000
      ? "#FEB24C"
      : d > 3000
      ? "#FED976"
      : "#FFEDA0";
  }

  function styleLayer(feature) {
    return {
      weight: 1,
      opacity: 1,
      //color: 'white',
      color: "#666" /* #666 - dark grey */,
      dashArray: "3",
      fillOpacity: 0.7,
      fillColor: getColor(feature.properties["T driving"]),
    };
  }
  useEffect(() => {
    setLocation(allData);
    setLayer(dataLayer);
  }, [allData]);

  // const [origin, setOrigin] = useState(null);
  // const [destination, setDestination] = useState(null);
  const selectedOrigin = (origin && origin.OBJECTID) || "";
  const selectedDestination = (destination && destination.OBJECTID) || "";

  const filterOrigin = useMemo(
    () => ["in", "OBJECTID", selectedOrigin],
    [selectedOrigin]
  );
  const filterDestination = useMemo(
    () => ["in", "OBJECTID", selectedDestination],
    [selectedDestination]
  );

  const mapRef = useRef();
  const onMapLoad = useCallback(() => {}, []);
  const selectedCounty = (hoverInfo && hoverInfo.countyName) || "";
  const data = useMemo(() => {
    return allData;
  }, [allData]);

  async function updateDataMap(_fromOrigin) {
    setLoading(true);
    await data.features.forEach((item) => {
      if (_fromOrigin[item.properties["WADMKD"]]) {
        item.properties["T driving"] = parseFloat(
          _fromOrigin[item.properties["WADMKD"]]["T driving"]
        );
        item.properties["CO2e driving"] = parseFloat(
          _fromOrigin[item.properties["WADMKD"]]["CO2e driving"]
        );
        item.properties["CO2e transit"] = parseFloat(
          _fromOrigin[item.properties["WADMKD"]]["CO2e transit"]
        );
        item.properties["T ridehail"] = parseFloat(
          _fromOrigin[item.properties["WADMKD"]]["T ridehail"]
        );
        item.properties["T transit"] = parseFloat(
          _fromOrigin[item.properties["WADMKD"]]["T transit"]
        );
      } else {
        item.properties["T driving"] = 0;
        item.properties["CO2e driving"] = 0;
        item.properties["CO2e transit"] = 0;
        item.properties["T ridehail"] = 0;
        item.properties["T transit"] = 0;
      }
    });
    setLayer(dataLayer);
    setLoading(false);
    console.log("ITEM", location);
  }

  const onClick = useCallback(
    (event) => {
      const feature = event.features && event.features[0];
      console.log("Feature", feature);
      if (feature) {
        const coordinate = JSON.parse(feature.properties.centroid);
        setViewPort({
          ...viewPort,
          longitude: coordinate.lng,
          latitude: coordinate.lat,
        });
        const temp = {
          ...viewPort,
          longitude: coordinate.lng,
          latitude: coordinate.lat,
          OBJECTID: feature && feature.properties.OBJECTID,
          WADMKD: feature && feature.properties.WADMKD,
        };
        const from_origin = JSON.parse(feature.properties.from_origin);
        if (origin) {
          if (destination) {
            setOrigin(temp);
            updateDataMap(from_origin);
            setDestination(null);
            setSelectedData(null);
          } else {
            setDestination(temp);
            setSelectedData(feature.properties);
            console.log("SELECTED DATA", feature.properties);
            console.log(temp);
          }
        } else {
          setOrigin(temp);
          updateDataMap(from_origin);
        }
        setSummary(feature);
      }
    },
    [origin, destination, viewPort]
  );

  const onHover = useCallback((event) => {
    const county = event.features && event.features[0];
    setHoverInfo({
      longitude: event.lngLat.lng,
      latitude: event.lngLat.lat,
      countyName: county && county.properties.WADMKD
    });
  }, []);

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
        onMouseMove={onHover}
      >
        <Source type="geojson" data={location}>
          <Layer beforeId="waterway-label" {...layer} />
          <Layer beforeId="waterway-label" {...filterLayer} />
          <Layer {...originLayer} filter={filterOrigin} />
          <Layer {...originPolygon} filter={filterOrigin} />
          <Layer {...destinationLayer} filter={filterDestination} />
          <Layer {...filterPolygon} filter={filterDestination} />
        </Source>
        {/* <Source type="geojson" data={allData}>
          <Layer beforeId="waterway-label" {...dataLayer} />
          <Layer {...originLayer} filter={filterOrigin} />
          <Layer {...originPolygon} filter={filterOrigin} />
          <Layer {...filterLayer} filter={filterDestination} />
          <Layer {...filterPolygon} filter={filterDestination} />
        </Source> */}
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
        <Popup
          longitude={hoverInfo?.longitude}
          latitude={hoverInfo?.latitude}
          offset={[0, -10]}
          closeButton={false}
          className="county-info"
        >
          {selectedCounty}
        </Popup>
      </Map>
    </div>
  );
};

export default SingleMap;
