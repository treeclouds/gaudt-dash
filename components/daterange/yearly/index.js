import moment from "moment"
import Image from "next/image"
import styles from "./yearly.module.css"
import { useState } from "react"
import { Calendar as CalenderTC } from "react-multi-date-picker"
import { useEffect } from "react"

const YearlyDatePicker = ({ selectYear, setSelectedYear, handleApply }) => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (!selectYear) {
      setSelectedYear(moment().format("YYYY"))
    }
  }, [])

  function setOnChange(params) {
    setSelectedYear(params)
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
            onChange={setOnChange}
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
