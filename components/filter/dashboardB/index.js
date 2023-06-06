import { useEffect, useState } from "react";
import { MultiSelect } from "react-multi-select-component";
import style from "./filterDashboardB.module.css";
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
    <div className="border-bottom py-3 ps-3 pe-0  d-flex justify-content-between ">
      {/* <h1 onClick={() => setFilter("AAA")}>{filter}</h1> */}
      <div className="d-flex justify-content-between">
        <div className="me-3 my-2">{t("common:layer")}</div>
        <div>
          <MultiSelect
            className={`${style.box}`}
            options={dataAPI}
            value={filter !== [] ? filter : {}}
            onChange={setFilter}
            required={true}
          />
        </div>
      </div>
    </div>
  );
};
