// import fetch from "node-fetch";
import React, { useEffect } from "react"
import { LineLayer, ScatterplotLayer } from "@deck.gl/layers"
import { useState } from "react"
import { 
  Container,
  Filter,
  FilterComponent
} from "./element"
import Papa from "papaparse"
import { DropDown } from "../../inputs/dropdown"

import { getInterventionFuntion, getIntervetionList } from "../../../api/saga"

const MAPBOX_ACCESS_TOKEN =
  "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ"
const MALE_COLOR = [0, 128, 255]
const FEMALE_COLOR = [255, 0, 128]
const DATA_URL =
  "https://raw.githubusercontent.com/visgl/deck.gl-data/master/examples/scatterplot/manhattan.json"
// Viewport settings

const INITIAL_VIEW_STATE = {
  longitude: 106.80969,
  latitude: -6.20008,

  zoom: 11,
  maxZoom: 16,
  pitch: 0,
  bearing: 0,
}

// Data to be used by the LineLayer
const load = ({
  setGetJson,
  setGetJsonBackup,
  filter,
  setListFilter,
  setListTime,
  setTime1,
  setTime2,
}) => {
  Papa.parse(
    "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/pmvt_data/202303_March_OD_count_by+15min.csv",
    {
      header: true,
      download: true,
      complete: (result) => {
        // setGetJson(result.data.filter(d=>d.D_lon!==""||d.D_lat!=="")||d.O_lon!==""||d.O_lat!=="");
        setGetJsonBackup(result.data)
        setGetJson(
          result.data
            .filter((d) => d.D_lat !== "")
            .filter((d) => d.O_lat !== "")
            .filter((d) => d.D_lon !== "")
            .filter((d) => d.O_lon !== "")
            .filter((d) => d.D_WADMKD === filter)
        )
        function onlyUnique(value, index, array) {
          return array.indexOf(value) === index
        }
        const data = result.data
          .map((a) => a.Time)
          .filter(onlyUnique)
          .sort()
        if (data) {
          const twoDimensionalArray = []
          for (let i = 0; i < data.length; i += 5) {
            twoDimensionalArray.push(data.slice(i, i + 5))
          }
          setListTime(twoDimensionalArray)
          setTime1(twoDimensionalArray[0][0])
          setTime2(
            twoDimensionalArray[twoDimensionalArray.length - 1][
              twoDimensionalArray[twoDimensionalArray.length - 1].length - 1
            ]
          )
        }

        const listFilter = result.data.map((a) => a.D_WADMKD)

        setListFilter(listFilter.filter(onlyUnique).sort())
      },
    }
  )
}

const InterventionOpportunity2 = ({
  data = DATA_URL,
  maleColor = MALE_COLOR,
  femaleColor = FEMALE_COLOR,
  setIndex,
}) => {
  const [selectedWeekly, setSelectedWeekly] = useState()
  const [radius, setRadius] = useState(10)
  const [getJson, setGetJson] = useState()
  const [getJsonBackup, setGetJsonBackup] = useState()
  const [filter, setFilter] = useState("")
  const [listFilter, setListFilter] = useState()
  const [listTime, setListTime] = useState()

  const [dataIntervention, setDataIntervention] = useState(null)
  const [interventionList, setInterventionList] = useState(null)

  const [zoom, setZoom] = useState(12.5)
  const [source, setSource] = useState({})
  const [lngLat, setlngLat] = useState({
    lng: 106.80969,
    lat: -6.20008,
  })
  //timedropdown-component
  const [display, setDisplay] = useState(false)
  const [time1, setTime1] = useState()
  const [time2, setTime2] = useState()
  const DUMMY_URL = "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/pmvt_data/kepler_OD+line.html"

  const [graphicMap, setGraphicMap] = useState("");

  const layers = [
    new ScatterplotLayer({
      id: "Destination",
      data: getJson ? getJson : [],
      filled: true,
      getPosition: (d) => [parseFloat(d.D_lon), parseFloat(d.D_lat)],
      getRadius: (d) => Math.pow(2, radius),
      getFillColor: [255, 200, 0],
    }),
    new ScatterplotLayer({
      id: "Origin",
      data: getJson ? getJson : [],
      filled: true,
      getPosition: (d) => [parseFloat(d.O_lon), parseFloat(d.O_lat)],
      getRadius: (d) => Math.pow(2, radius),
      getFillColor: [255, 200, 0],
    }),

    new LineLayer({
      id: "line-layer",
      data: getJson ? getJson : [],
      pickable: true,
      getWidth: 1,
      getSourcePosition: (d) => [parseFloat(d.O_lon), parseFloat(d.O_lat)],
      getTargetPosition: (d) => [parseFloat(d.D_lon), parseFloat(d.D_lat)],
      // getFillColor: [255, 200, 0]
    }),
  ]

  useEffect(() => {
    if (!getJsonBackup) {
      load({
        setGetJson,
        setGetJsonBackup,
        filter,
        setListFilter,
        setListTime,
        setTime1,
        setTime2,
      })
    } else {
      if (time1 <= time2) {
        setGetJson(
          getJsonBackup
            .filter((d) => d.D_lat !== "")
            .filter((d) => d.O_lat !== "")
            .filter((d) => d.D_lon !== "")
            .filter((d) => d.O_lon !== "")
            .filter((d) => d.D_WADMKD === filter)
            .filter((d) => d.Time <= time2)
            .filter((d) => d.Time >= time1)
        )
      } else {
        setGetJson(
          getJsonBackup
            .filter((d) => d.D_lat !== "")
            .filter((d) => d.O_lat !== "")
            .filter((d) => d.D_lon !== "")
            .filter((d) => d.O_lon !== "")
            .filter((d) => d.D_WADMKD === filter)
            .filter((d) => d.Time >= time2)
            .filter((d) => d.Time <= time1)
        )
      }
    }
  }, [filter, time1, time2])

  useEffect(()=>{
    const Intervention = async function(){
      const result = await getInterventionFuntion()
      if(result.status===200){
        setDataIntervention((result.data))
      }
    }
    
    const InterventionList = async function(){
      const result = await getIntervetionList()
      if(result.status===200){
        setGraphicMap(result.data[1].title)
        setInterventionList((result.data))
      }
    }

    Intervention();
    InterventionList();
  },[graphicMap])

  useEffect(() => {
    interventionList?.map((a) => {
      if(graphicMap == a.title) {
        if(a.id == 1) setIndex(3);
        if(a.id == 3) setIndex(5);
      }
    })
  }, [graphicMap]);

  return (
    <Container>
      <FilterComponent>
        <Filter>
          <div className="t14-medium">Filter</div>
          <div
            style={{
              width: 255,
              height: 52,
            }}
          >
            <DropDown
              name={graphicMap}
              items={interventionList?.map((a) => a.title)}
              setValue={setGraphicMap}
            />
          </div>
        </Filter>
      </FilterComponent>
      <div style={{ height: "calc(100vh - 201px)", overflow: "hidden" }}>
        <iframe
          src={interventionList?.[1]?.url_html || DUMMY_URL}
          width="100%"
          height="100%"
        ></iframe>
      </div>
    </Container>
  )
}

export default InterventionOpportunity2
