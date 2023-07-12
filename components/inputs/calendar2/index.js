import styles from "./calendar.module.css"
import { generateDate, months } from "./function/calendar"
import cn from "./function/cn"
import React, { useState, useEffect } from "react"

export const Calendar2 = ({
  Comparedtoday,
  ComparedstartDate,
  setComparedStartDate,
  ComparedendDate,
  setComparedEndDate,
  ComparedstartDateId,
  setComparedStartDateId,
  ComparedendDateId,
  setComparedEndDateId,
}) => {
  const days = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]

  const [allDays, setAllDays] = useState([])
  useEffect(() => {
    setAllDays(generateDate(Comparedtoday.month(), Comparedtoday.year()))
  }, [Comparedtoday])

  function handleRangeClick(date, id) {
    if (ComparedendDate != null) {
      setComparedStartDateId(id)
      setComparedStartDate(date)
      setComparedEndDateId(null)
      setComparedEndDate(null)
    } else {
      if (ComparedstartDate != null) {
        if (ComparedstartDateId > id) {
          setComparedEndDateId(ComparedstartDateId)
          setComparedEndDate(ComparedstartDate)
          setComparedStartDateId(id)
          setComparedStartDate(date)
        } else {
          setComparedEndDateId(id)
          setComparedEndDate(date)
        }
      } else {
        setComparedStartDateId(id)
        setComparedStartDate(date)
      }
    }
  }
  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.header}`}>
        {days.map((day, index) => {
          return (
            <div key={index} className={`${styles.day}`}>
              {day}
            </div>
          )
        })}
      </div>
      <div className={`${styles.divider}`} />
      <div className={`${styles.mainCalendar}`}>
        {allDays.map((items, index) => {
          return (
            <div key={index} className={`${styles.week}`}>
              {items.map(({ date, currentMonth, Comparedtoday, id }, idx) => {
                if (currentMonth) {
                  return (
                    <div
                      key={idx}
                      className={`${styles.date} ${cn(
                        currentMonth ? "" : "text-gray-400",
                        Comparedtoday ? styles.Comparedtoday : "",
                        id > ComparedstartDateId && id < ComparedendDateId
                          ? styles.dateRange
                          : "",
                        id === ComparedstartDateId || id === ComparedendDateId
                          ? styles.dateSelected
                          : ""
                      )}`}
                      onClick={() => {
                        handleRangeClick(date, id)
                      }}
                    >
                      {date.date()}
                    </div>
                  )
                } else {
                  return <div key={idx} className={`${styles.notThisMonth}`} />
                }
              })}
            </div>
          )
        })}
      </div>
    </div>
  )
}
