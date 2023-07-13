import { useEffect, useState } from "react"
import { Calendar } from "../calendar"
import styles from "./daterange.module.css"
import { months, simpleMonths } from "../calendar/function/calendar"
import dayjs from "dayjs"
import Image from "next/image"
import { getDate2 } from "../../../features/dashboardA/formatDate"
import { getEchartsData, getEchartsDummy, volumeData } from "../../../api"
export const DateRangePicker = ({
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  CongestionData,
  setCongestionData,
  condition,
  based,
}) => {
  const currentDate = dayjs()
  const today = currentDate
  const [startDateId, setStartDateId] = useState()
  const [endDateId, setEndDateId] = useState()
  const [isVisible, setIsVisible] = useState(false)
  // Function for Clear Date Range Catch
  function handleClose() {
    setIsVisible(false)
    setStartDate(null)
    setEndDate(null)
    setStartDateId(null)
    setEndDateId(null)
  }
  // console.log(condition ? condition.split("ly")[0].toLowerCase() : "")
  function handleApply() {
    try {
      const con = condition.split("ly")[0].toLowerCase()
      if ((startDate !== undefined) & (endDate !== undefined)) {
        const start = getDate2(startDate["$d"].toString()).split(" ")
        const end = getDate2(endDate["$d"].toString()).split(" ")
        async function getData() {
          const data = await Promise.all([
            getEchartsDummy("vol", con),
            getEchartsDummy("speed", con),
            getEchartsDummy("cost", con),
            volumeData("vol", con),
          ])
          // console.log(data)
          if (data) {
            const cobaData = data[3].dataset.source[0].map((a, i) => {
              return { [a]: data[3].dataset.source.map((a) => a[i]).slice(1) }
            })

            console.log({
              volumeTest: [
                cobaData[0].Time,
                {
                  ...cobaData[1],
                  ...cobaData[2],
                  ...cobaData[3],
                  ...cobaData[4],
                  ...cobaData[5],
                  ...cobaData[6],
                  ...cobaData[7],
                  ...cobaData[8],
                  ...cobaData[9],
                },
              ],
            })

            setCongestionData({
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
              volumeTest: [
                cobaData[0].Time,
                {
                  ...cobaData[1],
                  ...cobaData[2],
                  ...cobaData[3],
                  ...cobaData[4],
                  ...cobaData[5],
                  ...cobaData[6],
                  ...cobaData[7],
                  ...cobaData[8],
                  ...cobaData[9],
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

  useEffect(() => {
    if (condition) {
      handleApply()
    }
  }, [condition])

  return (
    <>
      <div
        className={`${styles.inputBox}`}
        onClick={() => {
          setIsVisible(!isVisible)
        }}
      >
        <div className={`${styles.content}`}>
          {startDate != null ? (
            <>
              {startDate.date()} {simpleMonths[currentDate.month()]}
            </>
          ) : null}{" "}
          -{" "}
          {endDate != null ? (
            <>
              {endDate.date()} {simpleMonths[currentDate.month()]}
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
