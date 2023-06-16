import { useEffect, useState } from "react";
import { MultiSelect } from "react-multi-select-component";
import styles from "./filterDashboardB.module.css";
import useTranslation from "next-translate/useTranslation";
const dataAPI = [
  { label: "All Road", value: "grapes" },
  { label: "Search Road", value: "mango" },
  { label: "Strawberry", value: "strawberry" },
];
export const FilterDashboardB = ({ filter, setFilter }) => {
  let { t } = useTranslation();

  // Call API for get All Filter values
  useEffect(() => {
    // localStorage.setItem("roadselected", JSON.stringify(selected));
    // const items = localStorage.getItem("roadselected");
  }, []);
  return (
    <div className={`${styles.container}`}>
      {/* <h1 onClick={() => setFilter("AAA")}>{filter}</h1> */}
      <div className={`${styles.content}`}>
        <div className={`${styles.label}`}>{t("common:layer")}</div>
        <MultiSelect
          className={`${styles.box}`}
          options={dataAPI}
          value={filter !== [] ? filter : {}}
          onChange={setFilter}
          required={true}
        />
      </div>
    </div>
  );
};
