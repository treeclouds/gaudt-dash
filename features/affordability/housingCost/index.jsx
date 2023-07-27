import React, { useState, useCallback, useEffect, useMemo } from "react";
import { Container, HalfMap, SplitContainer, SummaryContent } from "./element";
import "react-map-gl-geocoder/dist/mapbox-gl-geocoder.css";
import "mapbox-gl/dist/mapbox-gl.css";

import { dataLayer } from "./mapStyles";
import { Layer, Map, Source } from "react-map-gl";
import { getDataAffordability } from "../../../api";
import { LoadingScreen } from "../../../components";
import { TitleOption } from "../../../components/TitleOption";
import SingleCard from "../components/SingleCard";
import { formatCurrency } from "../../../utils/formatter";
// import { dataLayer } from "./mapStyle";

const MAPBOX_TOKEN =
  "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ";

const HousingCost = () => {
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState(null);
  const [allData, setAllData] = useState(null);

  const [zoom, setZoom] = useState(10);
  const [lngLat, setlngLat] = useState({
    lng: 106.80969,
    lat: -6.20008,
  });

  async function getInitData() {
    await getDataAffordability()
      .then((res) => {
        delete res.crs;

        const temp = res.features[0];
        const temp2 = res.features[1];
        console.log("DATA TEST", temp, temp2);
        const result = {
          features: res.features,
          type: "FeatureCollection",
        };
        setAllData(result);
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
    console.log("Click", feature);
    setSummary(feature);
  }, []);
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
                initialViewState={{
                  longitude: lngLat.lng,
                  latitude: lngLat.lat,
                  zoom: zoom,
                }}
                onClick={onClick}
                style={{ width: "100%", height: "100%" }}
                mapStyle="mapbox://styles/mapbox/streets-v9"
                interactiveLayerIds={["data"]}
                // onMouseMove={onHover}
              >
                <Source type="geojson" data={allData}>
                  <Layer {...dataLayer} />
                </Source>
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
                value={formatCurrency(summary.properties.H)}
                param="Month"
                iconURL="/icons/chartMedian.svg"
              />
            </SummaryContent>
          </SplitContainer>
        ) : (
          <Map
            mapboxAccessToken={MAPBOX_TOKEN}
            initialViewState={{
              longitude: lngLat.lng,
              latitude: lngLat.lat,
              zoom: zoom,
            }}
            onClick={onClick}
            style={{ width: "100%", height: "100%" }}
            mapStyle="mapbox://styles/mapbox/streets-v9"
            interactiveLayerIds={["data"]}
            // onMouseMove={onHover}
          >
            <Source type="geojson" data={allData}>
              <Layer {...dataLayer} />
            </Source>
          </Map>
        )}
      </Container>
    );
  }
};

export default HousingCost;
