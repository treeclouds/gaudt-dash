import React, { useState, useCallback, useEffect, useMemo } from "react";
import { Container, HalfMap, SplitContainer, SummaryContent } from "./element";
// import "react-map-gl-geocoder/dist/mapbox-gl-geocoder.css";
import "mapbox-gl/dist/mapbox-gl.css";

import { dataLayer, filterLayer, filterPolygon } from "./mapStyles";
import { Layer, Map, Marker, Source, useMap } from "react-map-gl";
import { getDataAffordability } from "../../../api";
import { LoadingScreen } from "../../../components";
import { TitleOption } from "../../../components/TitleOption";
import SingleCard from "../components/SingleCard";
import { formatCurrency } from "../../../utils/formatter";
import MultiCard from "../components/MultiCard";
import Image from "next/image";
import Legend from "../components/Legend";
import SearchControlMap from "../components/SearchControlMap";
// import { dataLayer } from "./mapStyle";

const MAPBOX_TOKEN =
  "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ";

const HousingCost = () => {
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState(null);
  const [allData, setAllData] = useState(null);
  const [features, setFeatures] = useState(null);
  const [layer, setLayer] = useState(null);
  const [dataLocation, setDataLocation] = useState(null);
  const [temp, setTemp] = useState(null);

  const [viewPort, setViewPort] = useState({
    longitude: 106.80969,
    latitude: -6.20008,
    zoom: 12,
  });

  async function getInitData() {
    await getDataAffordability()
      .then((res) => {
        delete res.crs;
        const result = {
          features: res.features,
          type: "FeatureCollection",
        };
        let tempFeature = [];
        setAllData(result);
        res.features.forEach((item) => {
          tempFeature.push(item.properties)
        })
        setFeatures(tempFeature);
        const unique = [...new Set(tempFeature.map(item => item.H))];
        setLayer(unique);
        const uniqueData = [...new Set(tempFeature.map(item => item.WADMKD))];
        setDataLocation(uniqueData);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Could not load data", err);
        setLoading(false);
      });
  }

  const data = useMemo(() => {
    return allData;
  }, [allData]);

  const onHover = useCallback((event) => {
    const {
      features,
      point: { x, y },
    } = event;
    console.log("FEATURES", features);
  }, []);

  useEffect(() => {
    /* global fetch */
    getInitData();
  }, []);

  const onClick = useCallback((event) => {
    const feature = event.features && event.features[0];
    const clickedLatitude = event.lngLat.lat;
    const clickedLongitude = event.lngLat.lng;
    if (feature) {
      setViewPort({
        ...viewPort,
        longitude: clickedLongitude,
        latitude: clickedLatitude,
      });
  
      setTemp({
        ...viewPort,
        longitude: clickedLongitude,
        latitude: clickedLatitude,
        WADMKD: feature && feature.properties.WADMKD,
      });
      setSummary(feature);
    }
    
  }, []);

  const selectedCounty = (temp && temp.WADMKD) || '';
  const filter = useMemo(() => ['in', 'WADMKD', selectedCounty], [selectedCounty]);
  // function handleClick (event) {
  //   const feature = event.features && event.features[0];
  //   console.log("FEATURE", feature)
  // }

  function NavigateButton() {
    const { current: map } = useMap();
    console.log("SUMMARY DATA ", summary.properties.OBJECTID);
    const onClick = () => {
      map.setFeatureState(
        {
          source: "data",
          id: summary.properties.OBJECTID,
        },
        {
          clicked: true,
        }
      );
    };
    return <button onClick={onClick}>Go</button>;
  }

  if (loading) {
    return <LoadingScreen />;
  } else {
    return (
      <Container>
        {summary ? (
          <SplitContainer>
            <HalfMap>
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
                  <Layer beforeId="waterway-label" {...filterLayer} filter={filter} />
                  <Layer beforeId="waterway-label" {...filterPolygon} filter={filter} />
                </Source>
                {/* <NavigateButton /> */}
                <Marker
                  longitude={viewPort.longitude}
                  latitude={viewPort.latitude}
                >
                  <div style={{ fontSize: "24px" }}>
                    <Image
                      alt="/icons/dotsMap.svg"
                      src="/icons/dotsMap.svg"
                      width={44}
                      height={44}
                    />
                  </div>
                </Marker>
              </Map>
            </HalfMap>
            <SummaryContent>
              <TitleOption
                title={summary.properties.WADMKD}
                handleClick={() => {}}
              />
              <SingleCard
                border={true}
                title={"Median Income"}
                color={"#625ADF"}
                value={formatCurrency(summary.properties.income)}
                param="Month"
                iconURL="/icons/chartMedian.svg"
              />
              <MultiCard color={"#625ADF"} data={summary.properties} />
            </SummaryContent>
          </SplitContainer>
        ) : (
          <Map
            mapboxAccessToken={MAPBOX_TOKEN}
            initialViewState={viewPort}
            onClick={onClick}
            style={{ width: "100%", height: "100%" }}
            mapStyle="mapbox://styles/mapbox/streets-v9"
            interactiveLayerIds={["data"]}
            generateId={true}
            // onMouseMove={onHover}
          >
            <Source type="geojson" data={allData}>
              <Layer beforeId="waterway-label" {...dataLayer} />
            </Source>
          </Map>
        )}
        <Legend label={"Housing Cost"}/>
        <SearchControlMap data={dataLocation}/>
      </Container>
    );
  }
};

export default HousingCost;
