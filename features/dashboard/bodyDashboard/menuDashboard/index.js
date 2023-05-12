import React, { useState } from "react";
import { Monitor } from "./Monitor";
import { Trend } from "./Trend";
import { Forecasting } from "./Forecasting";
import Image from "next/image";

export const MenuDashboard = () => {
  const [menu, setMenu] = useState("Monitor");
  return (
    <>
      <div className="d-flex justify-content-between px-4 mb-1 fw-bolder">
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
      <div className=" d-flex mb-4">
        <div
          className={`text-center p-3 border  ${
            menu == "Monitor"
              ? " border-bottom-0 border-start-0 border-end-0"
              : "border-end-0"
          }`}
          style={
            menu == "Monitor"
              ? {
                  width: "33.3%",
                  color: "#625ADF",
                  fontWeight: "bolder",
                }
              : {
                  width: "33.3%",
                  color: "#475467",
                  borderBottom: "1px solid #D0D5DD",
                }
          }
        >
          <div onClick={() => setMenu("Monitor")}>
            {menu == "Monitor" ? (
              <Image
                alt="/icons/monitorActive.svg"
                src={"/icons/monitorActive.svg"}
                width={30}
                height={30}
              />
            ) : (
              <Image
                alt="/icons/monitor.svg"
                src={"/icons/monitor.svg"}
                width={30}
                height={30}
              />
            )}
            <br />
            Monitor
          </div>
        </div>
        <div
          className={`text-center p-3 border  ${
            menu == "Trend" ? " border-bottom-0  border-end-0" : "border-end-0"
          }`}
          style={
            menu == "Trend"
              ? {
                  width: "33.3%",
                  color: "#625ADF",
                  fontWeight: "bolder",
                }
              : {
                  width: "33.3%",
                  color: "#475467",
                  borderBottom: "1px solid #D0D5DD",
                }
          }
        >
          <span onClick={() => setMenu("Trend")}>
            {menu == "Trend" ? (
              <Image
                alt="/icons/monitorActive.svg"
                src={"/icons/monitorActive.svg"}
                width={30}
                height={30}
              />
            ) : (
              <Image
                alt="/icons/monitor.svg"
                src={"/icons/monitor.svg"}
                width={30}
                height={30}
              />
            )}
            <br />
            Trend
          </span>
        </div>
        <div
          className={`text-center p-3 border  ${
            menu == "Forecasting" ? " border-bottom-0  border-end-0" : ""
          }`}
          style={
            menu == "Forecasting"
              ? {
                  width: "33.3%",
                  color: "#625ADF",
                  fontWeight: "bolder",
                }
              : {
                  width: "33.3%",
                  color: "#475467",
                  borderBottom: "1px solid #D0D5DD",
                }
          }
        >
          <span onClick={() => setMenu("Forecasting")}>
            {menu == "Forecasting" ? (
              <Image
                alt="/icons/monitorActive.svg"
                src={"/icons/monitorActive.svg"}
                width={30}
                height={30}
              />
            ) : (
              <Image
                alt="/icons/monitor.svg"
                src={"/icons/monitor.svg"}
                width={30}
                height={30}
              />
            )}
            <br />
            Forecasting
          </span>
        </div>
      </div>
      <div className="px-4">
        {menu == "Monitor" ? (
          <Monitor />
        ) : menu == "Trend" ? (
          <Trend />
        ) : (
          <Forecasting />
        )}
      </div>
    </>
  );
};
