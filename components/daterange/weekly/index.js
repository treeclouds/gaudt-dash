import moment from "moment"
import Image from "next/image"
import styles from "./weekly.module.css"
import { useEffect, useState } from "react"
import { Calendar as CalenderTC } from "react-multi-date-picker"
import DateObject from "react-date-object"

const WeeklyDatePicker = ({
  value,
  setValue,
  isCompare,
  handleApply,
  rangeOneWeek = true,
  defaultValue,
}) => {
  
  useEffect(() => {
    console.log("gero = "+defaultValue);
    if (defaultValue) {
      setValue(defaultValue)
    } else {
      const defaultValue = [
        new DateObject().subtract(6, "days"),
        new DateObject(),
      ]
      console.log("DefaultValue => ", defaultValue)
      setValue(defaultValue)
    }
   
  }, [])

  const [isVisible, setIsVisible] = useState(false)
  const weekDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]

  const handleOnChange = (newValue) => {
    //function state 1 minggu
    // If a date is selected, calculate the range and set the values
    if (newValue.length === 1 && rangeOneWeek) {
      const startDate = newValue[0]
      const endDate = new DateObject(startDate).add(6, "day")
      setValue([startDate, endDate])
    } else {
      setValue(newValue)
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
            ? isCompare?.showCompareDate
              ? value
                ? "Compare to " +
                  value[0]?.format("DD MMM YYYY") +
                  " - " +
                  "..."
                : "Compare"
              : "Compare"
            : value
            ? value[0]?.format("DD MMM YYYY") +
              " - " +
              value[1]?.format("DD MMM YYYY").slice(0, 9) +
              "..."
            : moment().format("DD MMM YYYY")}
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
            onChange={handleOnChange}
            range
            className="tc-custom"
            numberOfMonths={1}
            weekDays={weekDays}
            rangeHover
            hideMonthYearPicker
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
                if (handleApply) {
                  handleApply()
                }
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

export default WeeklyDatePicker
