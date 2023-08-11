import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import FilterComponent from "../filterAffordability";
import styles from "./singleMap.module.css";
import { Layer, Map, Marker, Source } from "react-map-gl";
import Image from "next/image";
import {
  commonLayer,
  dataLayer,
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
}) => {
  const [location, setLocation] = useState({}); // index 0 = origin, index 1 = destination
  const [viewPort, setViewPort] = useState({
    longitude: 106.80969,
    latitude: -6.20008,
    zoom: 12,
  });

  const [summary, setSummary] = useState(null);
  const [layer, setLayer] = useState({});
  const [switchTemp, setSwitchTemp] = useState(false);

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
    console.log("ALL DATA", allData);
    // const dataLayer = {
    //   id: "data",
    //   type: "fill",
    //   source: "data", // reference the data source
    //   layout: {},
    //   paint: {
    //     "fill-color": "#98A2B3", // blue color fill
    //     "fill-opacity": 0.5,
    //   },
    // };
    const temp = allData
    let test = 10;
    temp.features.forEach((item) => {
      // console.log("FROM ORIGIN", _fromOrigin[item.properties["WADMKD"]])
      // console.log("T DRIVIN => ",  item.properties["WADMKD"])
      item.properties["H"] = 
      test = test + 10
      
    })
    setLocation(temp);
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
  ``;
  const filterDestination = useMemo(
    () => ["in", "OBJECTID", selectedDestination],
    [selectedDestination]
  );

  const mapRef = useRef();
  const onMapLoad = useCallback(() => {}, []);

  const data = useMemo(() => {
    return allData;
  }, [allData]);

  function updateDataMap(_fromOrigin) {
    let test = 1
    location.features.forEach((item) => {
      // console.log("FROM ORIGIN", _fromOrigin[item.properties["WADMKD"]])
      // console.log("T DRIVIN => ",  item.properties["WADMKD"])
      item.properties["H"] = test
      test = test + 10
      if (_fromOrigin[item.properties["WADMKD"]]) {
        item.properties["T driving"] = _fromOrigin[item.properties["WADMKD"]]["T driving"]
      } else {
        item.properties["T driving"] = 0;
      }
    })
    console.log("ITEM", location)
  }
  const onClick = useCallback(
    (event) => {
      setLayer(dataLayer)
      // setSwitchTemp(!switchTemp)
      // if (switchTemp){
      //   setLayer(dataLayer)
      // } else {
      //   const hehe = {
      //     id: "data",
      //     type: "fill",
      //     source: "data", // reference the data source
      //     layout: {},
      //     paint: {
      //       "fill-color": "#98A2B3", // blue color fill
      //       "fill-opacity": 0.5,
      //     },
      //   };
      //   setLayer(hehe)
      // }
      
      const feature = event.features && event.features[0];
      console.log("aAAA", feature)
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
        updateDataMap(from_origin);
        // console.log("Coordinate", from_origin);
        // console.log("TEMP", feature.properties.from_origin);
        if (origin) {
          if (destination) {
            setOrigin(temp);
            setDestination(null);
          } else {
            setDestination(temp);
            console.log(temp);
          }
        } else {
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
        <Source type="geojson" data={location}>
          <Layer beforeId="waterway-label" {...layer} />
          <Layer  beforeId="waterway-label" {...filterLayer} />
          {/* <Layer {...originLayer} filter={filterOrigin} /> */}
          <Layer {...originPolygon} filter={filterOrigin} />
          {/* <Layer {...filterLayer} filter={filterDestination} /> */}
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
      </Map>
    </div>
  );
};

export default SingleMap;
