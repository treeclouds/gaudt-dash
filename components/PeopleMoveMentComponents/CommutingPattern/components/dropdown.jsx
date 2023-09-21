import Image from "next/image"
import React, { useState } from "react"
import { useEffect } from "react"
import styles from "./dropdown.module.css"

export const DropdownOriginDestination = (props) => {
  const { children, origin, destination, items } = props
  const [hide, setHide] = useState(true)
  useEffect(() => {}, [props])

  return (
    <div style={{ position: "relative" }}>
      <div
        style={{
          color: origin && destination ? "" : "var(--gray-400, #98a2b3)",
          border: hide ? "" : "1px solid #625ADF",
          boxShadow: hide ? "" : "#625ADF 0px 1px 5px",
        }}
        className={`${styles.Box}`}
        onClick={() => setHide(!hide)}
      >
        {origin && destination
          ? `${(origin + " - " + destination).slice(0, 18)}...`
          : "All Jakarta"}
        <div>
          <Image
            alt="/icons/drop.svg"
            src={"/icons/drop.svg"}
            width={13}
            height={13}
          />
        </div>
      </div>

      <div
        style={{
          display: hide ? "none" : "initial",
          zIndex: 1000,
          position: "absolute",
          top: 60,
          backgroundColor: "white",
          width: 265,
          padding: "0px 10px",
          borderRadius: "8px",
          boxShadow: "rgba(0, 0, 0, 0.16) 0px 1px 4px",
        }}
      >
        {children}
        <div
          style={{
            height: 50,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            margin: "10px 0",
            backgroundColor: "#625ADF",
            fontWeight: 600,
            color: "white",
            fontSize: 16,
            border: " 1px solid #e4e7ec",
            borderRadius: "8px",
            cursor: "pointer",
          }}
          onClick={() => setHide(!hide)}
        >
          Close
        </div>
      </div>
    </div>
  )
}
