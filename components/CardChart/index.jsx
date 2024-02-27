import Image from "next/image"
import { Card, Title } from "./element"
import ReactEcharts from "echarts-for-react"
import { useState } from "react"

const CardChart = ({ title, icon, option, height, show, setShow, width }) => {
  return (
    <Card>
      <Title className="t16-bold">
        <label>{title || ""}</label>
        {icon ? (
          <Image
            onClick={() => setShow(!show)}
            style={{
              cursor: "pointer",
            }}
            src={icon}
            alt="Icon"
            width={14}
            height={14}
          />
        ) : null}
        {title === "Cluster Distribution" && show ? (
          <div
            style={{
              width: 326,
              backgroundColor: "white",
              position: "absolute",
              top: 242,
              left: 220,
              padding: 12,
              zIndex: 100,
              borderRadius: 8,
              boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
            }}
          >
            <span
              style={{
                fontWeight: 500,
                fontSize: 12,
              }}
            >
              Cluster Distribution Method
            </span>
            <br />
            <span
              style={{
                fontWeight: 400,
                fontSize: 12,
              }}
            >
              An approach used to categorize and analyze data points by grouping
              them into clusters based on their similarities. Clusters are
              formed by identifying patterns, relationships, or common
              characteristics among the data points.
            </span>
            <br />
            <span
              style={{
                fontWeight: 500,
                fontSize: 12,
                color: "#625ADF",
                textDecoration: "underline",
              }}
            >
              Learn More About our Methodology
            </span>
          </div>
        ) : null}
      </Title>
      <ReactEcharts
        style={{
          margin: 0,
          padding: 0,
          width: width ? width : "100%",
          height: height ? height : "364px",
        }}
        option={option ? option : {}}
        notMerge={true}
      />
    </Card>
  )
}

export default CardChart
