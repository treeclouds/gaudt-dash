import { SharedStateProvider } from "../context/SharedStateContext";
import { RecoilRoot } from "recoil";
import "../styles/globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "nprogress/nprogress.css";
import NProgress from "nprogress";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Cookies from "universal-cookie";

NProgress.configure({ showSpinner: false });

function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    require("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  useEffect(() => {
    const cookies = new Cookies();

    const publicModules = [
      "/id/goodcity",
      "/id/alternate-route-planner",
      "/id/crowd-management",
      "/goodcity",
      "/alternate-route-planner",
      "/crowd-management",
      "/mobadas",
    ];

    const checkAuth = () => {
      const getUserInfo = cookies.get("getUserInfo");
      const currentPath = router.pathname;

      console.log("🔍 Checking auth for:", currentPath, "User:", !!getUserInfo);

      const isPublicPage = publicModules.some((module) =>
        currentPath.startsWith(module)
      );

      if (isPublicPage) {
        console.log("✅ Public page, no auth needed");
        setIsChecking(false);
        return;
      }

      if (!getUserInfo && currentPath !== "/login") {
        console.log("🔴 No auth, redirecting to login");
        router.replace("/login");
      } else if (getUserInfo && currentPath === "/login") {
        console.log("🟢 Already logged in, redirecting to home");
        router.replace("/home");
      } else {
        setIsChecking(false);
      }
    };

    if (router.isReady) {
      checkAuth();
    }

    const handleRouteChangeStart = (url) => {
      console.log("🚀 Route changing to:", url);
      NProgress.start();
      setIsChecking(true);
    };

    const handleRouteChangeComplete = (url) => {
      console.log("✅ Route changed to:", url);
      NProgress.done();
      checkAuth();
    };

    router.events.on("routeChangeStart", handleRouteChangeStart);
    router.events.on("routeChangeComplete", handleRouteChangeComplete);

    return () => {
      router.events.off("routeChangeStart", handleRouteChangeStart);
      router.events.off("routeChangeComplete", handleRouteChangeComplete);
    };
  }, [router.isReady, router.pathname, router.asPath]);

  return (
    <RecoilRoot>
      {" "}
      {/* Add RecoilRoot here */}
      <SharedStateProvider>
        <Component {...pageProps} />
      </SharedStateProvider>
    </RecoilRoot>
  );
}

export default MyApp;
