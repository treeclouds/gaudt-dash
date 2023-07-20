import { use, useState } from "react";
import SwitchButton from "../../../components/inputs/switchButton";
import styles from "./trendCarbonEmission.module.css";

const TrendCarbonEmission = () => {
  const listFilter = ["Hourly", "Weekly", "Monthly"];
  // const [comparison, setComparison] = useState()
  const [filterHour, setFilterHour] = useState(0);
  
  // Use this state to change and get Date Range!
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndate] = useState("");

  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.filterBox}`}>
        <div className={`${styles.filterHour}`}>
          <SwitchButton
            items={listFilter}
            pos={filterHour}
            setPos={setFilterHour}
          />
        </div>
        <div className={`${styles.dateRangeBox}`}>
         
        </div>
      </div>

      <div className={`${styles.chartBox}`}></div>
    </div>
  );
};

export default TrendCarbonEmission;
