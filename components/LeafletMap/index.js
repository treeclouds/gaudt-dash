import { MapContainer, TileLayer, LayersControl } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function LeafletMap() {
  return (
    <MapContainer
      center={[34.65, 135.5]} // Osaka Bay, Japan
      zoom={10}
      style={{ height: "100%", width: "100%" }}
    >
      <LayersControl position="topright">
        {/* Satellite */}
        <LayersControl.BaseLayer name="🛰️ Satellite">
          <TileLayer
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            attribution="&copy; Esri"
          />
        </LayersControl.BaseLayer>

        {/* Street Map */}
        <LayersControl.BaseLayer checked name="🗺️ Street Map">
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />
        </LayersControl.BaseLayer>

        {/* Topographic */}
        <LayersControl.BaseLayer name="⛰️ Topographic">
          <TileLayer
            url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenTopoMap"
          />
        </LayersControl.BaseLayer>
      </LayersControl>
    </MapContainer>
  );
}
