// import FlowMap from "@flowmap.gl/react";
import React, { Component } from "react";
import { DeckGL } from "deck.gl";
import FlowMapLayer , { Flow, Location } from '@flowmap.gl/core';
import { EditableGeoJsonLayer, DrawPolygonMode } from "nebula.gl";
import * as d3scale from "d3-scale-chromatic";
import "mapbox-gl/dist/mapbox-gl.css";


import { Map as ReactMapGl, ViewState as ViewportProps } from "react-map-gl";

const MAPBOX_ACCESS_TOKEN =
  "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ";
const MAPBOX_STYLE_LIGHT = "mapbox://styles/mapbox/streets-v11";
const MAPBOX_STYLE_DARK = "mapbox://styles/mapbox/dark-v10";

export default class FlowMap extends Component {
  constructor(props) {
    super(props);
    this.state = {
      flowSize: 6,
      startDate: "2019-01-01",
      endDate: "2021-08-31",
      startTime: "00:00",
      endTime: "23:59",
      flowLB: 100,
      flowUB: 0,
      stationLB: 100,
      stationUB: 0,
      err: "",
      top: 1,
      colors: {
        darkMode: true,
        flows: {
          // scheme: d3scale.schemeOranges[d3scale.schemeOranges.length - 1],
          scheme: d3scale.schemePurples[d3scale.schemePurples.length - 1],
        },
        locationAreas: {
          normal: "#6E63E5E5",
        },
        outlineColor: "#D3B5FF99",
      },
      lightColor: "rgb(240,128,128)",
      lightPercent: 0,
      onlySelected: false,
      selected: [],
      data: {
        type: "FeatureCollection",
        features: [],
      },
      group: false,
      num: 0,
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
  }

  static defaultProps = {
    flows: [],
    locations: [],
  };

  async componentDidMount() {
    // When the component first mounts, process the initial data prop and set it to the state
    console.log("PROPS => ", this.props)
    if (this.props.locationsData && this.props.geoJson) {
      const { flows, locations } = await this.processData(this.props);
      this.setState({ flows, locations });
    }
  }

  async componentDidUpdate(prevProps) {
    // console.log("PROPS => ", this.props)
    if (prevProps.locationsData !== this.props.locationsData) {
      const { flows, locations } = await this.processData(this.props);
      this.setState({ flows, locations });
    }
  }

  async processData(data) {
    console.log("PROCESS DATA", data)
    const result = await data["locationsData"].map((item) => ({
      id: parseInt(item[0]),
      name: item[1],
      lat: item[2],
      lon: item[3],
    }));
    // const flow = []
    const flow = await data["geoJson"]["dataset"]["source"].map((item) => ({
      origin: parseInt(item["oid"]),
      dest: parseInt(item["did"]),
      count: item["c"],
    }));
    const flows = flow || []; // Extract flows or default to an empty array if not present
    const locations = result || []; // Extract locations or default to an empty array if not present
    console.log("FLOWS => ", flows)
    console.log("LOCATIONS => ", locations)
    return { flows, locations };
  }

  isinPolygon(lon, lat, coordinates) {
    let intersNum = 0;
    let vertex1, vertex2;
    let vertexNum = coordinates.length - 1;

    for (let i = 0; i < vertexNum; i++) {
      vertex1 = coordinates[i];
      vertex2 = coordinates[i + 1];

      if (
        lon > Math.min(vertex1[0], vertex2[0]) &&
        lon <= Math.max(vertex1[0], vertex2[0])
      ) {
        if (lat <= Math.max(vertex1[1], vertex2[1])) {
          let numerator = vertex1[1] - vertex2[1];
          let denominator = vertex1[0] - vertex2[0];

          if (denominator !== 0) {
            let intersLat =
              (numerator / denominator) * (lon - vertex1[0]) + vertex1[1];
            if (lat <= intersLat) intersNum++;
          }
        }
      }
    }
    return intersNum % 2 === 1;
  }

  setPolygon = ({ updatedData }) => {
    const { num } = this.state;
    if (num < 1) {
      this.setState({
        data: updatedData,
        num: updatedData.features.length,
      });
    } else
      this.setState({
        data: {
          type: "FeatureCollection",
          features: [],
        },
        num: 0,
      });
  };

  setSelectStation = () => {
    const { group, data, locations } = this.state;
    if (group) {
      const { coordinates } = data.features[0].geometry;

      let selected = [];
      locations.forEach((loc) => {
        const { id, lon, lat } = loc;
        if (this.isinPolygon(lon, lat, coordinates[0])) selected.push(id);
      });

      this.setState({ group: !group, selected: selected });
    } else this.setState({ group: !group });
  };

  render() {
    const { locations, flows, colors, lightColor, data, group, viewState } =
      this.state;

    const flowMapLayer = new FlowMapLayer({
      id: "flowmap-layer",
      locations,
      flows,
      colors,
      showTotals: true,
      showLocationAreas: false,
      pickable: true,
      fadeEnabled: true,
      locationLabelsEnabled: true,
      opacity: 0.8,
      maxLocationCircleSize: 15,
      maxFlowThickness: 14,
      mixBlendMode: "screen",
      getLocationId: (loc) => loc.id,
      getFlowMagnitude: (flow) => flow.count || 0,
      getFlowOriginId: (flow) => flow.origin,
      getFlowDestId: (flow) => flow.dest,
      getLocationCentroid: (loc) => [loc.lon, loc.lat],
      onClick: () => {
        console.log("aA");
      },
      // onHover:() => {console.log("BB")},
      // highlight specific flow
      getFlowColor: (flow) => {
        if (flow.origin === 1) {
          return lightColor;
        }
        return undefined;
      },
    });

    const GeoJsonlayer = new EditableGeoJsonLayer({
      id: "geojson-layer",
      data: data,
      mode: DrawPolygonMode,
      selectedFeatureIndexes: [-1],
      onEdit: this.setPolygon,
    });

    return (
      <>
        <DeckGL
          layers={[flowMapLayer, group ? GeoJsonlayer : null]}
          controller={true}
          viewState={viewState}
          onViewStateChange={(evt) => {
            this.setState({ viewState: evt.viewState });
          }}
          getCursor={GeoJsonlayer.getCursor.bind(GeoJsonlayer)}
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
        </DeckGL>
      </>
    );
  }
}
