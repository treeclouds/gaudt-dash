import React,{useState} from "react";
import DropDownCardAfforadbility from "../../features/affordability/components/dropDownCardAfforadbility";
import { Wrapper } from "./element";
import Summary from "./Summary";
import Map, { Layer, Source, Marker } from "react-map-gl";
import "mapbox-gl/dist/mapbox-gl.css";

const RoadPlanner = () => {
  const token =
  "pk.eyJ1Ijoia3Jpc3RpYW4yNyIsImEiOiJjbGZtN3d3aG0wOWF0NDNsbHdjZXRrd24zIn0.OekZakK-ssflmiDa2kdalw";
  const [viewport, setViewport] = useState({
    longitude: 106.8456,
    latitude: -6.2088,
    zoom: 12,
  });
  
  const [origin, setOrigin] = useState(null);
  const [destination, setDestination] = useState(null);
  const [isOpenLocation, setIsOpenLocation] = useState(false);
  const [isOpenMode, setIsOpenMode] = useState(false);
  function handleLocationOpen() {
    setIsOpenLocation(!isOpenLocation);
    setIsOpenMode(false);
  }
 
  const dummyData = {
    type: 'Feature',
    geometry: {
      type: 'LineString',
      coordinates: [
        [106.8456, -6.2088], // Updated coordinates near the specified location
        [106.815186, -6.239880], // Point B - Jakarta coordinates
      ],
    },
    properties: {},
  };
  const walkingDots = [
    [106.8400, -6.2085], // Closer coordinate
    [106.8375, -6.2087], // Closer coordinate
    [106.8358, -6.2090], // Closer coordinate
    [106.8339, -6.2095], // Closer coordinate
  
  ];
  const dotsData = {
    type: 'Feature',
    geometry: {
      type: 'MultiPoint',
      coordinates: walkingDots,
    },
    properties: {},
  };
  return (
    <div>
      <Wrapper>
      <div>Layer</div>
        <div style={{ zIndex: "200" }}>
        <DropDownCardAfforadbility
          placeholder={"Select Origin and Destination"}
          origin={origin}
          setOrigin={setOrigin}
          destination={destination}
          setDestination={setDestination}
          // setFilter={setLocation}
          isOpen={isOpenLocation}
          handleOpen={handleLocationOpen}
          handleClose={() => {
            setIsOpenLocation(false);
          }}
        />
        </div>
      </Wrapper>

      <Map
        initialViewState={{
          longitude: viewport.longitude,
          latitude: viewport.latitude,
          zoom: viewport.zoom,
        }}
        style={{ height: "100vh", width: "100vw" }}
        mapStyle="mapbox://styles/mapbox/streets-v12"
        mapboxAccessToken={token}
        
      >
         <Source id="iso" type="geojson" data={dummyData}>
         <Layer
          id="isoLayer"
          type="line"
          paint={{
            'line-color': '#FF5733',
            'line-width': 2,
          }}
        />

         </Source>
         <Source id="dots" type="geojson" data={dotsData}>
        <Layer
          id="dotsLayer"
          type="circle"
          paint={{
            'circle-radius': 5,
            'circle-color': '#625ADF', // Green color for dots
          }}
        />
      </Source>
    
      </Map>

      <Summary />
    </div>
  );
};

export default RoadPlanner;
