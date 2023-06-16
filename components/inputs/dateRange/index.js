import { useState } from "react";
import { Calendar } from "../calendar";
import styles from "./daterange.module.css";
import { months } from "../calendar/function/calendar";
import dayjs from "dayjs";
import Image from "next/image";
export const DateRangePicker = ({
  startDate,
  setStartDate,
  endDate,
  setEndDate,
}) => {
  const currentDate = dayjs();
  const today = currentDate;
  const [startDateId, setStartDateId] = useState();
  const [endDateId, setEndDateId] = useState();

  // Function for Clear Date Range Catch
  function handleClose() {
    setStartDate(null);
    setEndDate(null);
    setStartDateId(null);
    setEndDateId(null);
  }
  
  return (
    <>
      <div
        className={`${styles.inputBox}`}
        data-bs-toggle="modal"
        data-bs-target="#staticBackdrop"
      >
        <div className={`${styles.content}`}>
          {startDate != null ? (
            <>
              {startDate.date()} {months[currentDate.month()]}
            </>
          ) : null}{" "}
          -{" "}
          {endDate != null ? (
            <>
              {endDate.date()} {months[currentDate.month()]}
            </>
          ) : null}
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
      <div
        className="modal fade"
        id="staticBackdrop"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
        tabindex="-1"
        aria-labelledby="staticBackdropLabel"
        aria-hidden="true"
      >
        <div
          className={`modal-dialog modal-dialog-centered`}
          style={{ width: "320px" }}
        >
          <div className={`modal-content`}>
            <div className={`${styles.container} modal-body`}>
              <div className={`${styles.header}`}>
                <div className={`${styles.dateBox}`}>
                  <div className={`${styles.boxInput}`}>
                    {startDate != null ? (
                      <div className={`${styles.datePicked}`}>
                        {startDate.date()} {months[currentDate.month()]}
                      </div>
                    ) : (
                      <div className={`${styles.datePicked}`}>Start Date</div>
                    )}
                  </div>
                </div>
                <div className={`${styles.dateBox}`}>
                  <div className={`${styles.boxInput}`}>
                    {endDate != null ? (
                      <div className={`${styles.datePicked}`}>
                        {endDate.date()} {months[currentDate.month()]}
                      </div>
                    ) : (
                      <div className={`${styles.datePicked}`}>End Date</div>
                    )}
                  </div>
                </div>
              </div>
              {/* Calendar Component */}
              <div className={`${styles.calendar}`}>
                <div className={`${styles.currentMonth}`}>
                  <div className={`${styles.textCurrentMonth}`}>
                    {months[currentDate.month()]} {currentDate.year()}
                  </div>
                </div>
                {/* Content for Day of this Month */}
                <Calendar
                  today={today}
                  startDate={startDate}
                  setStartDate={setStartDate}
                  endDate={endDate}
                  setEndDate={setEndDate}
                  startDateId={startDateId}
                  setStartDateId={setStartDateId}
                  endDateId={endDateId}
                  setEndDateId={setEndDateId}
                />
              </div>
              <div className={`${styles.footer}`}>
                <div
                  className={`${styles.btnClose}`}
                  data-bs-dismiss="modal"
                  onClick={() => {
                    handleClose();
                  }}
                >
                  Close
                </div>
                <div className={`${styles.btnApply}`} data-bs-dismiss="modal">
                  Apply
                </div>
              </div>
              {/* Footer Action */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
