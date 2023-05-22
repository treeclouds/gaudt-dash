import { useEffect } from "react";
import "../styles/globals.css";
import "../features/dashboard/bodyDashboard/map/mapA/mapA.css";
import "bootstrap/dist/css/bootstrap.min.css";
import 'rsuite/dist/rsuite.min.css';

function MyApp({ Component, pageProps }) {
  useEffect(() => {
    require("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);
  return <Component {...pageProps} />;
}

export default MyApp;
