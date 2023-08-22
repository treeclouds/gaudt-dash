import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css"

mapboxgl.accessToken = "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ"


const MapTransportationCost = ({ allData, colorLayer }) => {
  const mapContainer = useRef()
  
  // const map = L.map('map').setView([-6.174012965235774, 106.83833091052753], 13);
  useEffect(() => {
      console.log("ALL DATA", allData)
  }, [allData]);

  function updateData(_fromOrigin) {
    const temp = data;
    temp.features.forEach((item) => {
      if (_fromOrigin[item.properties["WADMKD"]]) {
        item.properties["T driving"] = parseFloat(
          _fromOrigin[item.properties["WADMKD"]]["T driving"]
        );
        item.properties["CO2e driving"] = parseFloat(
          _fromOrigin[item.properties["WADMKD"]]["CO2e driving"]
        );
        item.properties["CO2e transit"] = parseFloat(
          _fromOrigin[item.properties["WADMKD"]]["CO2e transit"]
        );
        item.properties["T ridehail"] = parseFloat(
          _fromOrigin[item.properties["WADMKD"]]["T ridehail"]
        );
        item.properties["T transit"] = parseFloat(
          _fromOrigin[item.properties["WADMKD"]]["T transit"]
        );
  
      } else {
        item.properties["T driving"] = 0;
        item.properties["CO2e driving"] = 0;
        item.properties["CO2e transit"] = 0;
        item.properties["T ridehail"] = 0;
        item.properties["T transit"] = 0;
      
      }
    });
  }
  return (
    <div style={{ width: "80%", position: "relative" }}>
      <div>
        <h1>AA</h1>
      </div>
      <div
        id="mapoi"
        style={{ height: "100%" }}
        className="mapboxgl-ctrl-fullscreen"
      />
    </div>
  );
};

export default MapTransportationCost;
