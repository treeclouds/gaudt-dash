// context/SharedStateContext.js
import React, { createContext, useState, useContext, useEffect } from "react";

const SharedStateContext = createContext();

export const SharedStateProvider = ({ children }) => {
  const [sharedValue, setSharedValue] = useState("Jakarta");
  const [cityDetail, setCityDetail] = useState(null);

  useEffect(() => {
    const ConfigCity = async () => {
      try {
        // Fetching directly from the API
        const formattedCity = sharedValue.toLowerCase().replace(/\s+/g, "_");
        const response = await fetch(
          `https://api.gaudt.com/frontend/config?city=${formattedCity}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch city details");
        }

        const result = await response.json();
        setCityDetail(result); // Store city detail in state
      } catch (error) {
        console.error("Error fetching city detail:", error);
      }
    };

    ConfigCity();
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
