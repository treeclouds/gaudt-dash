import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Table } from "../../../components/table";
import styles from "./traffic.module.css";
import { CardFrom } from "./components/cardFrom";
import { CardTime, formatCurrency } from "./components/cardTime";
import { DropDown } from "../../../components/inputs/dropdown";
import MapAlternative from "../../../components/mapAlternative";
import { MonitorTable, liveTraffic } from "../../../api";
import { formatDate } from "../formatDate";
import { useSharedState } from "../../../context/SharedStateContext";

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

export const Traffic = ({ filter, menu, allData, count, setCount }) => {
  const [pageTable, setPageTable] = useState(1);
  const [allDataTable, setAllDataTable] = useState();
  const [data, setData] = useState([]);
  const totalPage = 2;
  const rowPage = 5;
  const [speedFilter, setSpeedFilter] = useState("Inbound");
  const [date, setDate] = useState("");
  const [dataPerRoad, setDataPerRoad] = useState([]);
  const { sharedValue } = useSharedState();
  async function monitorTable(value) {
    const getData = await MonitorTable(pageTable, "", value);
    setData(getData);
  }

  useEffect(() => {
    monitorTable(sharedValue);
  }, [sharedValue]);

  useEffect(() => {
    try {
      // setData(MonitorTable(pageTable))

      if (allData?.features) {
        const date = formatDate(allData.features[0].properties.ts_unix * 1000);
        setDate(
          `${date.toString().split(", ")[2]}, ${
            date.toString().split(", ")[0]
          } ${date.toString().split(", ")[1]}`
        );
      }
      
      // Check if allData and allData.features exist before filtering
      if (!allData || !allData.features) {
        setDataPerRoad([]);
        return;
      }
      
      if (filter.length > 1) {
        const newData = allData.features
          .filter((a) => a.properties?.Route_Name === filter[1]?.value)
          .map((a) => a.properties);
        setDataPerRoad(newData);
      } else if (filter.length > 0) {
        const newData = allData.features
          .filter((a) => a.properties?.Route_Name === filter[0]?.value)
          .map((a) => a.properties);
        setDataPerRoad(newData);
      } else {
        setDataPerRoad([]);
      }
    } catch (error) {
      console.log(error);
      // Set safe defaults on error
      setDataPerRoad([]);
      setDate("");
    }
  }, [filter, allData]);

  return (
    <div className={`${styles.body}`}>
      <div className={`${styles.leftContent}`}>
        <MapAlternative
          menu={menu}
          submenu={"Volume"}
          filter={filter.length > 1 ? [filter[1]] : filter}
          count={count}
          setCount={setCount}
        />
      </div>
      <div className={`${styles.rightContent}`}>
        <div className={`${styles.summary}`}>
          <div className={`${styles.summaryBox}`}>
            <div className={`${styles.summaryHeader}`}>
              <div className={`${styles.summaryTitle}`}>Summary</div>
              {/* <div className={`${styles.summaryIcon}`}>
                <Image
                  alt="/icons/options.svg"
                  src={"/icons/options.svg"}
                  width={20}
                  height={20}
                  style={{ cursor: "pointer" }}
                />
              </div> */}
            </div>
            <div className={`${styles.summaryFooter}`}>
              {date ? `Last Update ${date}` : ""}
            </div>
          </div>
        </div>

        <div className={`${styles.title}`}>
          Top Congested Road
          {/* <div className={`${styles.summaryIcon}`}>
            <Image
              alt="/icons/options.svg"
              src={"/icons/options.svg"}
              width={20}
              height={20}
              style={{ cursor: "pointer" }}
            />
          </div> */}
        </div>

        <div className={`${styles.content}`}>
          <Table
            data={data}
            headers={headers}
            page={pageTable}
            totalPage={totalPage}
            setPage={setPageTable}
            rowPage={rowPage}
          />
        </div>
        <div className={`${styles.content}`}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontWeight: 600,
                fontSize: 16,
              }}
            >
              {/* <Image
                alt="/icons/monitorActive.svg"
                src={"/icons/monitorActive.svg"}
                width={20}
                height={20}
              /> */}
              <span s>Real-time Congestion</span>
            </div>
            {/* <Image
              alt="/icons/options.svg"
              src={"/icons/options.svg"}
              width={20}
              height={20}
              style={{ cursor: "pointer" }}
            /> */}
          </div>
        </div>

        <div className={`${styles.contentCard}`}>
          <CardFrom
            data={{
              title: "Median Income",
              colorTitle: "#6c63f0",
              value: `${
                dataPerRoad.length > 0
                  ? `${formatCurrency(
                      dataPerRoad.filter((a) => a.Direction === speedFilter)
                        .length > 0
                        ? dataPerRoad.filter(
                            (a) => a.Direction === speedFilter
                          )[0]["median income"].value
                        : 0,
                      sharedValue
                    )}`
                  : `0`
              }`,
              // param: "+40",
              footer: "From Feb 20, 2022 - May 20, 2022",
            }}
          />
        </div>

        <div className={`${styles.contentCard}`}>
          <CardTime
            // data={dataPerRoad[0] ? dataPerRoad[0]["congestion cost"] : 0}
            data={
              dataPerRoad.length > 0
                ? dataPerRoad.filter((a) => a.Direction === speedFilter)
                    .length > 0
                  ? dataPerRoad.filter((a) => a.Direction === speedFilter)[0][
                      "congestion cost"
                    ]
                  : 0
                : 0
            }
          />
        </div>

        <div className={`${styles.content}`}>
          <div className={`${styles.titleIcon}`}>
            <div className={`${styles.titleIconLeft}`}>
              {/* <Image
                alt="/icons/speed-congestion.svg"
                src={"/icons/speed-congestion.svg"}
                width={20}
                height={20}
              /> */}
              <div className={`${styles.titleLeft}`}>Speed</div>
            </div>
            {/* <Image
              alt="/icons/options.svg"
              src={"/icons/options.svg"}
              width={20}
              height={20}
              style={{ cursor: "pointer" }}
            /> */}
          </div>
        </div>

        <div className={`${styles.contentCard}`}>
          <CardFrom
            data={{
              title: "Traffic",
              colorTitle: "#3EA1FD",
              icon: "monitorActiveBlue.svg",
              value: `${
                dataPerRoad.length > 0
                  ? `${
                      dataPerRoad.filter((a) => a.Direction === speedFilter)
                        .length > 0
                        ? dataPerRoad.filter(
                            (a) => a.Direction === speedFilter
                          )[0].traffic["pct_of_ffs"]
                        : 0
                    }%`
                  : `0%`
              }`,
              // param: `${
              //   dataPerRoad.length > 0
              //     ? `${
              //         dataPerRoad.filter((a) => a.Direction === speedFilter)
              //           .length > 0
              //           ? dataPerRoad.filter(
              //               (a) => a.Direction === speedFilter
              //             )[0].traffic["pct_of_ffs"]
              //           : 0
              //       }`
              //     : `0`
              // }`,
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
            items={["Inbound", "Outbound"]}
            setValue={setSpeedFilter}
          />
        </div>

        <div className={`${styles.contentCard}`}>
          <CardFrom
            data={{
              title: `Current Average ${speedFilter} Speed`,
              colorTitle: "#3EA1FD",
              icon: "monitorActiveBlue.svg",
              value: `${
                dataPerRoad.length > 0
                  ? `${
                      dataPerRoad.filter((a) => a.Direction === speedFilter)
                        .length > 0
                        ? dataPerRoad.filter(
                            (a) => a.Direction === speedFilter
                          )[0].ave_speed.value
                        : 0
                    } KM`
                  : `0 KM`
              }`,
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
              value: `${
                dataPerRoad.length > 0
                  ? `${
                      dataPerRoad.filter((a) => a.Direction === speedFilter)
                        .length > 0
                        ? dataPerRoad.filter(
                            (a) => a.Direction === speedFilter
                          )[0].ffs.value
                        : 0
                    } KM`
                  : `0 KM`
              }`,
              footer: "Per Hour",
            }}
          />
        </div>
        <div className={`${styles.content}`}>
          <div className={`${styles.titleIcon}`}>
            <div className={`${styles.titleIconLeft}`}>
              {/* <Image
                alt="/icons/volume-congestion.svg"
                src={"/icons/volume-congestion.svg"}
                width={20}
                height={20}
              /> */}
              <div className={`${styles.titleLeft}`}>Volume</div>
            </div>
            {/* <Image
              alt="/icons/options.svg"
              src={"/icons/options.svg"}
              width={20}
              height={20}
              style={{ cursor: "pointer" }}
            /> */}
          </div>
        </div>
        <div className={`${styles.contentCard}`}>
          <CardFrom
            data={{
              title: "V/C Ratio",
              colorTitle: "#12B76A",
              icon: "monitorActiveGreen.svg",
              value: `${
                dataPerRoad.length > 0
                  ? `${
                      dataPerRoad.filter((a) => a.Direction === speedFilter)
                        .length > 0
                        ? dataPerRoad.filter(
                            (a) => a.Direction === speedFilter
                          )[0]["v/c ratio"].value
                        : 0
                    }`
                  : `0`
              }`,
              // param: "+12,5",
              footer: "V/C Ratio ideal is less than 0,85",
            }}
          />
        </div>

        <div className={`${styles.content}`}>
          <div className={`${styles.summaryTitle}`}>
            Volume Traffic Breakdown
          </div>
        </div>

        <div className={`${styles.volumeContent}`}>
          <CardFrom
            data={{
              title: "Total Volume Vehicle",
              colorTitle: "#12B76A",
              value: `${
                dataPerRoad.length > 0
                  ? `${
                      dataPerRoad.filter((a) => a.Direction === speedFilter)
                        .length > 0
                        ? dataPerRoad.filter(
                            (a) => a.Direction === speedFilter
                          )[0].vol["value"]
                        : 0
                    } M`
                  : `0 M`
              }`,
            }}
          />
          <CardFrom
            data={{
              title: "Total Volume Inbound",
              colorTitle: "#12B76A",
              value: `${
                dataPerRoad.length > 0
                  ? `${
                      dataPerRoad.filter((a) => a.Direction === "Inbound")[0]
                        ? dataPerRoad.filter(
                            (a) => a.Direction === "Inbound"
                          )[0].vol["value"]
                        : "0"
                    } M`
                  : `0 M`
              }`,
            }}
          />
          <CardFrom
            data={{
              title: "Total Volume Outbond",
              colorTitle: "#12B76A",
              value: `${
                dataPerRoad.length > 0
                  ? `${
                      dataPerRoad.filter((a) => a.Direction === "Outbound")[0]
                        ? dataPerRoad.filter(
                            (a) => a.Direction === "Outbound"
                          )[0].vol["value"]
                        : "0"
                    } M`
                  : `0 M`
              }`,
            }}
          />
          <CardFrom
            data={{
              title: "Maximum Road Capacity",
              colorTitle: "#12B76A",
              value: `${
                dataPerRoad.length > 0
                  ? `${
                      dataPerRoad.filter((a) => a.Direction === speedFilter)
                        .length > 0
                        ? dataPerRoad.filter(
                            (a) => a.Direction === speedFilter
                          )[0].vol["value"]
                        : 0
                    }%`
                  : `0%`
              }`,
            }}
          />
        </div>
      </div>
    </div>
  );
};
