import { Source, Layer } from "react-map-gl";
import { useEffect, useState } from "react";
import LegendVaranasi from "./LegendVaranasi";
import { useSharedState } from "../../context/SharedStateContext";
import { BASE_URL_DEV } from "../../api/saga";

export const COLOR_ROADS = "#4B0082";
export const COLOR_CHOKEPOINTS = "#F72585";

const VaranasiOverlayLayers = ({ bottom, left }) => {
  const [roadsData, setRoadsData] = useState(null);
  const [chokepointsData, setChokepointsData] = useState(null);
  const { sharedValue } = useSharedState();
  const HIDDEN = true;
  useEffect(() => {
    if (HIDDEN) return; // skip fetching too
    // Roads (orange) - fetch first
    fetch(
      `${BASE_URL_DEV}/goodcity/score?city=ind-varanasi&level=roads&f=geojson`,
    )
      .then((res) => res.json())
      .then((data) => fetch(data.url))
      .then((res) => res.json())
      .then((geojson) => setRoadsData(geojson))
      .catch((err) => console.error("Roads fetch error:", err));

    // Chokepoints (red) - fetch second
    fetch(
      `${BASE_URL_DEV}/goodcity/score?city=ind-varanasi&level=chokepoints&f=geojson`,
    )
      .then((res) => res.json())
      .then((data) => fetch(data.url))
      .then((res) => res.json())
      .then((geojson) => setChokepointsData(geojson))
      .catch((err) => console.error("Chokepoints fetch error:", err));
  }, []);
  if (HIDDEN) return null;
  return (
    <>
      {roadsData && (
        <Source id="roads-source" type="geojson" data={roadsData}>
          {/* White outline - bottom */}
          <Layer
            id="roads-layer-outline"
            type="line"
            paint={{
              "line-color": "#00B4D8",
              "line-width": 8,
              "line-opacity": 1,
            }}
          />
          {/* COLOR_ROADS - top */}
          <Layer
            id="roads-layer"
            type="line"
            paint={{
              "line-color": COLOR_ROADS,
              "line-width": 5,
              "line-opacity": 1,
            }}
          />
        </Source>
      )}

      {chokepointsData && (
        <Source id="chokepoints-source" type="geojson" data={chokepointsData}>
          <Layer
            id="chokepoints-layer"
            type="line"
            paint={{
              "line-color": COLOR_CHOKEPOINTS,
              "line-width": 5,
              "line-opacity": 1,
            }}
          />
        </Source>
      )}

      {sharedValue === "ind-varanasi" && (
        <LegendVaranasi left={left} bottom={bottom} />
      )}
    </>
  );
};

export default VaranasiOverlayLayers;
