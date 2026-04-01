// context/SharedStateContext.js
import { BASE_URL_DENSITY, BASE_URL_DEV } from "@/api/saga";
import React, { createContext, useState, useContext, useEffect } from "react";
import Cookies from "universal-cookie";

const SharedStateContext = createContext();

export const SharedStateProvider = ({ children }) => {
  const cookies = new Cookies();
  const [sharedValue, setSharedValue] = useState(() => {
    return cookies.get("cityUser") || "global"; // Get from cookies, fallback to "global"
  });
  const [cityDetail, setCityDetail] = useState(null);
  const [userID, setUserID] = useState(0);
  useEffect(() => {
    const fetchData = async () => {
      try {
        // First request for city details
        const formattedCity = sharedValue.toLowerCase().replace(/\s+/g, "_");
        const cityResponse = await fetch(
          `${BASE_URL_DEV}/frontend/config?value=${formattedCity}`,
        );

        if (!cityResponse.ok) {
          throw new Error("Failed to fetch city details");
        }

        const cityResult = await cityResponse.json();
        setCityDetail(cityResult); // Store city detail in state

        // Second request for user ID
        try {
          const userIDgenerate = await fetch(
            `${BASE_URL_DENSITY}/crowd/generate_user_id`,
          );
          const response = await userIDgenerate.text();
          console.log("Fetched user ID:", response); // Log the fetched user ID for debugging
          if (response) {
            setUserID(response); // Parse only if it's a valid number
          } else {
            console.error("User ID message is not available or invalid.");
            setUserID(0); // Or handle it as appropriate
          }
        } catch (userIDError) {
          console.error("Error fetching user ID:", userIDError);
          setUserID(0); // Set to default or handle it as appropriate
        }
      } catch (error) {
        console.error(
          "Error fetching data:",
          error.data || error.message || error,
        );
      }
    };

    fetchData();
  }, [sharedValue]);

  return (
    <SharedStateContext.Provider
      value={{ sharedValue, setSharedValue, cityDetail, userID }}
    >
      {children}
    </SharedStateContext.Provider>
  );
};

export const useSharedState = () => {
  const context = useContext(SharedStateContext);

  if (!context) {
    throw new Error("useSharedState must be used within a SharedStateProvider");
  }

  return context;
};
