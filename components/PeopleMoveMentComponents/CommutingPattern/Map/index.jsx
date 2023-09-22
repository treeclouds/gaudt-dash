import React, { useState, useEffect, useCallback } from "react";
import { DeckGL } from "deck.gl";
import { FlowMapLayer } from "@flowmap.gl/layers";
import "mapbox-gl/dist/mapbox-gl.css";
import { Map as ReactMapGl } from "react-map-gl";
import styled from 'styled-components'

const ToolWrapper = styled.div`
  position: absolute;
  z-index: 1;
  pointer-events: none;
  left: 160px;
  top: 200px;
  background: white;
  padding: 8px;
  border-radius: 4px;
  width: 300px;
  box-shadow: 0px 0px 8px rgba(0, 0, 0, 0.3);
  transform: translate(-50%, -100%);
  
  .hide{
    display:hidden;
  }
  .appear{
    display:block;
  }
  

`
const MAPBOX_ACCESS_TOKEN =
  "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ";
const MAPBOX_STYLE_DARK = "mapbox://styles/kyotokal/cljp9qpwa00s501r5abj72o76";

const FlowMap = (props) => {
  const [tooltip, setTooltip] = useState(null);
  const locations = props?.locationsData?.map((item) => ({
    id: parseInt(item[0]),
    name: item[1],
    lat: item[2],
    lon: item[3],
  }));

  const flows = props?.geoJson?.dataset?.source?.map((item) => ({
    origin: parseInt(item.oid),
    dest: parseInt(item.did),
    count: item.c,
  }));


  const viewState = {
    width: 1,
    height: 1,
    latitude: -6.19689,
    longitude: 106.82309,
    zoom: 10,
    bearing: 0,
    pitch: 0,
    altitude: 1.5,
    maxZoom: 20,
    minZoom: 0,
    maxPitch: 60,
    minPitch: 0,
    normalize: undefined,
  };
  let test = {};

  const onHover = (event, info) => {
    test = {
      x: event?.x,
      y: event?.y,
      origin: event?.origin,
      dest: event?.dest,
      count: event?.count,
      name: event?.name 
    };
   
    const latestValueElement = document.getElementById("latestValue");

    const originElement = document.createElement("p");
    originElement.textContent = `Origin: ${test?.origin?.name.replace(/HALTE|- NONBRT| STASIUN|- BRT/g, "").trim() || "...."}`;

    const destinationElement = document.createElement("p");
    destinationElement.textContent = `Destination: ${test?.dest?.name.replace(/HALTE|- NONBRT| STASIUN|- BRT/g, "").trim() ||"...."}`;
    const countElement = document.createElement("p");
    countElement.textContent = `Count: ${test?.count || 0}`;

    const nameElement = document.createElement("p");
    nameElement.textContent = `${test?.name || ""}`;

    if (test?.name) {
      const concatenatedText = `
        <div className="appear">
        ${nameElement.textContent}<br/>
        ${countElement.textContent} 
        </div>
      `;
      latestValueElement.innerHTML = concatenatedText;
    } else {
      const concatenatedText = `
        <div className="appear">
        ${originElement.textContent} →
        ${destinationElement.textContent} <br/>
        ${countElement.textContent} <br/>
        </div>
      `;
      latestValueElement.innerHTML = concatenatedText;
    }
  };

  const handleViewStateChange = () => {
    const latestValueElement = document.getElementById("latestValue");
  };
  const customColorScheme = ["Purp"];
  const layers = new FlowMapLayer({
    id: "my-flowmap-layer",
    data: { locations, flows },
    darkMode: false,
    colorScheme: customColorScheme,
    locationLabelsEnabled: true,
    showTotals: true,
    showLocationAreas: false,
    pickable: true,
    fadeEnabled: true,
    fadeOpacityEnabled: true,
    fadeAmount: 60,
    clusteringEnabled: true,
    maxLocationCircleSize: 14,
    maxFlowThickness: 14,
    mixBlendMode: "screen",
    highlightColor: "#4A1F75",
    getLocationCentroid: (loc) => [loc.lon, loc.lat],
    getLocationId: (loc) => loc.id,
    getLocationLat: (loc) => loc.lat,
    getLocationLon: (loc) => loc.lon,
    getFlowOriginId: (flow) => flow.origin,
    getLocationName: (loc) => loc.name,
    getFlowDestId: (flow) => flow.dest,
    getFlowMagnitude: (flow) => flow.count,
    onHover: onHover,
    onClick: props.setSelectedSummary,
  });

  return (
    <div style={{ position: "relative" }}>
      <DeckGL
        initialViewState={viewState}
        onViewStateChange={handleViewStateChange}
        controller={true}
        interactive={true}
        layers={layers}
        style={{ width: "100vw", height: "100vh" }}
      >
        <ReactMapGl
          mapboxAccessToken={MAPBOX_ACCESS_TOKEN}
          initialViewState={{
            longitude: -122.4,
            latitude: 37.8,
            zoom: 14,
          }}
          style={{ width: '100vw', height: '100vh' }}
          mapStyle={MAPBOX_STYLE_DARK}
        />
        {/* {console.log("TOOL TIP", tooltip)} */}

        {/* {this.state.tooltip.origin && this.state.tooltip.dest && (
            
          )} */}
      </DeckGL>

     <ToolWrapper value={test} id="latestValue" className="appear"/>
 
    </div>
  );
};

export default FlowMap;
