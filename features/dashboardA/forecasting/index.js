import React, { useEffect, useState } from "react";
import Image from "next/image";
import { SwitchContent1 } from "../../../components/inputs/switchContent1";
import styles from "./forecasting.module.css";
import { Speed } from "./speed";
import { Volume } from "./volume";
import MapAlternative from "../../../components/mapAlternative";
import { ForecastTraffic } from "../../../api";
import { formatDate } from "../formatDate";

export const Forecasting = ({ filter, count, setCount, allData }) => {
  const [time, setTime] = useState([]);
  const [pos, setPos] = useState(0);
  const submenu = ["Speed", "Volume"];

  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (allData?.features?.length > 0) {
      const dateStr = formatDate(allData.features[0].properties.ts_unix * 1000);
      setDate(
        `${dateStr.toString().split(", ")[2]}, ${
          dateStr.toString().split(", ")[0]
        } ${dateStr.toString().split(", ")[1]}`
      );
    }

    async function getData() {
      try {
        setLoading(true);
        const data = await ForecastTraffic(pos, "hour");
        const newData = data.slice(1);
        const timeList = newData.map((a) => a[0]).filter((a) => a !== "-");
        setTime(timeList);
      } catch (err) {
        console.error("Error fetching forecast data:", err);
        setTime([]);
      } finally {
        setLoading(false);
      }
    }
    getData();
  }, [pos, allData]);

  if (loading) {
    return <div className={styles.loading}>Loading forecasting data...</div>;
  }

  return (
    <div className={styles.body}>
      <div className={styles.leftContent}>
        <MapAlternative
          menu="Forecasting"
          submenu={submenu[pos]}
          filter={filter.length > 1 ? [filter[1]] : filter}
          count={count}
        />
      </div>
      <div className={styles.rightContent}>
        <div className={styles.summary}>
          <div
            className={`${styles.body} d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder`}
          >
            <div className={styles.title}>Summary</div>
          </div>
          <div className={`px-4 ${styles.lastUpdate}`}>
            <span>{date ? `Last Update ${date}` : "No date available"}</span>
          </div>
          <div className="d-flex fw-bolder mt-4">
            <SwitchContent1 items={submenu} pos={pos} setPos={setPos} />
          </div>
          {pos === 0 ? (
            <Speed time={time} filterName={filter} />
          ) : (
            <Volume filterName={filter} />
          )}
        </div>
      </div>
    </div>
  );
};
