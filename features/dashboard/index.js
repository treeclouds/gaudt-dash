import React from "react";
import { FilterDashboard } from "./filterDashboard";
import { BodyDashboard } from "./bodyDashboard";

export const DashboardFeature = (props) => {
  return (
    <div>
      <FilterDashboard />
      {props.user ? (
          <BodyDashboard user={props.user} />
      ) : (
        <div className="d-flex justify-content-center">
          <div className="spinner-border " role="status">
            <span className="visually-hidden ">Loading...</span>
          </div>
        </div>
      )}
    </div>
  );
};
