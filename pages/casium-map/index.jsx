import dynamic from "next/dynamic";

const Map = dynamic(() => import("../../map"), {
  ssr: false,
});

// Assign the arrow function to a variable
const CesiumMapPage = () => {
  return <Map />;
};

// Export the component with a display name
export default CesiumMapPage;
