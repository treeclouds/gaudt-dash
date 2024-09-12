import dynamic from "next/dynamic";

// Dynamically import the Map component
const Map = dynamic(() => import("./map"), {
  ssr: false,
});

Map.displayName = "Map"; 

// Name the component for better debugging and export it
const CesiumMapPage = () => {
  return <Map />;
};

export default CesiumMapPage;
