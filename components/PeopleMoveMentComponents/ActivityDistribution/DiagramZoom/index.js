import React from "react"
import CardChart from "../../../CardChart"

export const DiagramZoom = ({
  showDiagram,
  setShowDiagram,
  height,
  width,
  option,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        width: "100vw",
        height: "100vh",
        backgroundColor: "white",
        zIndex: 3000,
        top: 0,
        padding: 10,
      }}
    >
      <div
        className="btn btn-danger"
        style={{
          position:'sticky',
          top:20,
          zIndex:999,
          cursor:"pointer" 
        }}
        onClick={() => setShowDiagram(!showDiagram)}
      >
        Close
      </div>
      <CardChart height={height} option={option} width={width} />
    </div>
  )
}
