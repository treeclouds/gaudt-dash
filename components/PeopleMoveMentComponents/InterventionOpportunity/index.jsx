import fetch from "node-fetch";
import React, { use, useEffect } from 'react';
import DeckGL from '@deck.gl/react';
import {ArcLayer, LineLayer, ScatterplotLayer } from '@deck.gl/layers';
import { Map } from 'react-map-gl';
import { useState } from 'react';
import { Container } from './element';
import Papa from "papaparse";
const MAPBOX_ACCESS_TOKEN = 'pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ';
const MALE_COLOR = [0, 128, 255];
const FEMALE_COLOR = [255, 0, 128];
const DATA_URL =
  'https://raw.githubusercontent.com/visgl/deck.gl-data/master/examples/scatterplot/manhattan.json';
// Viewport settings
const INITIAL_VIEW_STATE = {
  longitude: 106.804429,
  latitude: -6.595453,

  zoom: 11,
  maxZoom: 16,
  pitch: 0,
  bearing: 0
};

// Data to be used by the LineLayer
const load = ({setGetJson})=>{

  Papa.parse(
    "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/pmvt_data/202303_March_OD_count_by+15min.csv",
    {
      header: true,
      download: true,
      complete: (result) => {
        // setGetJson(result.data.filter(d=>d.D_lon!==""||d.D_lat!=="")||d.O_lon!==""||d.O_lat!=="");
        setGetJson(result.data.filter(d=>d.D_lat!=="").filter(d=>d.O_lat!==""));
        // console.log("tes",result.data.filter(d=>d.D_lat!==""));
        // console.log(result.data)
      }
    }
  );
};

const InterventionOpportunity = ({  data = DATA_URL
  ,
  maleColor = MALE_COLOR,
  femaleColor = FEMALE_COLOR}) => {
  const [selectedWeekly, setSelectedWeekly] = useState();
  const [cluster, setCluster] = useState("Cluster 1");
  const [radius, setRadius] = useState(10);
  const [ getJson, setGetJson ] = useState();
  const layers = [
    new ScatterplotLayer({
      id: 'bart-stations',
      data: getJson?getJson:[],
      filled: true,
      getPosition: d => [parseFloat(d.D_lon),parseFloat(d.D_lat)  ],
      getRadius: d => Math.pow(2, radius),
      getFillColor: [255, 200, 0]
    }),
    
    new ArcLayer({
      id: 'arc-layer',
      data:getJson?getJson:[],
      pickable:true,
      getWidth: 1,
      getSourcePosition: d => [parseFloat(d.O_lon),parseFloat(d.O_lat) ],
      getTargetPosition: d => [parseFloat(d.D_lon),parseFloat(d.D_lat) ],
      // getFillColor: [255, 200, 0]

    })
    
  ]

  useEffect(() => {
    load({ setGetJson })
  }, [])
  

  
  return (
    <Container>
      <div style={{ height: '100vh', width: '100vw', position: 'relative' }}>
        <DeckGL
    layers={layers} initialViewState={INITIAL_VIEW_STATE} controller={true}
    >
        <Map
          mapStyle="mapbox://styles/kyotokal/cljp4269t00r101o48q17er71"
            mapboxAccessToken={MAPBOX_ACCESS_TOKEN} ></Map>
          {/* <div style={{ position: "absolute", top: 0, left: 0, width:100, backgroundColor:"red", zIndex:1000 }} onClick={() => setRadius(radius<30?radius + 1:10)}> <div>
            <button onClick={ ()=>load({setGetJson}) }>load</button>
            
        </div>tes {radius}</div> */}
    </DeckGL>
          </div>
    </Container>
  );
};

export default InterventionOpportunity;
