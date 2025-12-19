import { SharedStateProvider } from "../context/SharedStateContext";
import "../styles/globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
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
    const getUserInfo = cookies.get("getUserInfo");
    const currentPath = router.pathname;

    // ✅ Define public modules
    const publicModules = [
      "/id/goodcity",
      "/id/alternate-route-planner",
      "/id/crowd-management",
      "/goodcity",
      "/alternate-route-planner",
      "/crowd-management",
    ];

    const isPublicPage = publicModules.some((module) =>
      currentPath.startsWith(module)
    );

    const checkAuth = () => {
      // ✅ Skip redirect kalau public page
      if (isPublicPage) {
        return; // Public page, no redirect needed
      }

      // Auth check untuk protected pages
      if (!getUserInfo && currentPath !== "/login") {
        router.replace("/login");
      } else if (getUserInfo && currentPath === "/login") {
        router.replace("/home");
      }
    };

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
  }, [router.isReady, router.pathname]);

  return (
    <SharedStateProvider>
      <Component {...pageProps} />
    </SharedStateProvider>
  );
}

export default MyApp;
