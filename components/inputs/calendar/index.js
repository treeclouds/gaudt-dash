import styles from "./calendar.module.css";
import { generateDate, months } from "./function/calendar";
import cn from "./function/cn";
import React, { useState, useEffect } from "react";

export const Calendar = ({today, startDate, setStartDate, endDate, setEndDate, startDateId, setStartDateId, endDateId, setEndDateId}) => {
  const days = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  
  const [allDays, setAllDays] = useState([]);
  useEffect(() => {
    setAllDays(generateDate(today.month(), today.year()));
  }, [today]);

  function handleRangeClick(date, id) {
    if (endDate != null) {
      setStartDateId(id);
      setStartDate(date);
      setEndDateId(null);
      setEndDate(null);
    } else {
      if (startDate != null) {
        if (startDateId > id) {
          setEndDateId(startDateId);
          setEndDate(startDate);
          setStartDateId(id);
          setStartDate(date);
        } else {
          setEndDateId(id);
          setEndDate(date);
        }
      } else {
        setStartDateId(id);
        setStartDate(date);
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
          );
        })}
      </div>
      <div className={`${styles.divider}`} />
      <div className={`${styles.mainCalendar}`}>
        {allDays.map((items, index) => {
          return (
            <div key={index} className={`${styles.week}`}>
              {items.map(({ date, currentMonth, today, id }, idx) => {
                if (currentMonth) {
                  return (
                    <div
                      key={idx}
                      className={`${styles.date} ${cn(
                        currentMonth ? "" : "text-gray-400",
                        today ? styles.today : "",
                        id > startDateId && id < endDateId
                          ? styles.dateRange
                          : "",
                        id === startDateId || id === endDateId
                          ? styles.dateSelected
                          : ""
                      )}`}
                      onClick={() => {
                        handleRangeClick(date, id);
                      }}
                    >
                      {date.date()}
                    </div>
                  );
                } else {
                  return <div key={idx} className={`${styles.notThisMonth}`} />;
                }
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
};
