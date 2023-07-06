import React, { useState } from "react"
import Image from "next/image"
import { SwitchContent1 } from "../../../components/inputs/switchContent1"
import styles from "./forecasting.module.css"
import { Speed } from "./speed"
import { Volume } from "./volume"
import { Map } from "../../../components/map"
import MapAlternative from "../../../components/mapAlternative"

export const Forecasting = ({ filter }) => {
  const [pos, setPos] = useState(0)
  const submenu = ["Speed", "Volume"]
  return (
    <div className={`${styles.body}`}>
      <div className={`${styles.leftContent}`}>
        <MapAlternative
          menu={"Forecasting"}
          submenu={submenu[pos]}
          filter={filter.length > 1 ? [filter[1]] : filter}
        />
      </div>
      <div className={`${styles.rightContent}`}>
        <div className={`${styles.summary}`}>
          <div
            className={`${styles.body} d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder`}
          >
            <div className={`${styles.title}`}>Summary</div>
            <div>
              <Image
                alt="/icons/options.svg"
                src={"/icons/options.svg"}
                width={20}
                height={20}
                style={{ cursor: "pointer" }}
              />
            </div>
          </div>
          <div className="px-4">
            <span style={{ color: "#475467" }}>
              Last Update 11:53 AM, 24 Apr 2023
            </span>
          </div>
          <div className={`d-flex fw-bolder mt-4`}>
            <SwitchContent1 items={submenu} pos={pos} setPos={setPos} />
          </div>
          {pos === 0 ? <Speed /> : <Volume />}
        </div>
      </div>
    </div>
  )
}
