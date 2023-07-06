import React, { useState, useEffect } from "react"
import Image from "next/image"
import { Table } from "../../../components/table"
import styles from "./traffic.module.css"
import { MonitorTable } from "../../../dummy/monitorTable"
import { CardFrom } from "./components/cardFrom"
import { CardTime, formatCurrency } from "./components/cardTime"
import { DropDown } from "../../../components/inputs/dropdown"
import MapAlternative from "../../../components/mapAlternative"
import { liveTraffic } from "../../../api"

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

export const Traffic = ({ filter, menu, allRoads }) => {
  const [pageTable, setPageTable] = useState(1)
  const [data, setData] = useState([])
  const [totalPage, setTotalPage] = useState(0)
  const [speedFilter, setSpeedFilter] = useState("Inbound")
  const [date, setDate] = useState("")
  const [dataPerRoad, setDataPerRoad] = useState({})

  function formatDate(timestamp) {
    const date = new Date(timestamp)
    const options = {
      hour: "numeric",
      minute: "numeric",
      hour12: true,
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Jakarta",
    }

    return new Intl.DateTimeFormat("en-US", options).format(date)
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await liveTraffic()
        const allData = data.features.map((a) => {
          const i = {}
          i["streetName"] = a.properties.Route_Name
          i["perHour"] = a.properties.ave_speed.value
          i["status"] = "down"
          return i
        })
        function getDataPerPage(page) {
          if (page == 1) {
            return allData.slice(0, 5)
          } else {
            return allData.slice(5, 10)
          }
        }
        console.log(Math.ceil(allData.length / 5))
        setTotalPage(Math.ceil(allData.length / 5))
        setData(getDataPerPage(pageTable))

        if (filter.length > 1) {
          const getData = data.features.filter(
            (a) =>
              (a.properties.Route_Name === filter[1].value) &
              (a.properties.Direction === speedFilter)
          )
          setDataPerRoad(getData[0] ? getData[0].properties : {})
        } else if (filter.length > 0) {
          const getData = data.features.filter(
            (a) =>
              (a.properties.Route_Name === filter[0].value) &
              (a.properties.Direction === speedFilter)
          )
          setDataPerRoad(getData[0] ? getData[0].properties : {})
        } else {
          setDataPerRoad({})
        }
        const date = formatDate(data.features[0].properties.ts_unix * 1000)
        setDate(
          `${date.toString().split(", ")[2]}, ${
            date.toString().split(", ")[0]
          } ${date.toString().split(", ")[1]}`
        )
      } catch (error) {
        console.error("Error fetching data:", error)
      }
    }
    fetchData()

    const interval = setInterval(fetchData, 20000)

    return () => clearInterval(interval)
  }, [filter, speedFilter, pageTable])

  return (
    <div className={`${styles.body}`}>
      <div className={`${styles.leftContent}`}>
        <MapAlternative
          menu={menu}
          submenu={"Volume"}
          filter={filter.length > 1 ? [filter[1]] : filter}
        />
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
              {date ? `Last Update ${date}` : ""}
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
              value: `${formatCurrency(
                dataPerRoad["median income"]
                  ? dataPerRoad["median income"].value
                  : 0
              )}`,
              param: "+40",
              footer: "From Feb 20, 2022 - May 20, 2022",
            }}
          />
        </div>

        <div className={`${styles.contentCard}`}>
          <CardTime
            data={
              dataPerRoad["congestion cost"]
                ? dataPerRoad["congestion cost"]
                : 0
            }
          />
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
              value: `${
                dataPerRoad.traffic ? dataPerRoad.traffic["pct_of_ffs"] : 0
              }%`,
              param: `+${
                dataPerRoad.traffic ? dataPerRoad.traffic["value"] : 0
              }`,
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
              title: `Current Average ${speedFilter} Speed`,
              colorTitle: "#3EA1FD",
              icon: "monitorActiveBlue.svg",
              value: `${
                dataPerRoad.ave_speed ? dataPerRoad.ave_speed.value : "0"
              } KM`,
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
              value: `${dataPerRoad.ffs ? dataPerRoad.ffs.value : "0"} KM`,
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
              value: `${
                dataPerRoad["v/c ratio"] ? dataPerRoad["v/c ratio"].value : "0"
              }`,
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

              value: `${dataPerRoad.vol ? dataPerRoad.vol["value"] : 0} M`,
            }}
          />
          <CardFrom
            data={{
              title: "Total Volume Inbound",
              colorTitle: "#12B76A",

              value: `${dataPerRoad.vol ? dataPerRoad.vol["value"] : 0} M`,
            }}
          />
          <CardFrom
            data={{
              title: "Total Volume Outbond",
              colorTitle: "#12B76A",

              value: `${dataPerRoad.vol ? dataPerRoad.vol["value"] : 0} M`,
            }}
          />
          <CardFrom
            data={{
              title: "Maximum Road Capacity",
              colorTitle: "#12B76A",
              value: `${dataPerRoad.vol ? dataPerRoad.vol["value"] : 0} M`,
            }}
          />
        </div>
      </div>
    </div>
  )
}
