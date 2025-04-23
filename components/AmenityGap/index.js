import { debounce } from "lodash";
import "mapbox-gl/dist/mapbox-gl.css";
import React, { useEffect, useRef, useState } from "react";
import Loading from "react-loading";
import Map, { Layer, Source } from "react-map-gl";
import { getAmenitiesGapFunction } from "../../api/saga";
import { useSharedState } from "../../context/SharedStateContext";
import Summary from "./Summary";
import { LoadingOverlay } from "./element";

const AccessibilityMenu = () => {
  const [miniReload, setMiniReload] = useState(false);
  const token =
    "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ";

  const [zoom, setZoom] = useState(14);

  const [viewport, setViewport] = useState({
    longitude: -73.9654,
    latitude: 40.7829,
    zoom: 10,
  });

  const [finalDemandParameter, setFinalDemandParameter] = useState(
    new FormData()
  ); //API accept formdata

  const handleZoom = (newZoom) => {
    setZoom(Math.round(newZoom));
  };

  const [geojsonData, setGeojsonData] = useState(null);
  const [points, setPoints] = useState(null);
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    if (!finalDemandParameter) return;
    if (sharedValue !== "singapore" && sharedValue !== "new_york") return;

    setLoading(true);

    const getDemandGap = async () => {
      try {
        const result = await getAmenitiesGapFunction(finalDemandParameter);

        if (result.name === "AxiosError") {
          console.log(result);
        } else {
          console.log("gap ", result.data);
          setGeojsonData(result?.data?.value);
        }
      } catch (error) {
        console.error("Error fetching GeoJSON data:", error);
      } finally {
        setLoading(false); // Ensures loading state resets on success or failure
      }
    };

    getDemandGap();
  }, [finalDemandParameter, sharedValue]);

  const mapRef = useRef(null);

  const { sharedValue, cityDetail } = useSharedState();

  useEffect(() => {
    if (
      cityDetail &&
      Array.isArray(cityDetail.coordinates) &&
      cityDetail.coordinates.length >= 2
    ) {
      setViewport((prevViewport) => ({
        ...prevViewport,
        latitude: cityDetail.coordinates[0],
        longitude: cityDetail.coordinates[1],
      }));
      setMiniReload((prevReload) => !prevReload); // More common toggle approach
    }
  }, [sharedValue, cityDetail]);

  const commonMapView = (
    <Map
      ref={mapRef}
      initialViewState={{
        longitude: viewport.longitude,
        latitude: viewport.latitude,
        zoom: viewport.zoom,
        maxZoom: 14,
        minZoom: 10,
      }}
      onLoad={() => console.log("Map loaded successfully")}
      style={{ height: "calc(100vh - 120px)", width: "100%" }}
      mapStyle="mapbox://styles/kyotokal/cllvrk8jq00dw01r4a4v9bxji"
      mapboxAccessToken={token}
      onZoom={(e) => {
        handleZoom(e.viewState.zoom);
      }}
      interactiveLayerIds={["polygon-layer"]}
    >
      {geojsonData && (
        <Source id="geojson-data" type="geojson" data={geojsonData}>
          <Layer
            id="line-layer"
            type="line"
            paint={{
              "line-color": "#868992", // Updated line color
              "line-width": 1,
            }}
            interactive={true}
          />
          <Layer
            id="polygon-layer"
            type="fill"
            paint={{
              "fill-color": [
                "step",
                ["get", "label"], // Get the `label` property
                "#989898", // 1 - Low intensity (Yellow)
                2,
                "#f6b108", // 2 - Slightly higher intensity (Orange)
                3,
                "#ee3d14", // 3 - Moderate intensity (Orangered)
                4,
                "#960017", // 4 - Increasing intensity (Light Purple)
              ],
              "fill-opacity": 0.8, // Adjust transparency
            }}
          />
        </Source>
      )}
    </Map>
  );

  return (
    <>
      {loading ? (
        <LoadingOverlay>
          <Loading type={"bars"} color={"#625ADF"} />
        </LoadingOverlay>
      ) : null}
      <div>
        {miniReload ? (
          <React.Fragment key="map-reload">{commonMapView}</React.Fragment>
        ) : (
          commonMapView
        )}
      </div>

      <Summary setFinalDemandParameter={setFinalDemandParameter} />
    </>
  );
};

export default AccessibilityMenu;
