import { useEffect, useState } from "react"
import { Calendar2 } from "../calendar2"
import styles from "./daterange.module.css"
import { months, simpleMonths } from "../calendar/function/calendar"
import dayjs from "dayjs"
import Image from "next/image"
import { getDate2 } from "../../../features/dashboardA/formatDate"
import { getEchartsData, getEchartsDummy } from "../../../api"
export const DateRangePicker2 = ({
  ComparedstartDate,
  setComparedStartDate,
  ComparedendDate,
  setComparedEndDate,
  ComparedCongestionData,
  setComparedCongestionData,
  condition,
  // based,
}) => {
  const currentDate = dayjs()
  const Comparedtoday = currentDate
  const [ComparedstartDateId, setComparedStartDateId] = useState()
  const [ComparedendDateId, setComparedEndDateId] = useState()
  const [isVisible, setIsVisible] = useState(false)
  // Function for Clear Date Range Catch
  function handleClose() {
    setIsVisible(false)
    setComparedStartDate(null)
    setComparedEndDate(null)
    setComparedStartDateId(null)
    setComparedEndDateId(null)
  }
  // console.log(condition ? condition.split("ly")[0].toLowerCase() : "")
  function handleApply() {
    try {
      const con = condition.split("ly")[0].toLowerCase()
      if ((ComparedstartDate !== undefined) & (ComparedendDate !== undefined)) {
        const start = getDate2(ComparedstartDate["$d"].toString()).split(" ")
        const end = getDate2(ComparedendDate["$d"].toString()).split(" ")
        async function getData() {
          const data = await Promise.all([
            getEchartsDummy("vol", con),
            getEchartsDummy("speed", con),
            getEchartsDummy("cost", con),
          ])
          // console.log(data)
          if (data[0]) {
            setComparedCongestionData({
              volume: [
                data[0].dataset.source.map((a) => a[0]).slice(1),
                {
                  Inbound: data[0].dataset.source.map((a) => a[1]).slice(1),
                  Outbound: data[0].dataset.source.map((a) => a[2]).slice(1),
                  Combine: data[0].dataset.source.map((a) => a[3]).slice(1),
                },
              ],
              speed: [
                data[1].dataset.source.map((a) => a[0]).slice(1),
                {
                  Inbound: data[1].dataset.source.map((a) => a[1]).slice(1),
                  Outbound: data[1].dataset.source.map((a) => a[2]).slice(1),
                  Combine: data[1].dataset.source.map((a) => a[3]).slice(1),
                },
              ],
              cost: [
                data[2].dataset.source.map((a) => a[0]).slice(1),
                {
                  Inbound: data[2].dataset.source.map((a) => a[1]).slice(1),
                  Outbound: data[2].dataset.source.map((a) => a[2]).slice(1),
                  Combine: data[2].dataset.source.map((a) => a[3]).slice(1),
                },
              ],
            })
          }
        }
        getData()
      }
    } catch (error) {
      console.log(error)
    }
    setIsVisible(false)
  }

  // useEffect(() => {
  //   if (condition) {
  //     handleApply()
  //   }
  // }, [condition])

  return (
    <>
      <div
        className={`${styles.inputBox}`}
        onClick={() => {
          setIsVisible(!isVisible)
        }}
      >
        <div className={`${styles.content}`}>
          {ComparedstartDate != null ? (
            <>
              {ComparedstartDate.date()} {simpleMonths[currentDate.month()]}
            </>
          ) : null}{" "}
          -{" "}
          {ComparedendDate != null ? (
            <>
              {ComparedendDate.date()} {simpleMonths[currentDate.month()]}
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
      {isVisible ? (
        <div>
          <div style={{ width: "320px", position: "absolute", zIndex: "1" }}>
            <div>
              <div className={`${styles.container}`}>
                <div className={`${styles.header}`}>
                  <div className={`${styles.dateBox}`}>
                    <div className={`${styles.boxInput}`}>
                      {ComparedstartDate != null ? (
                        <div className={`${styles.datePicked}`}>
                          {ComparedstartDate.date()}{" "}
                          {months[currentDate.month()]}
                        </div>
                      ) : (
                        <div className={`${styles.datePicked}`}>Start Date</div>
                      )}
                    </div>
                  </div>
                  <div className={`${styles.dateBox}`}>
                    <div className={`${styles.boxInput}`}>
                      {ComparedendDate != null ? (
                        <div className={`${styles.datePicked}`}>
                          {ComparedendDate.date()} {months[currentDate.month()]}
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
                  <Calendar2
                    Comparedtoday={Comparedtoday}
                    ComparedstartDate={ComparedstartDate}
                    setComparedStartDate={setComparedStartDate}
                    ComparedendDate={ComparedendDate}
                    setComparedEndDate={setComparedEndDate}
                    ComparedstartDateId={ComparedstartDateId}
                    setComparedStartDateId={setComparedStartDateId}
                    ComparedendDateId={ComparedendDateId}
                    setComparedEndDateId={setComparedEndDateId}
                  />
                </div>
                <div className={`${styles.footer}`}>
                  <div
                    className={`${styles.btnClose}`}
                    onClick={() => {
                      handleClose()
                    }}
                  >
                    Close
                  </div>
                  <div
                    className={`${styles.btnApply}`}
                    onClick={() => {
                      handleApply()
                    }}
                  >
                    Apply
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
