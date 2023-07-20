import React, { useEffect, useState } from "react"
import styles from "./sencondary.module.css"
import Image from "next/image"
import { Table } from "../../../../components/table"
import { MonitorTable } from "../../../../dummy/monitorTable"
import { CraouselMap } from "../../../../components/carousel/map"

// Static Variable
// const headers = ["Pos", "Street Name", "Per Hour"];

const headers = [
  {
    name: "Rank",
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

export const ForecastingSecondary = () => {
  const [pageTable, setPageTable] = useState(1)
  const [data, setData] = useState(undefined)

  const totalPage = 2 // Dummy total Page
  useEffect(() => {
    async function monitorTable() {
      const getData = await MonitorTable(pageTable)
      setData(getData)
    }
    console.log(pageTable)
    monitorTable()
  }, [pageTable])

  return (
    <div className={`${styles.summary}`}>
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
            style={{ cursor: "pointer" }}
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
      <div className={`${styles.body} justify-content-between px-4 mb-1 pt-3`}>
        <CraouselMap />
      </div>
    </div>
  )
}
