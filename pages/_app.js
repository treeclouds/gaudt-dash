import { SharedStateProvider } from "../context/SharedStateContext";
import "../styles/globals.css";
import "bootstrap/dist/css/bootstrap.min.css"; // Add this line
import { useEffect } from "react";
import { useRouter } from "next/router";
import Cookies from "universal-cookie";

function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const cookies = new Cookies();

  useEffect(() => {
    require("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  useEffect(() => {
    const checkAuth = () => {
      const getUserInfo = cookies.get("getUserInfo");
      const currentPath = router.pathname;

      // Only redirect if actually needed, and use asPath to avoid loops
      if (!getUserInfo && currentPath !== "/login") {
        router.replace("/login");
      } else if (getUserInfo && currentPath === "/login") {
        router.replace("/home");
      }
    };

    // Add a small delay to let CSS load first (optional but helps)
    if (router.isReady) {
      checkAuth();
    }

    const handleRouteChange = () => {
      checkAuth();
    };

    router.events.on("routeChangeComplete", handleRouteChange);

    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router.isReady, router.pathname]); // Add router.isReady

  return (
    <SharedStateProvider>
      <Component {...pageProps} />
    </SharedStateProvider>
  );
}

export default MyApp;
