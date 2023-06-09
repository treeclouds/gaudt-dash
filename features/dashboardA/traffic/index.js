import React, { useState } from "react";
import Image from "next/image";
import { Table } from "../../../components/table";
import styles from "./traffic.module.css";
import { MonitorTable } from "../../../dummy/monitorTable";
import { CardFrom } from "./components/cardFrom";
import { CardTime } from "./components/cardTime";
import { DropDown } from "../../../components/inputs/dropdown";

// Static Variable
// const headers = ["Pos", "Street Name", "Per Hour"];

const headers = [
  {
    name: "Pos",
    width: "20%",
  },
  {
    name: "Street Name",
    width: "50%",
  },
  {
    name: "Per Hour",
    width: "25%",
  },
];

export const Traffic = () => {
  const [pageTable, setPageTable] = useState(1);
  const data = MonitorTable(pageTable);
  const totalPage = 2; // Dummy total Page
  const [speedFilter, setSpeedFilter] = useState("Average");
  return (
    <div className={`${styles.summary}`}>
      <div>
        {/* Summary Content */}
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
            />
          </div>
        </div>

        <div className="px-4">
          <span style={{ color: "#475467" }}>
            Last Update 11:53 AM, 24 Apr 2023
          </span>
        </div>
        {/* Top Congested Road*/}
        <div
          className={`${styles.body} d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder`}
        >
          <div className={`${styles.title}`}>Top Congested Road</div>
          <div>
            <Image
              alt="/icons/options.svg"
              src={"/icons/options.svg"}
              width={20}
              height={20}
            />
          </div>
        </div>

        {/* Tables */}
        <div
          className={`${styles.body} d-flex justify-content-between px-4 mb-1 pt-3`}
        >
          <Table
            data={data}
            headers={headers}
            page={pageTable}
            totalPage={totalPage}
            setPage={setPageTable}
          />
        </div>
        {/* Congestion Now */}
        <div
          className={`${styles.body} d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder`}
        >
          <div className={`${styles.title}`}>Congestion Now</div>
          <div>
            <Image
              alt="/icons/options.svg"
              src={"/icons/options.svg"}
              width={20}
              height={20}
            />
          </div>
        </div>
        <div
          className={`${styles.body} d-flex justify-content-between px-4 pt-3 fw-bolder`}
        >
          <CardFrom
            data={{
              title: "Median Income",
              colorTitle: "#6c63f0",
              icon: "monitorActive.svg",
              value: "256",
              param: "+40",
              footer: "From Feb 20, 2022 - May 20, 2022",
            }}
          />
        </div>
        <div
          className={`${styles.body} d-flex justify-content-between px-4 pt-3 fw-bolder`}
        >
          <CardTime />
        </div>

        {/* Speed */}
        <div
          className={`${styles.body} d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder`}
        >
          <div className={`${styles.title}`}>Speed</div>
          <div>
            <Image
              alt="/icons/options.svg"
              src={"/icons/options.svg"}
              width={20}
              height={20}
            />
          </div>
        </div>
        <div
          className={`${styles.body} d-flex justify-content-between px-4 pt-3 fw-bolder`}
        >
          <CardFrom
            data={{
              title: "Traffic",
              colorTitle: "#3EA1FD",
              icon: "monitorActiveBlue.svg",
              value: "25,2%",
              param: "+40",
              footer:
                "Traffic congestion or other road obstacles causing delays.",
            }}
          />
        </div>

        {/* Speed Traffic Breakdown */}
        <div
          className={`${styles.body} d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder`}
        >
          <div className={`${styles.title}`}>Speed Traffic Breakdown</div>
        </div>
        <div
          className={`${styles.body} d-flex justify-content-between px-4 pt-3 fw-bolder`}
        >
          <DropDown
            name={speedFilter}
            items={["Average", "Mean", "Sum"]}
            setValue={setSpeedFilter}
          />
        </div>
        <div
          className={`${styles.body} d-flex justify-content-between px-4 pt-3 fw-bolder`}
        >
          <CardFrom
            data={{
              title: "Current Average Inbound Speed",
              colorTitle: "#3EA1FD",
              icon: "monitorActiveBlue.svg",
              value: "20,6 KM",
              footer: "Per Hour",
            }}
          />
        </div>
        <div
          className={`${styles.body} d-flex justify-content-between px-4 pt-3 fw-bolder`}
        >
          <CardFrom
            data={{
              title: "Free Flow Speed",
              colorTitle: "#3EA1FD",
              icon: "monitorActiveBlue.svg",
              value: "25,2 KM",
              footer: "Per Hour",
            }}
          />
        </div>

        {/* Volume */}
        <div
          className={`${styles.body} d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder`}
        >
          <div className={`${styles.title}`}>Volume</div>
          <div>
            <Image
              alt="/icons/options.svg"
              src={"/icons/options.svg"}
              width={20}
              height={20}
            />
          </div>
        </div>

        <div
          className={`${styles.body} d-flex justify-content-between px-4 pt-3 fw-bolder`}
        >
          <CardFrom
            data={{
              title: "V/C Ratio",
              colorTitle: "#12B76A",
              icon: "monitorActiveGreen.svg",
              value: "0,96",
              param: "+12,5",
              footer: "V/C Ratio ideal is less than 0,85",
            }}
          />
        </div>

        <div
          className={`${styles.body} d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder`}
        >
          <div className={`${styles.title}`}>V/C Ratio Breakdown</div>
          <div>
            <Image
              alt="/icons/options.svg"
              src={"/icons/options.svg"}
              width={20}
              height={20}
            />
          </div>
        </div>

        <div
          className={`${styles.body} d-flex justify-content-between px-4 pt-3 fw-bolder`}
        >
          <CardFrom
            data={{
              title: "Total Volume Vehicle",
              colorTitle: "#12B76A",
              icon: "monitorActiveGreen.svg",
              value: "252,0 M",
            }}
          />
        </div>

        <div
          className={`${styles.body} d-flex justify-content-between px-4 fw-bolder`}
        >
          <CardFrom
            data={{
              title: "Total Volume Inbound",
              colorTitle: "#12B76A",
              icon: "monitorActiveGreen.svg",
              value: "121,4 M",
            }}
          />
        </div>

        <div
          className={`${styles.body} d-flex justify-content-between px-4 fw-bolder`}
        >
          <CardFrom
            data={{
              title: "Total Volume Outbound",
              colorTitle: "#12B76A",
              icon: "monitorActiveGreen.svg",
              value: "130,5 M",
            }}
          />
        </div>

        <div
          className={`${styles.body} d-flex justify-content-between px-4 fw-bolder`}
        >
          <CardFrom
            data={{
              title: "Maximum Road Capacity",
              colorTitle: "#12B76A",
              icon: "monitorActiveGreen.svg",
              value: "25,2",
            }}
          />
        </div>
      </div>
    </div>
  );
};
