import React, { useState, useEffect } from "react";
import { LoginContainer, Wrapper } from "./element";
import { useRouter } from "next/router";
import Image from "next/image";
import Cookies from "universal-cookie";
import { Footer } from "..";
import Link from "next/link";

import axios from "axios";
import { useSharedState } from "../../context/SharedStateContext";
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
            // getCityFromCoordinates(1.2834, 103.8607);//singapore
            // getCityFromCoordinates(3.1579, 101.7113); //kuala lumpur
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
      const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY; // new
      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${API_KEY}`
      );

      const addressComponents = response?.data?.results[0].address_components;
      const city =
        getCityFromAddressComponents(addressComponents).toLowerCase();

      if (addressComponents) {
        setCity(city);
      }
    } catch (error) {
      console.error("Error fetching city:", error);
    }
  };

  const getCityFromAddressComponents = (addressComponents) => {
    let city = null;

    // 1. First, try `locality` (best for most countries)
    let cityComponent = addressComponents.find((comp) =>
      comp.types.includes("locality")
    );

    // 2. If no `locality`, use `administrative_area_level_2`
    if (!cityComponent) {
      cityComponent = addressComponents.find((comp) =>
        comp.types.includes("administrative_area_level_2")
      );
    }

    // 3. Extract the city name
    if (cityComponent) {
      city = cityComponent.long_name;

      // Special case for Jakarta (remove "Kota Jakarta Timur")
      if (city.startsWith("Kota Jakarta")) {
        city = "Jakarta";
      }
    }

    // 4. If no city found AND country is Indonesia, fallback to Jakarta
    const countryComponent = addressComponents.find((comp) =>
      comp.types.includes("country")
    );
    if (!city && countryComponent?.short_name === "ID") {
      city = "Jakarta";
    }

    return city || "City not found"; // Fallback
  };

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
    {
      email: "admin",
      password: "admin",
      cookieKey: "tokenValueHex64",
      role: "superadmin",
      defaultCity: null,
    },
    {
      email: "showcase",
      password: "showcase",
      cookieKey: "tokenValueHex64B",
      role: "showcaseINDIA",
      defaultCity: "ind-varanasi",
    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validCredential = validCredentials.find(
      (cred) => cred.email === email && cred.password === password
    );
    let cityToSet;
    if (validCredential) {
      let newFormatDetectCity = detectedCity.replace(/\s+/g, "_");
      cityToSet =
        validCredential.defaultCity || newFormatDetectCity || "global";
      setSharedValue(cityToSet);
      cookies.set("cityUser", cityToSet);
      cookies.set("role", validCredential.role, {
        path: "/",
        expires: new Date(Date.now() + 86400000), // 1 day expiration
      });
      cookies.set("getUserInfo", validCredential.cookieKey, {
        path: "/",
        expires: new Date(Date.now() + 86400000), // 1 day expiration
      });
      router.push("/home");
    } else {
      cookies.remove("getUserInfo");
      cookies.remove("role");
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
