import React, { useState } from "react"
import { TrafficMain } from "./main"
import { TrafficSecondary } from "./secondary"
import styles from "./traffic.module.css"

export const Traffic = ({ filter, setFilter, allRoads }) => {
  return (
    <div className="d-flex">
      <div className={`${styles.main}`}>
        <TrafficMain
          filter={filter}
          setFilter={setFilter}
          allRoads={allRoads}
        />
      </div>
      <TrafficSecondary />
    </div>
  )
}
