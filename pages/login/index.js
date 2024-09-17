import React, { useState, useEffect } from "react";
import { LoginContainer, Wrapper } from "../../components/loginpage/element";
import { useRouter } from "next/router";
import Image from "next/image";
import Cookies from "universal-cookie";
import { Footer } from "../../components";
import Link from "next/link";
import { useSharedState } from "../../context/SharedStateContext";
import { city as cityListConfig } from "../../utils/config";
import axios from "axios";
const Login = () => {
  const [location, setLocation] = useState({ latitude: null, longitude: null });
  const [detectedCity, setCity] = useState("");
  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            setLocation({ latitude, longitude });

            // Call reverse geocoding API to get the city
            getCityFromCoordinates(latitude, longitude);
          },
          (error) => {
            console.error("Error retrieving location:", error);
          }
        );
      } else {
        console.log("Geolocation not available");
      }
    }
  }, []);

  const getCityFromCoordinates = async (latitude, longitude) => {
    try {
      const apiKey = "AIzaSyCAW4N4DWsMVjaLdb4Vy60tACnxtZKRlsI"; // Replace with your API key
      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${apiKey}`
      );

      const addressComponents = response.data.results[0].address_components;

      // Find the city from the address components
      const cityComponent = addressComponents.find((component) =>
        component.types.includes("administrative_area_level_1")
      );

      if (cityComponent) {
        if (cityComponent.long_name.includes("Jakarta")) {
          setCity(cityComponent.long_name);
        }
      }
    } catch (error) {
      console.error("Error fetching city:", error);
    }
  };

  function getCityFromArea(area) {
    const lowerArea = area.toLowerCase();

    const foundCity = Object.values(cityListConfig).find((city) =>
      lowerArea.includes(city.toLowerCase())
    );

    setSharedValue(foundCity || cityListConfig.GLOBAL);
  }
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };
  const router = useRouter();
  const cookies = new Cookies();
  const { sharedValue, setSharedValue } = useSharedState();
  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };
  const validCredentials = [
    { email: "admin", password: "admin", cookieKey: "tokenValueHex64" },
    { email: "adminb", password: "adminb", cookieKey: "tokenValueHex64B" },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validCredential = validCredentials.find(
      (cred) => cred.email === email && cred.password === password
    );

    if (validCredential) {
      getCityFromArea(detectedCity);
      cookies.set("getUserInfo", validCredential.cookieKey, {
        path: "/",
        expires: new Date(Date.now() + 86400000), // 1 day expiration
      });
      router.push("/home");
    } else {
      cookies.remove("getUserInfo");
      alert("invalid credential");
      setEmail("");
      setPassword("");
      setSharedValue("Jakarta");
    }
  };
  return (
    <>
      <div style={{ textAlign: "center", padding: "2rem" }}>
        <Image
          alt={"/icons/logo-login.png"}
          src={"/icons/logo-login.png"}
          width={200}
          height={44}
        />
      </div>
      <form onSubmit={handleSubmit}>
        <Wrapper>
          <LoginContainer>
            <h3 className="h24-bold">Sign in</h3>

            <div className="gap-5">
              <label className="t14-medium" htmlFor="email">
                Email:
              </label>

              <input
                type="text"
                id="email"
                className="form-control"
                value={email}
                onChange={handleEmailChange}
              />
            </div>
            <div className="gap-5">
              <label className="t14-medium" htmlFor="password">
                Password:
              </label>

              <input
                type="password"
                id="password"
                className="form-control"
                value={password}
                onChange={handlePasswordChange}
              />
            </div>
            <div className="gap-5">
              <Link className="t14-regular" href="/path/to/page">
                Forgot Password
              </Link>
            </div>
            <button className="btn custom-purple" type="submit">
              Login
            </button>
            <div className="gap-5">
              <span>Don’t have an account?</span>
              <span>
                <Link className="t14-regular" href="/path/to/page">
                  Sign Up for Gaudt
                </Link>
              </span>
            </div>
          </LoginContainer>
        </Wrapper>
      </form>
      <div>
        <Footer />
      </div>
    </>
  );
};

export default Login;
