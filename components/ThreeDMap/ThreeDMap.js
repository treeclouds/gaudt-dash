"use client";
import React, { useEffect, useRef } from "react";
import { Loader } from "@googlemaps/js-api-loader";
import { MapWrapper, SearchBox } from "./element";

const ThreeDMap = () => {
  const mapRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const loader = new Loader({
      apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
      version: "weekly",
      libraries: ["places"],
    });

    loader.load().then(() => {
      const map = new google.maps.Map(mapRef.current, {
        center: { lat: -6.2, lng: 106.8 },
        mapId: "40bf51366c47eb0994af1753",
        streetViewControl: true, // ✅ shows the human icon
        fullscreenControl: true,
        zoom: 18, // Higher zoom helps show 3D buildings
        heading: 0, // For rotation
        tilt: 45, // Enables the 3D view
        rotateControl: true, // ✅ Allows rotate control UI (optional)
        gestureHandling: "greedy", // ✅ Allows full mouse/trackpad gestures
      });

      const autocomplete = new google.maps.places.Autocomplete(
        inputRef.current
      );
      autocomplete.bindTo("bounds", map);

      const marker = new google.maps.Marker({ map });

      autocomplete.addListener("place_changed", () => {
        const place = autocomplete.getPlace();
        if (!place.geometry?.location) return;

        map.setCenter(place.geometry.location);
        map.setZoom(17);
        map.setTilt(45);
        marker.setPosition(place.geometry.location);
      });
    });
  }, []);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <SearchBox ref={inputRef} placeholder="Search a street or place" />
      <MapWrapper ref={mapRef} />
    </div>
  );
};

export default ThreeDMap;
