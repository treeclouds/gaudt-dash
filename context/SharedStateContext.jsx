// context/SharedStateContext.js

import React, { createContext, useState, useContext } from "react";

// Create a context with a default value
const SharedStateContext = createContext();

export const SharedStateProvider = ({ children }) => {
  // Initialize state with a string value
  const [sharedValue, setSharedValue] = useState("Jakarta");
  // Provide the state and updater function to the context consumers
  return (
    <SharedStateContext.Provider value={{ sharedValue, setSharedValue }}>
      {children}
    </SharedStateContext.Provider>
  );
};

// Custom hook to use the shared state
export const useSharedState = () => {
  const context = useContext(SharedStateContext);

  if (!context) {
    throw new Error("useSharedState must be used within a SharedStateProvider");
  }

  return context;
};
