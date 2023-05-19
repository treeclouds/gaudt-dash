import React, { useState } from "react"
import Image from "next/image"
import { Monitor } from "./Monitor"
import { Trend } from "./Trend"
import { Forecasting } from "./Forecasting"

export const CombinedMenu = (props) => {
  const [content, setContent] = useState("Monitor")
  const menuList = ["Monitor", "Trend", "Forecasting"]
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
  return (
    <div className={props.user == "A" ? "" : "border-top"}>
      <div className=" d-flex mb-4">
        {menuList.map((data, index) => (
          <div key={index}>
            {
              <div
                className={`text-center p-3 border  ${
                  content == `${data}`
                    ? ` border-bottom-0 border-end-0  border-top-0 ${
                        index == 0 ? "border-start-0" : ""
                      }`
                    : `border-end-0 border-top-0 ${
                        index == 0 ? "border-start-0" : ""
                      }`
                }`}
                style={
                  content == `${data}`
                    ? {
                        width: `33.3%`,
                        color: `#625ADF`,
                        fontWeight: `bolder`,
                      }
                    : {
                        width: `33.3%`,
                        color: `#475467`,
                        borderBottom: `1px solid #D0D5DD`,
                      }
                }
              >
                <div onClick={() => setContent(`${data}`)}>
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
                  <br />
                  {data}
                </div>
              </div>
            }
          </div>
        ))}
      </div>
      <div className="px-4">
        {content == "Monitor" ? (
          <Monitor />
        ) : content == "Trend" ? (
          <Trend />
        ) : (
          <Forecasting />
        )}
      </div>
    </div>
  )
}
