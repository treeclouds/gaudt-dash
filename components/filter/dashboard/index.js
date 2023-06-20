import { useEffect, useState } from "react";
import { MultiSelect } from "react-multi-select-component";
import styles from "./filterDashboard.module.css";
const dataAPI = [
  { label: "All Road", value: "grapes" },
  { label: "Search Road", value: "mango" },
  { label: "Strawberry", value: "strawberry" },
];
export const FilterDashboard = ({ filter, setFilter }) => {
  // Call API for get All Filter values
  useEffect(() => {
    // localStorage.setItem("roadselected", JSON.stringify(selected));
    // const items = localStorage.getItem("roadselected");
  }, []);
  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.box}`}>
        <div className={`${styles.label}`}>Layer</div>
        <div className={`${styles.filter}`}>
          <MultiSelect
            options={dataAPI}
            value={filter !== [] ? filter : {}}
            onChange={setFilter}
            required={true}
          />
        </div>
      </div>
      <div className={`${styles.rightText}`}>
        26 roads selected in Jakarta Area
      </div>
    </div>
  );
};
