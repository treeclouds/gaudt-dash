import { useEffect } from "react";
import "../styles/globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "cesium/Build/Cesium/Widgets/widgets.css"; // Keep Cesium's widget styles
import { RecoilRoot } from "recoil";
import { SharedStateProvider } from "../context/SharedStateContext"; // Include SharedStateProvider

function MyApp({ Component, pageProps }) {
  useEffect(() => {
    require("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <RecoilRoot>
      <SharedStateProvider>
        <Component {...pageProps} />
      </SharedStateProvider>
    </RecoilRoot>
  );
}

export default MyApp;
