import React, { useState } from "react";
import Loading from "react-loading";
import Iframe from "react-iframe";
import { Navbar } from "../../components/navbar";
import Head from "next/head";

const Map = () => {
  const [loading, setLoading] = useState(true);

  const handleIframeLoad = () => {
    setLoading(false);
  };

  return (
    <div>
      <Head><title>H+T Classic</title></Head>
      <Navbar title="Leaf Map" />

      {loading ?<> <Loading type={"bars"} color={"#625ADF"} /> Loading..</>  : null}
      <Iframe
        url="./map.html"
        width="100%"
        height="calc(100vh - 56px)"
        id="map"
        className=""
        display="block"
        position="relative"
        onLoad={handleIframeLoad}
        styles={{ height: "calc(100vh - 56px)" }}
      />
    </div>
  );
};

export default Map;
