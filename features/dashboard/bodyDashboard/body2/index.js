import React from "react";
import { MenuB } from "./menuB";
import { MenuA } from "./menuA";

export const Body2 = (props) => {
  return (
    <div className="border-start" style={{height:"100vh"}}>
      {props.user == "B" ? (
        <MenuB />
      ) : props.user == "A" ? (
        <MenuA />
      ) : (
        "no data"
      )}
    </div>
  );
};
