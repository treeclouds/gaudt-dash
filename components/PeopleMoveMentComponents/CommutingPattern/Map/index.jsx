import React, { useState, useEffect, useCallback } from "react";
import { DeckGL } from "deck.gl";
import { FlowMapLayer } from "@flowmap.gl/layers";
import "mapbox-gl/dist/mapbox-gl.css";
import { Map as ReactMapGl } from "react-map-gl";

const MAPBOX_ACCESS_TOKEN =
  "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ";
const MAPBOX_STYLE_DARK = "mapbox://styles/kyotokal/cljp9qpwa00s501r5abj72o76";

const FlowMap = (props) => {
  const [tooltip, setTooltip] = useState();
  const [flows, setFlows] = useState([]);
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    const { flows, locations } = processData(props);
    setFlows(flows);
    setLocations(locations);
  }, [props]);

  const processData = (data) => {
    const locations = data.locationsData.map((item) => ({
      id: parseInt(item[0]),
      name: item[1],
      lat: item[2],
      lon: item[3],
    }));

    const flows = data.geoJson.dataset.source.map((item) => ({
      origin: parseInt(item.oid),
      dest: parseInt(item.did),
      count: item.c,
    }));

    return { flows, locations };
  };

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
  const onHover = useCallback((event, info) => {
    // setTooltip(event)
    const test = {
      x: event?.x,
      y: event?.y,
      origin: event?.origin,
      dest: event?.dest,
    }
    const temp = event
    setTooltip(event) 
    console.log(event)

  }, [tooltip]);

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
      highlightColor: "#ff9b29",
      getLocationCentroid: (loc) => [loc.lon, loc.lat],
      getLocationId: (loc) => loc.id,
      getLocationLat: (loc) => loc.lat,
      getLocationLon: (loc) => loc.lon,
      getFlowOriginId: (flow) => flow.origin,
      getLocationName: (loc) => loc.name,
      getFlowDestId: (flow) => flow.dest,
      getFlowMagnitude: (flow) => flow.count,
      onHover: onHover,
      onClick: (info) =>
        console.log('clicked',  info),
    });

    return (
      <div style={{position: 'relative'}}>
        <DeckGL
          initialViewState={viewState}
          //  onViewStateChange={handleViewStateChange}
          controller={true}
          layers={layers}
          style={{ width: "960px", height: "600px", top: "500" }}
        >
          <ReactMapGl
            mapboxAccessToken={MAPBOX_ACCESS_TOKEN}
            initialViewState={{
              longitude: -122.4,
              latitude: 37.8,
              zoom: 14,
            }}
            style={{ width: 600, height: 400 }}
            mapStyle={MAPBOX_STYLE_DARK}
          />
          {/* {console.log("TOOL TIP", tooltip)} */}
         
          {/* {this.state.tooltip.origin && this.state.tooltip.dest && (
            
          )} */}
        </DeckGL>
         {/* {tooltip ? (
            <div
              style={{
                position: "absolute",
                zIndex: 1,
                pointerEvents: "none",
                left: tooltip.x + 10, // Offset by 10px to avoid cursor overlap
                top: tooltip.y + 10, // Offset by 10px to avoid cursor overlap
                background: "white",
                padding: "8px",
                borderRadius: "4px",
                boxShadow: "0px 0px 8px rgba(0, 0, 0, 0.3)",
                transform: "translate(-50%, -100%)", // This will ensure the tooltip appears above and centered to the cursor
              }}
            >
            
              <div>{tooltip}</div>
            </div>
          ) : null} */}
      </div>
    );
  };

  export default FlowMap;