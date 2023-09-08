// import fetch from "node-fetch";
import React, { use, useEffect } from 'react';
import DeckGL from '@deck.gl/react';
import {ArcLayer, LineLayer, ScatterplotLayer } from '@deck.gl/layers';
import { Map } from 'react-map-gl';
import { useState } from 'react';
import { Box, ComponentBox, Container, Divider, Filter, FilterComponent } from './element';
import Papa from "papaparse";
import { DropDown } from "../../inputs/dropdown";
import Image from "next/image";
const MAPBOX_ACCESS_TOKEN = 'pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ';
const MALE_COLOR = [0, 128, 255];
const FEMALE_COLOR = [255, 0, 128];
const DATA_URL =
  'https://raw.githubusercontent.com/visgl/deck.gl-data/master/examples/scatterplot/manhattan.json';
// Viewport settings
const INITIAL_VIEW_STATE = {
  longitude: 106.80969,
  latitude: -6.20008,

  zoom: 11,
  maxZoom: 16,
  pitch: 0,
  bearing: 0
};

// Data to be used by the LineLayer
const load = ({setGetJson,setGetJsonBackup, filter, setListFilter,setListTime,setTime1,setTime2})=>{

  Papa.parse(
    "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/pmvt_data/202303_March_OD_count_by+15min.csv",
    {
      header: true,
      download: true,
      complete: (result) => {
        // setGetJson(result.data.filter(d=>d.D_lon!==""||d.D_lat!=="")||d.O_lon!==""||d.O_lat!=="");
        setGetJsonBackup(result.data)
        setGetJson(result.data.filter(d=>d.D_lat!=="").filter(d=>d.O_lat!=="").filter(d=>d.D_lon!=="").filter(d=>d.O_lon!=="").filter(d=>d.D_WADMKD
          ===filter));
        function onlyUnique(value, index, array) {
          return array.indexOf(value) === index;
        }
        const data = result.data.map(a => a.Time).filter(onlyUnique).sort()
        if (data) {
          const twoDimensionalArray = [];
          for (let i = 0; i < data.length; i += 5) {
            twoDimensionalArray.push(data.slice(i, i + 5));
          }
          setListTime(twoDimensionalArray)
          setTime1(twoDimensionalArray[0][0])
          setTime2(twoDimensionalArray[twoDimensionalArray.length-1][twoDimensionalArray[twoDimensionalArray.length-1].length-1])
    }

        const listFilter = result.data.map(a => a.D_WADMKD)
        
        setListFilter(listFilter.filter(onlyUnique).sort())


      }
    }
  );
};

const InterventionOpportunity = ({  data = DATA_URL
  ,
  maleColor = MALE_COLOR,
  femaleColor = FEMALE_COLOR}) => {
  const [selectedWeekly, setSelectedWeekly] = useState();
  const [radius, setRadius] = useState(10);
  const [ getJson, setGetJson ] = useState();
  const [ getJsonBackup, setGetJsonBackup ] = useState();
  const [ filter,setFilter] = useState("");
  const [ listFilter,setListFilter] = useState();
  const [listTime, setListTime] = useState();
  
  const [zoom, setZoom] = useState(12.5)
  const [source, setSource] = useState({})
  const [lngLat, setlngLat] = useState({
    lng: 106.80969,
    lat: -6.20008,
  })
  //timedropdown-component
  const [display,setDisplay] =useState(false)
  const [time1,setTime1] = useState()
  const [time2,setTime2] = useState()

  const layers = [
    new ScatterplotLayer({
      id: 'Destination',
      data: getJson?getJson:[],
      filled: true,
      getPosition: d => [parseFloat(d.D_lon),parseFloat(d.D_lat)  ],
      getRadius: d => Math.pow(2, radius),
      getFillColor: [255, 200, 0]
    }),
    new ScatterplotLayer({
      id: 'Origin',
      data: getJson?getJson:[],
      filled: true,
      getPosition: d => [parseFloat(d.O_lon),parseFloat(d.O_lat)  ],
      getRadius: d => Math.pow(2, radius),
      getFillColor: [255, 200, 0]
    }),
    
    new LineLayer({
      id: 'line-layer',
      data:getJson?getJson:[],
      pickable:true,
      getWidth: 1,
      getSourcePosition: d => [parseFloat(d.O_lon),parseFloat(d.O_lat) ],
      getTargetPosition: d => [parseFloat(d.D_lon),parseFloat(d.D_lat) ],
      // getFillColor: [255, 200, 0]

    })
    
  ]

  useEffect(() => {
    if (!getJsonBackup) {
      load({ setGetJson, setGetJsonBackup, filter, setListFilter,setListTime,setTime1,setTime2 })
    } else {
if (time1<=time2) {
  setGetJson(getJsonBackup.filter(d=>d.D_lat!=="").filter(d=>d.O_lat!=="").filter(d=>d.D_lon!=="").filter(d=>d.O_lon!=="").filter(d=>d.D_WADMKD
    === filter).filter(d=>d.Time<=time2).filter(d=>d.Time>=time1))
} else {
  setGetJson(getJsonBackup.filter(d=>d.D_lat!=="").filter(d=>d.O_lat!=="").filter(d=>d.D_lon!=="").filter(d=>d.O_lon!=="").filter(d=>d.D_WADMKD
    === filter).filter(d=>d.Time>=time2).filter(d=>d.Time<=time1))
}
    
    }



  }, [filter,time1,time2])
  

  
  return (
    <Container>
      <div style={{height:"90vh"}}>
      <iframe src="https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/pmvt_data/kepler_Heatmap.html" width="100%" height="100%"></iframe>
      </div>
      {/* <FilterComponent>
        <Filter>
          <div className="t14-medium">Layer</div>
          <Box width={"280px"}>
            <DropDown
              name={filter}
              items={listFilter}
              setValue={setFilter}
              />
          </Box>
          <div  style={{position:"relative"}}>
            <ComponentBox height={"48px"} style={{ cursor: "pointer", padding: 20 ,justifyContent:"space-between"}} onClick={() => setDisplay(!display)}>
              <div>
              {time1<time2?<>{time1} - {time2}</>:<>{time2} - {time1}</>}
              </div>
              <Image src={"/icons/clock_1.svg"} alt="/icons/clock_1.svg" width={20} height={20}/>
            </ComponentBox>
          <div style={{display:display?"block":"none",position:"absolute", top:50,zIndex:10000}}>
              <ComponentBox height={"100%"}>
                <table style={{ width: "100%" }}>
                  {listTime ? listTime.map((a, i) => <tr key={i}>{a.map((b, j) => <th onClick={() => {
                    if (time1===undefined) {
                      setTime1(b)
                    } else if (time1!==undefined & time2===undefined) {
                      setTime2(b)
                      setDisplay(false)
                    } else {
                      setTime1(b)
                      setTime2()
                    }
                  }} key={`th ${j}`} style={{padding:5 ,cursor:"pointer"}}>{b}</th>)}</tr>):<></>}

               
                </table>
              </ComponentBox>
          </div>
            
          </div>
        </Filter>
      </FilterComponent>
      <div style={{ height: '830px', width: '100vw', position: 'relative' }}>
        <DeckGL
          onViewStateChange={({a})=>console.log({a})}
    layers={layers} initialViewState={INITIAL_VIEW_STATE} controller={true}
    >
          <Map
            onZoom={(a) => {
              setZoom(a.viewState.zoom.toFixed(2))
            }}
          mapStyle="mapbox://styles/kyotokal/cljp4269t00r101o48q17er71"
            mapboxAccessToken={MAPBOX_ACCESS_TOKEN} >
                    <div
          style={{
            position: "absolute",
            bottom: 30+226,
            right: "1.5vw",
            backgroundColor: "white",
            padding: 5,
            paddingLeft: 10,
            paddingRight: 10,
            borderRadius: 10,
            width: 226,
          }}
        >
          <div
            className="d-flex justify-content-between fw-bolder"
            style={{ fontSize: 8 }}
          >
            <div>Zoom: {zoom}</div>
            <div>
              Lat, Long: {lngLat.lat.toFixed(5)}, {lngLat.lng.toFixed(5)}
            </div>
          </div>
        </div>
            </Map>
        </DeckGL>
            <LegendMap />
            <TimeFrame/>
          </div> */}
    </Container>
  );
};

export default InterventionOpportunity;


function LegendMap() {
  return (
    <div
      style={{
        borderRadius: 6,
        position: "absolute",
        bottom: 30+226,
        left: 30,
        backgroundColor: "white",
        height: 60,
        width: 228,
        padding: 20,
        paddingTop: 0,
      }}
    >
      <div className="d-flex mt-3 justify-content-center">
        <div>
          <div
            style={{
              width: 20,
              height: 14,
              backgroundColor: "#377D61",
            }}
          />
          <TextInput fontSize={12} value={0} />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 20,
              height: 14,
              backgroundColor: "#69A443",
            }}
          />
          <TextInput fontSize={12} value={2} />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 20,
              height: 14,
              backgroundColor: "#8CB73D",
            }}
          />
          <TextInput fontSize={12} value={4} />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 20,
              height: 14,
              backgroundColor: "#B1CB40",
            }}
          />
          <TextInput fontSize={12} value={6} />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 20,
              height: 14,
              backgroundColor: "#F8ED33",
            }}
          />
          <TextInput fontSize={12} value={8} />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 20,
              height: 14,
              backgroundColor: "#F8CD1C",
            }}
          />
          <TextInput fontSize={12} value={10} />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 20,
              height: 14,
              backgroundColor: "#F39E1D",
            }}
          />
          <TextInput fontSize={12} value={12} />
        </div>
        <div style={{ marginLeft: 3 }}>
          <div
            style={{
              width: 20,
              height: 14,
              backgroundColor: "#B9481C",
            }}
          />
          <TextInput fontSize={12} value={">14"} />
        </div>
      </div>
    </div>
  )
}

function TextInput({ fontSize, value }) {
  return (
    <span
      style={{
        fontSize: fontSize,
      }}
    >
      {value}
    </span>
  )
}

function TimeFrame() {
  return (
    <div style={{
      zIndex:10000,
      backgroundColor: "white",
      position: "absolute",
      bottom: 0,
      left: 0,
      padding:15,
      height: "226px",
      width: "100%"
    }}>
      <div style={{ position: "relative" }}>
        <div style={{position:"absolute"}}>
          Time Frame
        </div>  
      </div>

    </div>
  )
}