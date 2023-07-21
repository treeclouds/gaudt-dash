import moment from "moment";
import Image from "next/image";
import styles from "./yearly.module.css";
import { useState } from "react";
import { Calendar as CalenderTC } from "react-multi-date-picker";

const YearlyDatePicker = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectYear, setSelectedYear] = useState(null); //state untuk tahun

  return (
    <>
      <div
        className={`${styles.inputBox}`}
        onClick={() => {
          setIsVisible(!isVisible);
        }}
      >
        <div className={`${styles.content}`}>
          {selectYear ? selectYear?.year : moment().format("YYYY")}
        </div>
        <div className={`${styles.icon}`}>
          <Image
            alt="/icons/calendar.svg"
            src={"/icons/calendar.svg"}
            width={16}
            height={16}
          />
        </div>
      </div>
      {isVisible ? (
        <div className={`${styles.calender}`}>
          <CalenderTC
            value={selectYear}
            onChange={setSelectedYear}
            onlyYearPicker
            format="YYYY"
            className="tc-custom"
          />
          <div className={`${styles.footer}`}>
            <div
              className={`${styles.btnClose}`}
              onClick={() => {
                setIsVisible(false);
              }}
            >
              Close
            </div>
            <div
              className={`${styles.btnApply}`}
              onClick={() => {
                setIsVisible(false);
              }}
            >
              Apply
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
};

export default YearlyDatePicker;
