import { useEffect } from "react";
import { useRouter } from "next/router";
import Cookies from "universal-cookie";
import { LoadingScreen } from "../components";

export default function Home() {
  const router = useRouter();
  const cookies = new Cookies();
  const token = cookies.get("getUserInfo");

  useEffect(() => {
    if (token === undefined) {
      router.push("/login");
    } else {
      router.push("/home");
    }
  }, [token]);

  return <LoadingScreen />;
}
