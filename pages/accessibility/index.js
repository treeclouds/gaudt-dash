import React, { useState, useCallback } from "react";
import { AccessibilityComponents, MenuNav } from "../../components";
import Layout from "../../components/layout";
import { Map } from "react-map-gl";
import "mapbox-gl/dist/mapbox-gl.css";

const Accessibility = () => {
  const [lngLat, setlngLat] = useState({
    lng: 106.8456,
    lat: -6.2088,
  });
  const [zoom, setZoom] = useState(13)

  const MenuList = [
    { name: "Accessiblity", icon: "/icons/monitorActive.svg" },
    { name: "Road Planner ", icon: "/icons/monitorActive.svg" },
  ];
  const [open, setOpen] = useState(true); //klo false div pas klik tombol icon glossary akan hilang
  const submenu = ["Speed", "Volume"];

  return (
    <Layout>
      <MenuNav MenuList={MenuList} setOpen={setOpen} />
      <AccessibilityComponents />
      <Map
        initialViewState={{
          longitude: lngLat.lng,
          latitude: lngLat.lat,
          zoom: zoom,
        }}
        style={{ height: "100vh", width: "100vw" }}
        mapStyle="mapbox://styles/mapbox/streets-v11"
        mapboxAccessToken="pk.eyJ1Ijoia3Jpc3RpYW4yNyIsImEiOiJjbGZtN3d3aG0wOWF0NDNsbHdjZXRrd24zIn0.OekZakK-ssflmiDa2kdalw"
      >
      </Map>
    </Layout>
  );
};

export default Accessibility;
