import React, { useState } from "react";
import Loading from "react-loading";
import Iframe from "react-iframe";
const Map = () => {
  const [loading, setLoading] = useState(true);
  const handleIframeLoad = () => {
    setLoading(false);
  };
  return (
    <div>
      {loading ? (
        <>
          <Loading type={"bars"} color={"#625ADF"} /> Loading..
        </>
      ) : null}
      <Iframe
        url="/map.html"
        width="100%"
        id="map"
        className=""
        display="block"
        position="relative"
        onLoad={handleIframeLoad}
        styles={{ height: "calc(90vh - 56px)" }}
      />
    </div>
  );
};

export default Map;
