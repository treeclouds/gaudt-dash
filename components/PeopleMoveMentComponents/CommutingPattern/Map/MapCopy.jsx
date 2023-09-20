import React, { Component } from "react";
import { DeckGL } from "deck.gl";
import { FlowMapLayer } from "@flowmap.gl/layers";
import "mapbox-gl/dist/mapbox-gl.css";
import { Map as ReactMapGl } from "react-map-gl";

const MAPBOX_ACCESS_TOKEN =
  "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ";
const MAPBOX_STYLE_DARK = "mapbox://styles/kyotokal/cljp9qpwa00s501r5abj72o76";

export default class FlowMap extends Component {
  state = {
    tooltip: { x: 0, y: 0, origin: null, dest: null },
    data: {
      type: "FeatureCollection",
      features: [],
    },
    viewState: {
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
    },
  };

  static defaultProps = {
    flows: [],
    locations: [],
  };

  componentDidMount() {
    this.updateData(this.props);
  }

  componentDidUpdate(prevProps) {
    if (prevProps.locationsData !== this.props.locationsData) {
      this.updateData(this.props);
    }
  }

  updateData(data) {
    const { flows, locations } = this.processData(data);
    this.setState({ flows, locations });
  }

  processData(data) {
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
    console.log("locations", locations);
    console.log("FLOWS", flows);
    return { flows, locations };
  }

  getTooltipState(info) {
    console.log("INFO", info)
    // if (!info) return undefined;
    // const {x, y, type} = info;
    // const position = {left: x, top: y};
    // switch (type) {
    //   case 'location':
    //     return {
    //       position,
    //       content: (
    //         <>
    //           <div>{object.name}</div>
    //           <div>Incoming trips: {object.totals.incomingCount}</div>
    //           <div>Outgoing trips: {object.totals.outgoingCount}</div>
    //           <div>Internal or round trips: {object.totals.internalCount}</div>
    //         </>
    //       ),
    //     };
    //   case 'flow':
    //     return {
    //       position,
    //       content: (
    //         <>
    //           <div>
    //             {object.origin.id} → {object.dest.id}
    //           </div>
    //           <div>{object.count}</div>
    //         </>
    //       ),
    //     };
    // }
    // return undefined;
  }

  setToolTip(event) {
    console.log("TOOOL", event);
    // const info = event;
    // // if (!info) return; // Add this line
    // if (info) {
    //   const temp = {
    //     x: info.x,
    //     y: info.y,
    //     origin: info.origin,
    //     dest: info.dest,
    //   };
    //   console.log("OBJECT", temp);
    //   this.setState({ tooltip: temp });
    // } else {
    //   const temp = {
    //     x: 0,
    //     y: 0,
    //     origin: null,
    //     dest: null,
    //   };
    //   this.setState({ tooltip: temp });
    // }
  }

  render() {
    const { locations, flows, viewState } = this.state;
    const { tooltip } = this.state;
    const customColorScheme = ["Purp"];
    // const layers = [];

    // if (flows) {
    //   layers.push(
    //     new FlowMapLayer({
    //       id: 'my-flowmap-layer',
    //       locations: locations,
    //       flows: flows,
    //       data: { locations, flows },
    //       darkMode: false,
    //       colorScheme: customColorScheme,
    //       locationLabelsEnabled: true,
    //       showTotals: true,
    //       showLocationAreas: false,
    //       pickable: true,
    //       fadeEnabled: true,
    //       fadeOpacityEnabled: true,
    //       fadeAmount: 60,
    //       clusteringEnabled: true,
    //       maxLocationCircleSize: 14,
    //       maxFlowThickness: 14,
    //       mixBlendMode: "screen",
    //       tooltip: { x: 0, y: 0, object: null },
    //       highlightColor: '#ff9b29',
    //       getLocationId: (loc) => loc.id,
    //       getLocationLat: (loc) => loc.lat,
    //       getLocationLon: (loc) => loc.lon,
    //       getFlowOriginId: (flow) => flow.origin,
    //       getLocationName: (loc) => loc.name,
    //       getFlowDestId: (flow) => flow.dest,
    //       getFlowMagnitude: (flow) => flow.count,
    //       getLocationCentroid: (loc) => [loc.lon, loc.lat],
    //       onHover: (e) => this.setToolTip(e),
    //       // onHover: (e) => this.setState({tooltip: this.getTooltipState(e)}),
    //       // onClick: (info) =>
    //       //   console.log('clicked', info.object?.type, info.object, info),
    //     }),
    //   );
    // }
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
      tooltip: { x: 0, y: 0, object: null },
      highlightColor: "#ff9b29",
      getLocationId: (loc) => loc.id,
      getLocationLat: (loc) => loc.lat,
      getLocationLon: (loc) => loc.lon,
      getFlowOriginId: (flow) => flow.origin,
      getLocationName: (loc) => loc.name,
      getFlowDestId: (flow) => flow.dest,
      getFlowMagnitude: (flow) => flow.count,
      getLocationCentroid: (loc) => [loc.lon, loc.lat],
      onHover: (event, info) => this.setState({tooltip: this.getTooltipState(event)}, () =>
      console.log("TOOLTIP", this.state.tooltip)),
      onClick: (info) =>
        console.log('clicked', info.object?.type, info.object, info),
    });

    return (
      <>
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
          {/* {this.state.tooltip.origin && this.state.tooltip.dest ? (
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
            
              <div>{tooltip.origin.name}</div>
            </div>
          ) : null} */}
          {/* {this.state.tooltip && (
        <div className="tooltip" style={tooltip.position}>
          {this.state.tooltip.content}
        </div>
      )} */}
        </DeckGL>
      </>
    );
  }
}
