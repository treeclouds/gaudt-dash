import React, { useState } from "react"

export const DropdownOriginDestination = (props) => {
  const { children } = props
  const [hide, setHide] = useState(true)
  return (
    <div style={{ position: "relative" }}>
      <div
        style={{
          width: 245,
          height: 55,
          border: " 1px solid #e4e7ec",
          borderRadius: "8px",
          cursor: "pointer",

          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
        onClick={() => setHide(!hide)}
      >
        Select Origin and Destination
      </div>
      {hide ? (
        <></>
      ) : (
        <div
          style={{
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
      )}
    </div>
  )
}
