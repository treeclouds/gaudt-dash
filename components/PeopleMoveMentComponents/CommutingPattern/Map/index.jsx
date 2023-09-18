import React, { Component } from "react";
import { DeckGL } from "deck.gl";
import { FlowMapLayer } from "@flowmap.gl/layers";
import {
  fetchData,
  FlowDatum,
  initLilGui,
  LocationDatum,
  UI_INITIAL,
  useUI,
} from "./common/src";
import * as d3scale from "d3-scale-chromatic";
import "mapbox-gl/dist/mapbox-gl.css";
import { Map as ReactMapGl } from "react-map-gl";

const MAPBOX_ACCESS_TOKEN =
  "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ";
const MAPBOX_STYLE_LIGHT = "mapbox://styles/mapbox/streets-v11";
const MAPBOX_STYLE_DARK = "mapbox://styles/kyotokal/cljp9qpwa00s501r5abj72o76";

export default class FlowMap extends Component {
  state = {
    config: useUI(UI_INITIAL, initLilGui),
    tooltip: { x: 0, y: 0, object: null },
    colorScheme: [
      "#D3B5FF99",
      "#96d2a4",
      "#6dbc90",
      "#4da284",
      "#36877a",
      "#266b6e",
      "#6E63E5E5",
    ],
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

    return { flows, locations };
  }

  getTooltipState(info) {
    if (!info) return; // Add this line
    if (info.object) {
      return {
        x: info.x,
        y: info.y,
        object: info.object,
      };
    } else {
      return { x: 0, y: 0, object: null };
    }
  }

  render() {
    // const config = useUI(UI_INITIAL, initLilGui);
    const {
      locations,
      flows,
      colors,
      lightColor,
      data,
      group,
      viewState,
      config,
    } = this.state;
    const layers = [];

    if (data) {
      layers.push(
        new FlowMapLayer({
          id: "my-flowmap-layer",
          data,
          opacity: config.opacity,
          pickable: true,
          darkMode: config.darkMode,
          colorScheme: config.colorScheme,
          fadeAmount: config.fadeAmount,
          fadeEnabled: config.fadeEnabled,
          fadeOpacityEnabled: config.fadeOpacityEnabled,
          locationTotalsEnabled: config.locationTotalsEnabled,
          locationLabelsEnabled: config.locationLabelsEnabled,
          animationEnabled: config.animationEnabled,
          clusteringEnabled: config.clusteringEnabled,
          clusteringAuto: config.clusteringAuto,
          clusteringLevel: config.clusteringLevel,
          adaptiveScalesEnabled: config.adaptiveScalesEnabled,
          highlightColor: config.highlightColor,
          maxTopFlowsDisplayNum: config.maxTopFlowsDisplayNum,
          getLocationId: (loc) => loc.id,
          getLocationLat: (loc) => loc.lat,
          getLocationLon: (loc) => loc.lon,
          getFlowOriginId: (flow) => flow.origin,
          getLocationName: (loc) => loc.name,
          getFlowDestId: (flow) => flow.dest,
          getFlowMagnitude: (flow) => flow.count,
          onHover: (info) => setTooltip(getTooltipState(info)),
          onClick: (info) =>
            console.log("clicked", info.object?.type, info.object, info),
        })
      );
    }
    // const flowMapLayer = new FlowMapLayer({
    //   id: "flowmap-layer",
    //   data: { locations, flows },
    //   locations,
    //   flows,
    //   colors,
    //   showTotals: true,
    //   showLocationAreas: false,
    //   pickable: true,
    //   fadeEnabled: true,
    //   fadeAmount: 50,
    //   opacity: 0.8,
    //   maxLocationCircleSize: 14,
    //   maxFlowThickness: 14,
    //   mixBlendMode: "screen",
    //   tooltip: { x: 0, y: 0, object: null },
    //   highlightColor: [255, 255, 255, 25],
    //   getLocationId: (loc) => loc.id,
    //   getFlowMagnitude: (flow) => flow.count || 0,
    //   getFlowOriginId: (flow) => flow.origin,
    //   getFlowDestId: (flow) => flow.dest,
    //   getLocationCentroid: (loc) => [loc.lon, loc.lat],
    //   onClick: () => {
    //     console.log("aA");
    //   },
    //   onHover: (info) => {
    //     this.setState({ tooltip: this.getTooltipState(info) });
    //   },

    //   getFlowColor: (flow) => {
    //     if (flow.origin === 1) {
    //       return lightColor;
    //     }
    //     return undefined;
    //   },
    // });

    const { tooltip } = this.state;
    return (
      <>
        <DeckGL
          layers={layers}
          controller={true}
          viewState={viewState}
          onViewStateChange={(evt) => {
            this.setState({ viewState: evt.viewState });
          }}
          mapStyle={MAPBOX_STYLE_DARK}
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
          {this.state.tooltip &&
            this.state.tooltip.object &&
            this.state.tooltip.object.name && (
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
                {/* Render the content of your tooltip here */}
                <div>{tooltip.object.name}</div>
              </div>
            )}
        </DeckGL>
      </>
    );
  }
}
