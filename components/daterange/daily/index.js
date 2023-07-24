import moment from "moment"
import Image from "next/image"
import styles from "./daily.module.css"
import { useEffect, useState } from "react"
import { Calendar as CalenderTC } from "react-multi-date-picker"

// Daily just select 1 date
const DailyDatePicker = ({ day, setDay, handleApply }) => {
  const [isVisible, setIsVisible] = useState(false)
  const weekDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]
  useEffect(() => {
    setDay(moment())
  }, [])

  return (
    <>
      <div
        className={`${styles.inputBox}`}
        onClick={() => {
          setIsVisible(!isVisible)
        }}
      >
        <div className={`${styles.content}`}>
          {day
            ? day && day.format("DD MMM YYYY")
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
            className="tc-custom"
            value={day}
            onChange={setDay}
            weekDays={weekDays}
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

export default DailyDatePicker
