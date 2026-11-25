import React, { useState, useEffect } from "react";
import { LoginContainer, Wrapper } from "./element";
import { useRouter } from "next/router";
import Image from "next/image";
import Cookies from "universal-cookie";
import { Footer } from "..";
import Link from "next/link";
import axios from "axios";
import { useSharedState } from "../../context/SharedStateContext";
import { city } from "@/utils/config";
import ButtonNK from "@/components/global/ButtonGlobal";

const Login = () => {
  const [location, setLocation] = useState({ latitude: null, longitude: null });
  const [detectedCity, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // NEW
  const [isLoading, setIsLoading] = useState(false); // NEW
  const [error, setError] = useState(""); // NEW

  const router = useRouter();
  const cookies = new Cookies();
  const { sharedValue, setSharedValue } = useSharedState();

  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            setLocation({ latitude, longitude });
            getCityFromCoordinates(latitude, longitude);
          },
          (error) => {
            console.error("Error retrieving location:", error);
          },
        );
      } else {
        console.log("Geolocation not available");
      }
    }
  }, []);

  const getCityFromCoordinates = async (latitude, longitude) => {
    try {
      const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${API_KEY}`,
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
    let cityComponent = addressComponents.find((comp) =>
      comp.types.includes("locality"),
    );

    if (!cityComponent) {
      cityComponent = addressComponents.find((comp) =>
        comp.types.includes("administrative_area_level_2"),
      );
    }

    if (cityComponent) {
      city = cityComponent.long_name;
      if (city.toLowerCase().includes("jakarta")) {
        city = "Jakarta";
      }
    }

    const countryComponent = addressComponents.find((comp) =>
      comp.types.includes("country"),
    );
    if (!city && countryComponent?.short_name === "ID") {
      city = "Jakarta";
    }

    return city || "City not found";
  };

  const validCredentials = [
    {
      email: "admin",
      password: "admin",
      cookieKey: "tokenValueHex64",
      role: "superadmin",
      defaultCity: null,
      name: "Admin",
    },
    {
      email: "showcase",
      password: "showcase",
      cookieKey: "tokenValueHex64B",
      role: "showcaseINDIA",
      defaultCity: "ind-varanasi",
      name: "Showcase",
    },
    {
      email: "undp",
      password: "undp",
      cookieKey: "tokenValueHex64C",
      role: "undp",
      defaultCity: city.TNT_POST,
      name: "UNDP",
    },
    {
      email: "pixelsg",
      password: "pixelsg",
      cookieKey: "tokenValueHex64D",
      role: "pixelsg",
      defaultCity: city.SINGAPORE,
      name: "PixelSG",
    },
    {
      email: "putra",
      password: "putra",
      cookieKey: "tokenValueHex64E",
      role: "putrajaya",
      defaultCity: city.PUTRAJAYA,
      name: "Putrajaya",
    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      if (!email || !password) {
        setError("Please fill in all fields");
        return;
      }

      const validCredential = validCredentials.find(
        (cred) => cred.email === email && cred.password === password,
      );

      if (validCredential) {
        let newFormatDetectCity = detectedCity.replace(/\s+/g, "_");
        const cityToSet =
          validCredential.defaultCity || newFormatDetectCity || "global";

        setSharedValue(cityToSet);
        cookies.set("cityUser", cityToSet);
        cookies.set("name", validCredential.name);
        cookies.set("role", validCredential.role, {
          path: "/",
          expires: new Date(Date.now() + 86400000),
        });
        cookies.set("getUserInfo", validCredential.cookieKey, {
          path: "/",
          expires: new Date(Date.now() + 86400000),
        });

        router.push("/home");
      } else {
        cookies.remove("getUserInfo");
        cookies.remove("role");
        setError("Invalid email or password");
        setEmail("");
        setPassword("");
        setSharedValue("Jakarta");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // NEW: Toggle password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <>
      <div style={{ textAlign: "center", padding: "2rem" }}>
        <Image alt="Logo" src="/icons/logo-login.png" width={200} height={44} />
      </div>

      <form onSubmit={handleSubmit}>
        <Wrapper>
          <LoginContainer>
            <h3 className="h24-bold">Sign in</h3>

            {/* NEW: Error message display */}
            {error && (
              <div
                style={{
                  padding: "0.75rem",
                  backgroundColor: "#fee2e2",
                  border: "1px solid #fecaca",
                  borderRadius: "0.375rem",
                  color: "#dc2626",
                  fontSize: "0.875rem",
                  marginBottom: "1rem",
                }}
              >
                {error}
              </div>
            )}

            <div className="gap-5">
              <label className="t14-medium" htmlFor="email">
                Email:
              </label>
              <input
                type="text"
                id="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                autoComplete="username"
              />
            </div>

            {/* IMPROVED: Password field with toggle */}
            <div className="gap-5">
              <label className="t14-medium" htmlFor="password">
                Password:
              </label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  autoComplete="current-password"
                  style={{ paddingRight: "2.5rem" }}
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  style={{
                    position: "absolute",
                    right: "0.75rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "0.25rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#666",
                    fontSize: "1.25rem",
                  }}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {!showPassword ? (
                    // Eye slash icon (hide)
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    // Eye icon (show)
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
            <br />
            <ButtonNK variant="primary" type="submit" disabled={isLoading}>
              {" "}
              {isLoading ? "Logging in..." : "Login"}
            </ButtonNK>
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
