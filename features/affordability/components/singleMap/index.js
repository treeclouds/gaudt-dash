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
  highlightLayer,
  originLayer,
  originPolygon,
  label,
} from "./mapStyles";
import { AddAPhoto } from "@mui/icons-material";
import Legend from "../Legend";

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
  colorLayer,
  label,
}) => {
  const [location, setLocation] = useState({}); // index 0 = origin, index 1 = destination
  const [viewPort, setViewPort] = useState({
    longitude: 106.80969,
    latitude: -6.20008,
    zoom: 12,
  });

  const [summary, setSummary] = useState(null);
  const [layer, setLayer] = useState({});
  const [listColor, setListColor] = useState([]);
  const [listGrade, setListGrade] = useState([]);
  const [fillOriginStyle, setFillOriginStyle] = useState(originPolygon);
  const [fillDestinationStyle, setFillDestinationStyle] = useState(filterPolygon);

  const [hoverInfo, setHoverInfo] = useState({
    longitude: null,
    latitude: null,
    countyName: "",
  });

  function getColor(d) {
    return d > listGrade[7]
      ? listColor[7]
      : d > listGrade[6]
      ? listColor[6]
      : d > listGrade[5]
      ? listColor[5]
      : d > listGrade[4]
      ? listColor[4]
      : d > listGrade[3]
      ? listColor[3]
      : d > listGrade[2]
      ? listColor[2]
      : d > listGrade[1]
      ? listColor[1]
      : d > listGrade[0]
      ? listColor[0]
      : "#FFF";
  }

 
  useEffect(() => {
    console.log("ALL", allData)
    setLocation(allData);
    const values = [];
    const tempColor = colorLayer["transit cost"]["color"];
    const tempGrade = colorLayer["transit cost"]["grades"];
    // 
    setListColor(tempColor);
    setListGrade(tempGrade);
    for (let i = 0, len = tempColor.length; i < len; i++) {
      values.push(tempGrade[i]);
      values.push(tempColor[i]);
    }
    const temp = ["interpolate", ["linear"], ["get", "T driving"]];
    const styleLayer = {
      id: "data",
      type: "fill",
      source: "data",
      paint: {
        "fill-color": temp.concat(values),
        "fill-opacity": 0.5,
      },
    };
    console.log("STYLE LAYER", styleLayer)
    setLayer(styleLayer)
  }, [allData, colorLayer]);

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

  const selectedCounty = (hoverInfo && hoverInfo.OBJECTID) || "";
  const hoverHighlight = useMemo(
    () => ["in", "OBJECTID", selectedCounty],
    [selectedCounty]
  );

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
        item.properties["color"] = getColor(parseFloat(
          _fromOrigin[item.properties["WADMKD"]]["CO2e transit"]
        ))
      } else {
        item.properties["T driving"] = 0;
        item.properties["CO2e driving"] = 0;
        item.properties["CO2e transit"] = 0;
        item.properties["T ridehail"] = 0;
        item.properties["T transit"] = 0;
        item.properties["color"] = "#FFF";
      }
    });
    
    setLoading(false);
  }

  function updateStyleClick(_id, _color) {
    console.log("UPDATE", _id, _color)
    return {
      id: _id,
      type: "fill",
      source: "maine",
      layout: {},
      paint: {
        "fill-color": [
          "interpolate",
          ["linear"],
          ["get", "WADMKD"],
          1,
          _color,
        ],
      },
    }
  }

  const onClick = useCallback(
    (event) => {
      const feature = event.features && event.features[0];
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
          price: feature && feature.properties["T driving"]
        };
        const from_origin = JSON.parse(feature.properties.from_origin);
  
        if (origin) {
          if (destination) {
            setOrigin(temp);
            updateDataMap(from_origin);
            setFillOriginStyle(updateStyleClick("originStyle", feature.properties.color));
            setDestination(null);
            setSelectedData(null);
          } else {
            setDestination(temp);
            setSelectedData(feature.properties);
            setFillDestinationStyle(updateStyleClick("destinationStyle", feature.properties.color));
            console.log("SELECTED DATA", feature.properties);
            console.log(temp);
          }
        } else {
          setOrigin(temp);
          setFillOriginStyle(updateStyleClick("originStyle", feature.properties.color));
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
      OBJECTID: county && county.properties.OBJECTID,
      countyName: county && county.properties.WADMKD,
    });
  }, []);



  async function handleApplyFilter() {
    setLoading(true);
    console.log("ALL DATA APPLY", location, origin, destination);
    let temp1;
    let temp2;
    data["features"].forEach( async (res) => {
      if (res.properties.WADMKD === origin?.WADMKD) {
        temp1 = res.properties;
      }

      if (res.properties.WADMKD === destination?.WADMKD) {
        temp2 = res.properties;
      }
    });
  
    await updateDataMap(temp1.from_origin);
    // setOrigin({
    //   longitude: temp1.centroid.lng,
    //   latitude: temp1.centroid.lat,
    //   zoom: 12,
    //   WADMKD: temp1.WADMKD,
    // });
   
    // setDestination({
    //   longitude: temp2.centroid.lng,
    //   latitude: temp2.centroid.lat,
    //   zoom: 12,
    //   WADMKD: temp2.WADMKD,
    // });
    setLoading(false);
  }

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
        handleApply={handleApplyFilter}
      />
      <Map
        mapboxAccessToken={MAPBOX_TOKEN}
        initialViewState={viewPort}
        onClick={onClick}
        style={{ width: "100%", height: "100%" }}
        mapStyle="mapbox://styles/kyotokal/cljp9qpwa00s501r5abj72o76"
        interactiveLayerIds={["data"]}
        onMouseMove={onHover}
      >
        <Source type="geojson" data={location}>
          <Layer beforeId="waterway-label" {...layer} />
          <Layer beforeId="waterway-label" {...filterLayer} />
          <Layer {...highlightLayer} filter={hoverHighlight} />
          <Layer {...originLayer} filter={filterOrigin} />
          <Layer {...fillOriginStyle} filter={filterOrigin} />
          <Layer {...destinationLayer} filter={filterDestination} />
          <Layer {...fillDestinationStyle} filter={filterDestination} />
        </Source>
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
        {selectedCounty && (
          <Popup
            longitude={hoverInfo?.longitude}
            latitude={hoverInfo?.latitude}
            offset={[0, -10]}
            closeButton={false}
            className="county-info"
          >
            {hoverInfo.countyName}
          </Popup>
        )}
      </Map>
      <Legend label={label}/>
    </div>
  );
};

export default SingleMap;
