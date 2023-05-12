import React from "react";
import { MapDashboard } from "./mapDashboard";
import { MenuDashboard } from "./menuDashboard";

export const BodyDashboard = () => {
  return (
    <div className=" d-flex justify-content-between">
      <div style={{ width: "75%" }}>
        <MapDashboard />
      </div>
      <div className="py-4" style={{ width: "25%" }}>
        <MenuDashboard />
      </div>
    </div>
  );
};
