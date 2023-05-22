import React from "react";
import { Body1 } from "./body1";
import { Body2 } from "./body2";

export const BodyDashboard = (props) => {
  return (
    <>
      {props.user ? (
        <div className=" d-flex">
          <div style={{ width: "75%" }}>
            <Body1 user={props.user} />
          </div>
          <div style={{ width: "25%"}}>
            <Body2 user={props.user}  />
          </div>
        </div>
      ) : (
        "no data"
      )}
    </>
  );
};
