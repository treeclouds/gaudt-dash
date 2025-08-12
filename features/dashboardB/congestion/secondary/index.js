import React, { useEffect, useState } from "react";
import styles from "./sencondary.module.css";
import Image from "next/image";
import { Table } from "../../../../components/table";
import { CraouselMap } from "../../../../components/carousel/map";
import { MonitorTable } from "../../../../api";
import { useSharedState } from "../../../../context/SharedStateContext";

// Static Variable
// const headers = ["Pos", "Street Name", "Per Hour"];

const headers = [
  {
    name: "Rank",
    width: "20%",
    textAlign: "left",
  },
  {
    name: "Street Name",
    width: "50%",
    textAlign: "left",
  },
  {
    name: "Per Hour",
    width: "30%",
    textAlign: "right",
  },
];

export const CongestionSecondary = () => {
  const [pageTable, setPageTable] = useState(1);
  const [data, setData] = useState([]);
  const rowPage = 5;
  const totalPage = 2; // Dummy total Page
  const { sharedValue } = useSharedState();
  async function monitorTable(value) {
    const getData = await MonitorTable(pageTable, "", value);
    setData(getData);
  }

  useEffect(() => {
    monitorTable(sharedValue);
  }, [sharedValue]);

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
            className="hidden"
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
          rowPage={rowPage}
        />
      </div>
      <div className={`${styles.body} justify-content-between px-4 mb-1 pt-3`}>
        <CraouselMap />
      </div>
    </div>
  );
};
