import React, { useEffect, useState } from "react"
import { FilterDashboard } from "./filterDashboard"
import { BodyDashboard } from "./bodyDashboard"
import Image from "next/image"

export const DashboardFeature = (props) => {
  const [content, setContent] = useState("Traffic Policy")
  const [user, setuser] = useState(props.user)
  const menuList = ["Traffic Policy", "Congestion Trend", "Forecasting"]
  const imageList = [
    "/icons/monitor.svg",
    "/icons/monitor.svg",
    "/icons/monitor.svg",
  ]
  const imageListActive = [
    "/icons/monitorActive.svg",
    "/icons/monitorActive.svg",
    "/icons/monitorActive.svg",
  ]

  useEffect(() => {
    localStorage.setItem("menu", content)
  }, [])

  return (
    <div
      onLoad={() => {
        setuser(`${props.user}`), localStorage.setItem("user", props.user)
      }}
    >
      <div className={props.user == "A" ? "" : "border-top"}>
        <div className=" d-flex border-bottom">
          {menuList.map((data, index) => (
            <div
              key={index}
              className={` mx-5 py-2 ${
                content == data ? "border-bottom border-2 border-primary" : ""
              }`}
            >
              <div
                style={
                  content == `${data}`
                    ? {
                        color: `#625ADF`,
                        fontWeight: `bolder`,
                      }
                    : {}
                }
                onClick={() => {
                  setContent(`${data}`), localStorage.setItem("menu", data)
                }}
              >
                {content == `${data}` ? (
                  <Image
                    alt={imageListActive[index]}
                    src={imageListActive[index]}
                    width={30}
                    height={30}
                  />
                ) : (
                  <Image
                    alt={imageList[index]}
                    src={imageList[index]}
                    width={30}
                    height={30}
                  />
                )}
                {data}
              </div>
            </div>
          ))}
        </div>
      </div>
      <FilterDashboard />
      {props.user ? (
        <BodyDashboard user={props.user} />
      ) : (
        <div className="d-flex justify-content-center">
          <div className="spinner-border " role="status">
            <span className="visually-hidden ">Loading...</span>
          </div>
        </div>
      )}
    </div>
  )
}
