import dynamic from "next/dynamic";
import React from "react";
import { LoadingPage } from "@/components/loading";

function MapWrapper() {
  const Map = React.useMemo(
    () =>
      dynamic(() => import("./map"), {
        loading: () => (
          <LoadingPage />
        ),
        ssr: false,
      }),
    []
  );
  return (
    <Map />
  );
}

export default MapWrapper;
