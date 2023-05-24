import Image from "next/image"
import { Forecasting } from "../../combined/Forecasting"
import { TrafficPolicy } from "../../combined/TrafficPolicy"
import { CongestionTrend } from "../../combined/CongestionTrend"
import {CongesTable} from "../../combined/Monitor/Table/index"
export const MenuB = (props) => {
  
  
  return (
    <div>
      <div className="d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder">
        <div>Summary</div>
        <div>
          <Image
            alt="/icons/options.svg"
            src={"/icons/options.svg"}
            width={20}
            height={20}
          />
        </div>
      </div>
      <div className="px-4 mb-4 ">
        <span style={{ color: "#475467" }}>
          Last Update 11:53 AM, 24 Apr 2023
        </span>
      </div>
      <div className="container">
        {localStorage.getItem("menu") == "Forecasting" ? (
          <Forecasting />
        ) : localStorage.getItem("menu") == "Congestion Trend" ? (
          <CongestionTrend />
        ) : (
          
        <TrafficPolicy user={props.user} />
        )}
      </div>
    </div>
  )
}
