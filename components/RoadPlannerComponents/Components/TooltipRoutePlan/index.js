import Image from "next/image";
import styles from "./tooltip.module.css";
import { useEffect, useState } from "react";

const TooltipRoutePlan = ({
  type,
  co2_public_trans,
  cost_public_trans
 }) => {
  
  return (
    <div className={styles.tooltipWrapper}>
      <div className={styles.tooltipItem}>
        <p>Public Transit:</p>
        <p>{type == 'co2_emission' ? co2_public_trans : cost_public_trans}</p>
      </div>
      <div className={styles.tooltipItem}>
        <p>Driving:</p>
        <p>{type == 'co2_emission' ? co2_public_trans : cost_public_trans}</p>
      </div>
    </div>
  );
};

export default TooltipRoutePlan;
