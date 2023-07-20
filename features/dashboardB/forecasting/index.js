import React, { useState } from "react";
import { ForecastingMain } from "./main";
import { ForecastingSecondary } from "./secondary";
import styles from "./forecasting.module.css";

export const Forecasting = ({filter, setFilter}) => {
  return (
    <div className="d-flex">
      <div className={`${styles.main}`}>
        <ForecastingMain filter={filter} setFilter={setFilter} />
      </div>
      <ForecastingSecondary />
    </div>
  );
};
