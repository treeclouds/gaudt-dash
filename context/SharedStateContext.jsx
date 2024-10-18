// context/SharedStateContext.js
import React, { createContext, useState, useContext, useEffect } from "react";
const SharedStateContext = createContext();

export const SharedStateProvider = ({ children }) => {
  const [sharedValue, setSharedValue] = useState("Jakarta");
  const [cityDetail, setCityDetail] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // First request for city details
        const formattedCity = sharedValue.toLowerCase().replace(/\s+/g, "_");
        const cityResponse = await fetch(
          `https://api.gaudt.com/frontend/config?city=${formattedCity}`
        );

        if (!cityResponse.ok) {
          throw new Error("Failed to fetch city details");
        }

        const cityResult = await cityResponse.json();
        setCityDetail(cityResult); // Store city detail in state

        // Second request for user ID
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [sharedValue]);

  return (
    <SharedStateContext.Provider
      value={{ sharedValue, setSharedValue, cityDetail }}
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
