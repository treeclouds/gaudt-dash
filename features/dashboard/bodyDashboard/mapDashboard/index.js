import React from "react";
import { useEffect, useState } from "react";
import mapboxgl from "mapbox-gl";
import {routedum} from "../../../../dummy/routedum"

export const MapDashboard = () => {
  mapboxgl.accessToken =
    "pk.eyJ1Ijoia3Jpc3RpYW4yNyIsImEiOiJjbGZtN3d3aG0wOWF0NDNsbHdjZXRrd24zIn0.OekZakK-ssflmiDa2kdalw";

  const [selected, setSelected] = useState([]);

  

  useEffect(() => {
    const map = new mapboxgl.Map({
      container: "mapoi", // Specify the container ID
      style: "mapbox://styles/mapbox/streets-v12", // Specify which map style to use
      center: [106.90066337585449, -6.169824990762937],
      zoom: 11.5, // Specify the starting zoom
    });

    map.on("load",() => {
      map.addSource("datarou", {
        type: "geojson",
        data: routedum()
      });
  
      map.addLayer({
        id: "routered",
        type: "line",
        source: "datarou",
        layout: {
          "line-join": "round",
          "line-cap": "round",
        },
        paint: {
          "line-color": "#FF0000",
          "line-width": 8,
          "line-opacity": 0.8,
        },
      });


    })


    var changeroute = []
    map.on("mousemove", () => {
      var unpacke = JSON.parse(localStorage.getItem("roadselected") || "[]");
      changeroute = []
      for (let i = 0; i < Object.values(unpacke).length;i++){
        let filterdata = routedum().features.filter( function(features){
          return features.properties.Route_Name == unpacke[i].label
        })
        changeroute.push(filterdata)
      }
      
      
      // console.log(changeroute.flat())
      console.log(routedum())
      var datafix = {type: "FeatureCollection",features:changeroute.flat() }
      console.log(datafix)
      
      map.getSource("datarou").setData(datafix);
      
      
    });
    // console.log(changeroute)

  }, [selected]);

  // useEffect(() => {
  //   // const items = localStorage.getItem('roadselected');
  //   // if (items !== null) {
  //   //   setSelected(JSON.parse(items));
  //   // }
  //   // console.log("ini if")
  //   // console.log(items)
  //   // const items = localStorage.getItem('roadselected');
  //   // console.log("ini itemns")
  //   // console.log(items)
  // });


  

  return (
    <>
      <link
        href="https://api.mapbox.com/mapbox-gl-js/v1.12.0/mapbox-gl.css"
        rel="stylesheet"
      />
      <div id="mapoi" style={{ height: "100vh" }} />
    </>
  );
};
