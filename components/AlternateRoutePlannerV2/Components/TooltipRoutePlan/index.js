import Image from "next/image";
import styles from "./tooltip.module.css";
import { useEffect, useState } from "react";

const TooltipRoutePlan = ({
  type,
  co2_public_trans,
  cost_public_trans,
  cost_driving,
  co2_driving
 }) => {
  
  return (
    <div className={styles.tooltipWrapper}>
      <div className={styles.tooltipItem}>
        <p>Public Transit:</p>
        <p>{type == 'co2_emission' ? 
            (typeof co2_public_trans === 'number' ? (Math.round(co2_public_trans * 10) / 10) : co2_public_trans) : 
            "Rp"+(Math.round(cost_public_trans * 10) / 10)}</p>
      </div>
      <div className={styles.tooltipItem}>
        <p>Driving:</p>
        <p>{type == 'co2_emission' ? co2_driving : "Rp"+cost_driving}</p>
      </div>
    </div>
  );
};

export default TooltipRoutePlan;
