import React, { useState, useEffect, useCallback } from "react";
import { DeckGL } from "deck.gl";
import { FlowMapLayer } from "@flowmap.gl/layers";
import "mapbox-gl/dist/mapbox-gl.css";
import { Map as ReactMapGl } from "react-map-gl";
import styled from "styled-components";
import Image from "next/image";

const ToolWrapper = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  background-color: rgba(
    255,
    255,
    255,
    0.7
  ); /* Set the background color with opacity */
  padding: 8px;
  border-radius: 4px;
  min-width: 200px;
  min-height: 50px;
  box-shadow: 0px 0px 8px rgba(0, 0, 0, 0.3);
  transform: translate(0, 0);
  text-align: right;

  /* You can use visibility to hide/show the content */
  visibility: hidden;

  /* Define a class for making the content visible */
  &.appear {
    visibility: visible;
  }
`;

const DragWarning = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;

  gap: 1rem;
  position: absolute;
  top: 60px;
  left: 50%;
  transform: translateX(-50%);
  border: 1px solid;
  border-radius: 10px;
  padding: 1% 2%;
  background-color: white;
  z-index: 999;
`;

const MAPBOX_ACCESS_TOKEN =
  "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ";
const MAPBOX_STYLE_DARK = "mapbox://styles/kyotokal/cljp9qpwa00s501r5abj72o76";

const FlowMap = (props) => {
  const [tooltip, setTooltip] = useState(null);
  const [miniReload, setMiniReload] = useState(false);
  const [hide, setHide] = useState(false);
  useEffect(() => {
    setHide(false);

  }, [props.transport]);
  const viewStateInitial = {
    width: 1,
    height: 1,
    latitude: -6.19689,
    longitude: 106.82309,
    zoom: 10,
    bearing: 0,
    pitch: 0,
    altitude: 1.5,
    maxZoom: 15,
    minZoom: 0,
    maxPitch: 60,
    minPitch: 0,
    normalize: undefined,
  };

  const [viewState, setViewState] = useState(viewStateInitial);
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

  useEffect(() => {
    if (props.transport === "MRT") {
      setViewState({
        ...viewState,
        latitude: -6.235837,
        longitude: 106.825385,
        zoom: 11,
      });
    } else if (props.transport === "LRT") {
      setViewState({
        ...viewState,
        latitude: -6.169622,
        longitude: 106.977923,
        zoom: 11,
      });
    } else if (props.transport === "TJ") {
      setViewState({
        ...viewState,
        latitude: -6.188737,
        longitude: 106.830195,
        zoom: 11,
      });
    } else {
      // Default case when props.transport doesn't match any condition
      setViewState({
        ...viewState,
        latitude: -6.188737,
        longitude: 106.830195,
        zoom: 11,
      });
    }
    setMiniReload(!miniReload);
  }, [props.transport]);

  let test = {};
  const onClick = (event, info) => {
    const arrOri = [event.origin.id, event.origin.name, "", ""];
    const arrDest = [event.dest.id, event.dest.name, "", ""];
    const count = event.count;
    props.setSelectedOrigin(arrOri);
    props.setSelectedDestination(arrDest);
    props.setTotalTrip(count);
    props.setIsSearchDestination(false);
  };
  const onHover = (event, info) => {
    test = {
      x: event?.x,
      y: event?.y,
      origin: event?.origin,
      dest: event?.dest,
      count: event?.count,
      name: event?.name,
    };

    const latestValueElement = document.getElementById("latestValue");

    const originElement = document.createElement("p");
    originElement.textContent = ` ${
      test?.origin?.name
        .replace(/HALTE|- NONBRT| STASIUN|- BRT|"|'/g, "")
        .trim() || "...."
    }`;

    const destinationElement = document.createElement("p");
    destinationElement.textContent = `${
      test?.dest?.name
        .replace(/HALTE|- NONBRT| STASIUN|- BRT|"|'/g, "")
        .trim() || "...."
    }`;
    const countElement = document.createElement("p");
    countElement.textContent = `Count: ${test?.count || 0}`;

    const nameElement = document.createElement("p");
    nameElement.textContent = `${
      String(test?.name)
        ?.replace(/HALTE|- NONBRT| STASIUN|- BRT|"|'/g, "")
        .trim() || ""
    }`;

    if (
      test?.origin?.name === undefined &&
      test?.dest?.name === undefined &&
      test?.count === undefined &&
      test?.name === undefined
    ) {
      const concatenatedText = `
      <div className="appear">
       Hover over the flow arrow to see the trip counts
      </div>
    `;
      latestValueElement.innerHTML = concatenatedText;
    } else if (test?.name) {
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

  const handleViewStateChange = () => {};
  const customColorScheme = ["Purp"];
  const layers = new FlowMapLayer({
    id: "my-flowmap-layer",
    data: { locations, flows },
    darkMode: false,
    colorScheme: customColorScheme,
    locationLabelsEnabled: true,
    showTotals: true,
    showLocationAreas: false,
    fadeEnabled: true,
    fadeOpacityEnabled: true,
    fadeAmount: 60,
    clusteringEnabled: false,
    clusteringAuto: true,
    animationEnabled: false,
    maxLocationCircleSize: 14,
    maxFlowThickness: 14,
    pickable: true,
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
    onClick: onClick,
  });

  const commonMapView = (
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
        style={{ width: "100vw", height: "100vh" }}
        mapStyle={MAPBOX_STYLE_DARK}
      />
      {/* {console.log("TOOL TIP", tooltip)} */}

      {/* {this.state.tooltip.origin && this.state.tooltip.dest && (
        
      )} */}
    </DeckGL>
  );

  return (
    <div style={{ position: "relative" }}>
      {hide ? null : (
        <DragWarning>
          <Image src="/icons/drag.svg" alt="Icon" width={20} height={20} />
          Drag the table horizontally or vertically to see origin and
          destination details
          <Image
            className="cursor-pointer"
            src="/icons/heat_cancel.svg"
            alt="Icon"
            width={20}
            height={20}
            onClick={() => setHide(true)}
          />
        </DragWarning>
      )}
      {miniReload ? (
        <React.Fragment key="map-reload">{commonMapView}</React.Fragment>
      ) : (
        commonMapView
      )}

      <ToolWrapper value={test} id="latestValue" className="appear" />
    </div>
  );
};

export default FlowMap;
