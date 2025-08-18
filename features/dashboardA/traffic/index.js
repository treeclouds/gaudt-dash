import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Table } from "../../../components/table";
import styles from "./traffic.module.css";
import { CardFrom } from "./components/cardFrom";
import { CardTime, formatCurrency } from "./components/cardTime";
import { DropDown } from "../../../components/inputs/dropdown";
import MapAlternative from "../../../components/mapAlternative";
import { MonitorTable } from "../../../api";
import { formatDate } from "../formatDate";
import { useSharedState } from "../../../context/SharedStateContext";

const headers = [
  { name: "Rank", width: "20%", textAlign: "left" },
  { name: "Street Name", width: "50%", textAlign: "left" },
  { name: "Per Hour", width: "30%", textAlign: "right" },
];

export const Traffic = ({ filter, menu, allData, count, setCount }) => {
  const [pageTable, setPageTable] = useState(1);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const totalPage = 2;
  const rowPage = 5;
  const [speedFilter, setSpeedFilter] = useState("Inbound");
  const [date, setDate] = useState("");
  const [dataPerRoad, setDataPerRoad] = useState([]);
  const { sharedValue } = useSharedState();

  async function monitorTable(value) {
    try {
      setLoading(true);
      const getData = await MonitorTable(pageTable, "", value);
      setData(getData);
    } catch (err) {
      console.error("Error fetching table:", err);
      setData([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    monitorTable(sharedValue);
  }, [sharedValue, pageTable]);

  useEffect(() => {
    try {
      if (allData?.features?.length > 0) {
        const dateString = formatDate(
          allData.features[0].properties.ts_unix * 1000
        );
        setDate(
          `${dateString.toString().split(", ")[2]}, ${
            dateString.toString().split(", ")[0]
          } ${dateString.toString().split(", ")[1]}`
        );
      }

      if (!allData?.features) {
        setDataPerRoad([]);
        return;
      }

      const selectedFilter = filter[1]?.value || filter[0]?.value;
      if (selectedFilter) {
        const newData = allData.features
          .filter((a) => a.properties?.Route_Name === selectedFilter)
          .map((a) => a.properties);
        setDataPerRoad(newData);
      } else {
        setDataPerRoad([]);
      }
    } catch (error) {
      console.error("Error processing allData:", error);
      setDataPerRoad([]);
      setDate("");
    }
  }, [filter, allData]);

  if (loading) {
    return <div className={styles.loading}>Loading traffic data...</div>;
  }

  return (
    <div className={styles.body}>
      <div className={styles.leftContent}>
        <MapAlternative
          menu={menu}
          submenu="Volume"
          filter={filter.length > 1 ? [filter[1]] : filter}
          count={count}
          setCount={setCount}
        />
      </div>

      <div className={styles.rightContent}>
        {/* Summary */}
        <div className={styles.summary}>
          <div className={styles.summaryBox}>
            <div className={styles.summaryHeader}>
              <div className={styles.summaryTitle}>Summary</div>
            </div>
            <div className={styles.summaryFooter}>
              {date ? `Last Update ${date}` : "No date available"}
            </div>
          </div>
        </div>

        {/* Table */}
        <div className={styles.title}>Top Congested Road</div>
        <div className={styles.content}>
          {data.length > 0 ? (
            <Table
              data={data}
              headers={headers}
              page={pageTable}
              totalPage={totalPage}
              setPage={setPageTable}
              rowPage={rowPage}
            />
          ) : (
            <div>No congestion data available</div>
          )}
        </div>

        {/* Cards */}
        <div className={styles.contentCard}>
          <CardFrom
            data={{
              title: "Median Income",
              colorTitle: "#6c63f0",
              value: `${
                dataPerRoad.filter((a) => a.Direction === speedFilter)[0]?.[
                  "median income"
                ]?.value
                  ? formatCurrency(
                      dataPerRoad.filter((a) => a.Direction === speedFilter)[0][
                        "median income"
                      ].value,
                      sharedValue
                    )
                  : 0
              }`,
              footer: "From Feb 20, 2022 - May 20, 2022",
            }}
          />
        </div>

        <div className={styles.contentCard}>
          <CardTime
            data={
              dataPerRoad.filter((a) => a.Direction === speedFilter)[0]?.[
                "congestion cost"
              ] || 0
            }
          />
        </div>

        {/* Speed Section */}
        <div className={styles.content}>
          <div className={styles.titleIcon}>
            <div className={styles.titleIconLeft}>
              <div className={styles.titleLeft}>Speed</div>
            </div>
          </div>
        </div>

        <div className={styles.contentCard}>
          <CardFrom
            data={{
              title: `Current Average ${speedFilter} Speed`,
              colorTitle: "#3EA1FD",
              value: `${
                dataPerRoad.filter((a) => a.Direction === speedFilter)[0]
                  ?.ave_speed?.value || 0
              } KM`,
              footer: "Per Hour",
            }}
          />
        </div>

        <div className={styles.contentCard}>
          <CardFrom
            data={{
              title: "Free Flow Speed",
              colorTitle: "#3EA1FD",
              value: `${
                dataPerRoad.filter((a) => a.Direction === speedFilter)[0]?.ffs
                  ?.value || 0
              } KM`,
              footer: "Per Hour",
            }}
          />
        </div>

        {/* Volume Section */}
        <div className={styles.content}>
          <div className={styles.titleIcon}>
            <div className={styles.titleIconLeft}>
              <div className={styles.titleLeft}>Volume</div>
            </div>
          </div>
        </div>

        <div className={styles.volumeContent}>
          <CardFrom
            data={{
              title: "Total Volume Vehicle",
              colorTitle: "#12B76A",
              value: `${
                dataPerRoad.filter((a) => a.Direction === speedFilter)[0]?.vol
                  ?.value || 0
              } M`,
            }}
          />
          <CardFrom
            data={{
              title: "Total Volume Inbound",
              colorTitle: "#12B76A",
              value: `${
                dataPerRoad.filter((a) => a.Direction === "Inbound")[0]?.vol
                  ?.value || 0
              } M`,
            }}
          />
          <CardFrom
            data={{
              title: "Total Volume Outbound",
              colorTitle: "#12B76A",
              value: `${
                dataPerRoad.filter((a) => a.Direction === "Outbound")[0]?.vol
                  ?.value || 0
              } M`,
            }}
          />
          <CardFrom
            data={{
              title: "Maximum Road Capacity",
              colorTitle: "#12B76A",
              value: `${
                dataPerRoad.filter((a) => a.Direction === speedFilter)[0]?.vol
                  ?.value || 0
              }%`,
            }}
          />
        </div>
      </div>
    </div>
  );
};
