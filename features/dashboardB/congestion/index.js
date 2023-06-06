import React, { useState } from "react";
import { CongestionMain } from "./main";
import { CongestionSecondary } from "./secondary";
import styles from "./congestion.module.css";

export const Congestion = () => {
  const [filter, setFilter] = useState([]);
  return (
    <div className="d-flex">
      <div className={`${styles.main}`}>
        <CongestionMain filter={filter} setFilter={setFilter} />
      </div>
      <CongestionSecondary />
    </div>
  );
};
