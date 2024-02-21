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
      style={showDiagram ? 
        {
          display: 'block',
          position: "fixed",
          width: "100%",
          height: "100%",
          backgroundColor: "white",
          zIndex: 3000,
          top: 0,
          padding: 10,
        } : {
          display: 'none'
        }
      }
    >
      <div
        className="btn btn-danger"
        style={{
          position:'absolute',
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
