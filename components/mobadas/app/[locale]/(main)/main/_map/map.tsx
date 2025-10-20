import { memo, useState, useEffect } from "react";
import "leaflet/dist/leaflet.css";
import { TileLayer, MapContainer, LayersControl, ZoomControl, AttributionControl } from 'react-leaflet';
import { Box } from "@mui/material";
import { SelectLayer } from "../_layer/select-layer";
import PointLayer from "../_layer/point-layer";
import { useAppModeStore } from "@/store/useAppModeStore";
import { TileLayerComponent } from "../_layer/tile-layer";

function MapRaw() {
  const isAdvanced = useAppModeStore((state) => state.isAdvanced);
  
  return (
    <Box sx={{ height: "100%", width: "100%", position: "relative" }}>
      <MapContainer 
        zoom={9}
        scrollWheelZoom={true}
        center={[34.00634468843465, 133.33761158682736]}
        style={{ 
          height: "100%", width: '100%',
        }}
        zoomControl={false}
        preferCanvas={true}
        attributionControl={false}
      >
        <AttributionControl position="topright" />
        <ZoomControl position="topright" />

        <LayersControl position="topright">
          <LayersControl.BaseLayer checked name="地理院タイル標準">
            <TileLayer
                attribution={'<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank">地理院タイル</a>'}
                url={"https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png"}
                zIndex={800}
              />
          </LayersControl.BaseLayer>
          <LayersControl.BaseLayer name="地理院タイル写真">
            <TileLayer
                attribution={'<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank">地理院タイル</a>'}
                url={"https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg"}
                zIndex={800}
              />
          </LayersControl.BaseLayer>

          <LayersControl.BaseLayer name="OpenStreetMap">
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                zIndex={800}
              />
          </LayersControl.BaseLayer>

        </LayersControl>
      
        <SelectLayer />

        {isAdvanced && (
          <PointLayer />
        )}

        <TileLayerComponent />
      </MapContainer>
    </Box>
  );
};

export default memo(function Memoize() {
  return (
    <MapRaw />
  );
})
