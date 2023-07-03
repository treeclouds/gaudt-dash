import React, { useState, useEffect } from "react"
import Image from "next/image"
import { Table } from "../../../components/table"
import styles from "./traffic.module.css"
import { MonitorTable } from "../../../dummy/monitorTable"
import { CardFrom } from "./components/cardFrom"
import { CardTime } from "./components/cardTime"
import { DropDown } from "../../../components/inputs/dropdown"
import { Map } from "../../../components/map"
import MapAlternative from "../../../components/mapAlternative"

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
]

export const Traffic = ({ filter }) => {
  const [pageTable, setPageTable] = useState(1)
  const data = MonitorTable(pageTable)
  const totalPage = 2 // Dummy total Page
  const [speedFilter, setSpeedFilter] = useState("Inbound")

  useEffect(() => {
    // console.log(filter)
  }, [filter])

  return (
    <div className={`${styles.body}`}>
      <div className={`${styles.leftContent}`}>
        {/* <Map /> */}
        <MapAlternative menu={"Congestion Trend"} filter={filter} />
      </div>
      <div className={`${styles.rightContent}`}>
        <div className={`${styles.summary}`}>
          <div className={`${styles.summaryBox}`}>
            <div className={`${styles.summaryHeader}`}>
              <div className={`${styles.summaryTitle}`}>Summary</div>
              <div className={`${styles.summaryIcon}`}>
                <Image
                  alt="/icons/options.svg"
                  src={"/icons/options.svg"}
                  width={20}
                  height={20}
                  style={{ cursor: "pointer" }}
                />
              </div>
            </div>
            <div className={`${styles.summaryFooter}`}>
              Last Update 11:53 AM, 24 Apr 2023
            </div>
          </div>
        </div>

        <div className={`${styles.title}`}>
          Top Congested Road
          <div className={`${styles.summaryIcon}`}>
            <Image
              alt="/icons/options.svg"
              src={"/icons/options.svg"}
              width={20}
              height={20}
              style={{ cursor: "pointer" }}
            />
          </div>
        </div>

        <div className={`${styles.content}`}>
          <Table
            data={data}
            headers={headers}
            page={pageTable}
            totalPage={totalPage}
            setPage={setPageTable}
          />
        </div>
        <div className={`${styles.content}`}>
          <div className={`${styles.titleIcon}`}>
            <div className={`${styles.titleIconLeft}`}>
              <Image
                alt="/icons/monitorActive.svg"
                src={"/icons/monitorActive.svg"}
                width={20}
                height={20}
              />
              <div className={`${styles.titleLeft}`}>Congestion Now</div>
            </div>
            <Image
              alt="/icons/options.svg"
              src={"/icons/options.svg"}
              width={20}
              height={20}
              style={{ cursor: "pointer" }}
            />
          </div>
        </div>

        <div className={`${styles.contentCard}`}>
          <CardFrom
            data={{
              title: "Median Income",
              colorTitle: "#6c63f0",
              value: "256",
              param: "+40",
              footer: "From Feb 20, 2022 - May 20, 2022",
            }}
          />
        </div>

        <div className={`${styles.contentCard}`}>
          <CardTime />
        </div>

        <div className={`${styles.content}`}>
          <div className={`${styles.titleIcon}`}>
            <div className={`${styles.titleIconLeft}`}>
              <Image
                alt="/icons/monitorActiveBlue.svg"
                src={"/icons/monitorActiveBlue.svg"}
                width={20}
                height={20}
              />
              <div className={`${styles.titleLeft}`}>Speed</div>
            </div>
            <Image
              alt="/icons/options.svg"
              src={"/icons/options.svg"}
              width={20}
              height={20}
              style={{ cursor: "pointer" }}
            />
          </div>
        </div>

        <div className={`${styles.contentCard}`}>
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

        <div className={`${styles.content}`}>
          <div className={`${styles.summaryTitle}`}>
            Speed Traffic Breakdown
          </div>
        </div>

        <div className={`${styles.content}`}>
          <DropDown
            name={speedFilter}
            items={["Inbound", "Outbound", "Compare"]}
            setValue={setSpeedFilter}
          />
        </div>

        <div className={`${styles.contentCard}`}>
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

        <div className={`${styles.contentCard}`}>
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
        <div className={`${styles.content}`}>
          <div className={`${styles.titleIcon}`}>
            <div className={`${styles.titleIconLeft}`}>
              <Image
                alt="/icons/monitorActiveGreen.svg"
                src={"/icons/monitorActiveGreen.svg"}
                width={20}
                height={20}
              />
              <div className={`${styles.titleLeft}`}>Volume</div>
            </div>
            <Image
              alt="/icons/options.svg"
              src={"/icons/options.svg"}
              width={20}
              height={20}
              style={{ cursor: "pointer" }}
            />
          </div>
        </div>
        <div className={`${styles.contentCard}`}>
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

        <div className={`${styles.content}`}>
          <div className={`${styles.summaryTitle}`}>
            Speed Traffic Breakdown
          </div>
        </div>

        <div className={`${styles.volumeContent}`}>
          <CardFrom
            data={{
              title: "Total Volume Vehicle",
              colorTitle: "#12B76A",

              value: "252,0 M",
            }}
          />
          <CardFrom
            data={{
              title: "Total Volume Inbound",
              colorTitle: "#12B76A",

              value: "121,4 M",
            }}
          />
          <CardFrom
            data={{
              title: "Total Volume Outbond",
              colorTitle: "#12B76A",

              value: "130,5 M",
            }}
          />
          <CardFrom
            data={{
              title: "Maximum Road Capacity",
              colorTitle: "#12B76A",
              value: "25,2%",
            }}
          />
        </div>
      </div>
    </div>
  )
}
