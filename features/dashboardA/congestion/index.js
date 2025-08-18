import React, { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./congestion.module.css";
import { SwitchContent1 } from "../../../components/inputs/switchContent1";
import { Speed } from "./speed";
import { Volume } from "./volume";
import { Cost } from "./cost";
import MapAlternative from "../../../components/mapAlternative";
import { formatDate } from "../formatDate";

export const Congestion = ({
  count,
  filter,
  allData,
  isCompare,
  setIsCompare,
  CongestionPos,
  setCongestionPos,
  speedPos,
  setSpeedPos,
  volumePos,
  setVolumePos,
  costPos,
  setCostPos,
}) => {
  const submenu = ["Speed", "Volume", "Cost"];

  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function prepareData() {
      try {
        setLoading(true);
        if (allData?.features?.length > 0) {
          const dateStr = formatDate(
            allData.features[0].properties.ts_unix * 1000
          );
          setDate(
            `${dateStr.toString().split(", ")[2]}, ${
              dateStr.toString().split(", ")[0]
            } ${dateStr.toString().split(", ")[1]}`
          );
        } else {
          setDate("");
        }
      } catch (error) {
        console.error("Error processing congestion data:", error);
        setDate("");
      } finally {
        setLoading(false);
      }
    }
    prepareData();
  }, [allData, speedPos, volumePos, costPos, filter]);

  if (loading) {
    return <div className={styles.loading}>Loading congestion data...</div>;
  }

  return (
    <div className={styles.body}>
      <div className={styles.leftContent}>
        <MapAlternative
          count={count}
          filter={filter.length > 1 ? [filter[1]] : filter}
        />
      </div>
      <div className={styles.rightContent}>
        <div className={styles.summary}>
          <div className="d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder">
            <div className={styles.title}>Summary</div>
          </div>
          <div className={`px-4 ${styles.lastUpdate}`}>
            <span>{date ? `Last Update ${date}` : "No date available"}</span>
          </div>
          <div className="d-flex fw-bolder mt-4">
            <SwitchContent1
              items={submenu}
              pos={CongestionPos}
              setPos={setCongestionPos}
            />
          </div>

          {CongestionPos === 0 ? (
            <Speed
              isCompare={isCompare}
              setIsCompare={setIsCompare}
              pos={speedPos}
              setPos={setSpeedPos}
              filters={filter}
            />
          ) : CongestionPos === 1 ? (
            <Volume
              isCompare={isCompare}
              setIsCompare={setIsCompare}
              pos={volumePos}
              setPos={setVolumePos}
              filters={filter}
            />
          ) : (
            <Cost
              isCompare={isCompare}
              setIsCompare={setIsCompare}
              pos={costPos}
              setPos={setCostPos}
              filters={filter}
            />
          )}
        </div>
      </div>
    </div>
  );
};
