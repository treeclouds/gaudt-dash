import React from "react";
import { FilterDashboard } from "./filterDashboard";
import { BodyDashboard } from "./bodyDashboard";

export const DashboardFeature = () => {
  return (
    <div>
      <FilterDashboard />
      <BodyDashboard />
    </div>
  );
};
