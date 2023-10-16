import moment from "moment"
import Image from "next/image"
import styles from "./daily.module.css"
import { useEffect, useState } from "react"
import { Calendar as CalenderTC } from "react-multi-date-picker"
import DateObject from "react-date-object"
// Daily just select 1 date
const DailyDatePicker = ({ value, setValue, handleApply, isCompare }) => {
  const [isVisible, setIsVisible] = useState(false)
  const weekDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]
  const handleClickOutside = () => {}
  useEffect(() => {
    if (!isCompare) {
      if (!value) {
        setValue(new DateObject())
      }
    }
  }, [])

  return (
    <>
      <div
        onMouseDown={handleClickOutside}
        className={`${styles.inputBox}`}
        onClick={() => {
          setIsVisible(!isVisible)
        }}
      >
        <div className={`${styles.content}`}>
          {isCompare
            ? `Compare  ${
                isCompare?.showCompareDate
                  ? `to ${moment(value?.toString()).format("DD MMM YYYY")}`
                  : ""
              }`
            : value
            ? moment(value?.toString()).format("DD MMM YYYY")
            : moment().format("DD MMM YYYY")}
        </div>
        <div className={`${styles.icon}`}>
          { isCompare ? 
              value ?
                <div onClick={()=> setValue(null)}>
                  <Image
                    alt="/icons/close.svg"
                    src={"/icons/close.svg"}
                    width={16}
                    height={16}
                  />
                </div>
              :
                <Image
                  alt="/icons/calendar.svg"
                  src={"/icons/calendar.svg"}
                  width={16}
                  height={16}
                />
            :
              <Image
                alt="/icons/calendar.svg"
                src={"/icons/calendar.svg"}
                width={16}
                height={16}
              /> 
          }
        </div>
      </div>
      {isVisible ? (
        <div className={`${styles.calender}`}>
          <CalenderTC
            className="tc-custom"
            value={value}
            onChange={setValue}
            weekDays={weekDays}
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
                // handleApply()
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
