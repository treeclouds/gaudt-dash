import moment from "moment"
import Image from "next/image"
import styles from "./yearly.module.css"
import { useEffect, useState } from "react"
import DateObject from "react-date-object"
import { Calendar as CalenderTC } from "react-multi-date-picker"

const YearlyDatePicker = ({ value, setValue, handleApply, isCompare }) => {
  const [isVisible, setIsVisible] = useState(false)
  if (!isCompare) {
    if (!value) {
      setValue(new DateObject())
    }
  }
  return (
    <>
      <div
        className={`${styles.inputBox}`}
        onClick={() => {
          setIsVisible(!isVisible)
        }}
      >
        <div className={`${styles.content}`}>
          {isCompare
            ? `Compare  ${
                isCompare?.showCompareDate
                  ? `to ${moment(value?.toString()).format("YYYY")}`
                  : ""
              }`
            : value
            ? moment(value?.toString()).format("YYYY")
            : moment().format("YYYY")}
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
            value={value}
            onChange={setValue}
            onlyYearPicker
            format="YYYY"
            className="tc-custom"
          />
          <div className={`${styles.footer}`}>
            <div
              className={`${styles.btnClose}`}
              onClick={() => {
                setIsVisible(false)
              }}
            >
              Close
            </div>
            <div
              className={`${styles.btnApply}`}
              onClick={() => {
                handleApply()
                setIsVisible(false)
              }}
            >
              Apply
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}

export default YearlyDatePicker
