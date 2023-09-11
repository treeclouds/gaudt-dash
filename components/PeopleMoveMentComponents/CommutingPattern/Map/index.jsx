// import dynamic from "next/dynamic";
// import FlowMap, { LegendBox, LocationTotalsLegend } from "@flowmap.gl/react";

// import * as d3scale from "d3-scale-chromatic";
// import FlowMap from "@flowmap.gl/react";

// const temp = {
//   locations: [
//     { id: 1, name: "New York", lat: 40.713543, lon: -74.011219 },
//     { id: 2, name: "London", lat: 51.507425, lon: -0.127738 },
//     { id: 3, name: "Rio de Janeiro", lat: -22.906241, lon: -43.180244 },
//   ],
//   flows: [
//     { origin: 1, dest: 2, count: 42 },
//     { origin: 2, dest: 1, count: 51 },
//     { origin: 3, dest: 1, count: 50 },
//     { origin: 2, dest: 3, count: 40 },
//     { origin: 1, dest: 3, count: 22 },
//     { origin: 3, dest: 2, count: 42 },
//   ],
//   flowSize: 6,
//   startDate: "2019-01-01",
//   endDate: "2021-08-31",
//   startTime: "00:00",
//   endTime: "23:59",
//   flowLB: 100,
//   flowUB: 0,
//   stationLB: 100,
//   stationUB: 0,
//   err: "",
//   top: 1,
//   colors: {
//     darkMode: false,
//     flows: {
//       scheme: d3scale.schemeOranges[d3scale.schemeOranges.length - 1],
//     },
//     locationAreas: {
//       normal: "#FFF",
//     },
//     outlineColor: "red",
//   },
//   lightColor: "rgb(240,228,128)",
//   lightPercent: 0,
//   onlySelected: false,
//   selected: [],
//   data: {
//     type: "FeatureCollection",
//     features: [],
//   },
//   group: false,
//   num: 0,
//   viewState: {
//     width: 1,
//     height: 1,
//     latitude: 0,
//     longitude: 0,
//     zoom: 1,
//     bearing: 0,
//     pitch: 0,
//     altitude: 1.5,
//     maxZoom: 20,
//     minZoom: 0,
//     maxPitch: 60,
//     minPitch: 0,
//     normalize: undefined,
//   },
// };
const FlowMap = () => {
  // const [state, setState] = useState(temp);

  // useEffect(() => {
    
  //   setState(temp)
  // }, []);

  return (
    <>
    <h1>Map</h1>
      {/* <FlowMap
        flows={state.flows}
        locations={state.locations}
        colors={state.colors}
        showTotals={true}
        showLocationAreas={false}
        pickable={true}
        opacity={0.8}
        maxLocationCircleSize={15}
        maxFlowThickness={14}
        mixBlendMode={"screen"}
        initialViewState={state.viewState}
        mapStyle={"mapbox://styles/mapbox/dark-v10"}
        mapboxAccessToken={
          "pk.eyJ1IjoibGtlZWV5IiwiYSI6ImNrdnRtdXo3MjI0cmEydnFoaTFidXpqYmIifQ.GrcM2kjDF4x4wMuPrKT4eA"
        }
        getLocationId={(loc) => loc.id}
        getFlowMagnitude={(flow) => flow.count || 0}
        getFlowOriginId={(flow) => flow.origin}
        getFlowDestId={(flow) => flow.dest}
        getLocationCentroid={(loc) => [loc.lon, loc.lat]}
        // highlight specific flow
      /> */}
    </>
  );
};

export default FlowMap;
