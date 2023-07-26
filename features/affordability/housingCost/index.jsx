import React, {
  useState,
  useRef,
  useCallback,
  useEffect,
  useMemo,
} from "react";
import { Container } from "./element";

import Geocoder from "react-map-gl-geocoder";
import "react-map-gl-geocoder/dist/mapbox-gl-geocoder.css";
import "mapbox-gl/dist/mapbox-gl.css";
import {
  FullscreenControl,
  Layer,
  Map,
  NavigationControl,
  Source,
} from "react-map-gl";
import { getDataAffordability } from "../../../api";
import { LoadingScreen } from "../../../components";
import { dataLayer } from "./mapStyle";

const MAPBOX_TOKEN =
  "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ";

const HousingCost = () => {
  const [loading, setLoading] = useState(true);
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
        const temp2 =  res.features[1];
        console.log("DATA TEST", temp, temp2);
        const result = {
          features: [res.features],
          type: "FeatureCollection"
        }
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

  const tempLayer = 
    {
      id: 'data',
      type: 'fill',
      paint: {
        'fill-color': {
          property: 'percentile',
          stops: [
            [0, '#3288bd'],
            [1, '#66c2a5'],
            [2, '#abdda4'],
            [3, '#e6f598'],
            [4, '#ffffbf'],
            [5, '#fee08b'],
            [6, '#fdae61'],
            [7, '#f46d43'],
            [8, '#d53e4f']
          ]
        },
        'fill-opacity': 0.8
      }
    }

  useEffect(() => {
    /* global fetch */
    getInitData();
  }, []);
  const onClick = useCallback(event => {
    const feature = event.features && event.features[0];
    console.log("Click", feature)
    if (feature) {
      window.alert(`Clicked layer ${feature.layer.id}`); // eslint-disable-line no-alert
    }
  }, []);
  if (loading) {
    return <LoadingScreen />;
  } else {
    return (
      <Container>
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
          interactiveLayerIds={['data']}
          
        >
          <Source type="geojson" data={data}>
            <Layer {...dataLayer} />
          </Source>
        </Map>
      </Container>
    );
  }
};

export default HousingCost;
