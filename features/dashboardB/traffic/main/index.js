import { FilterDashboardB } from "../../../../components/filter/dashboardB"
import Image from "next/image"
import styles from "./main.module.css"

import { CardFromB } from "../components/cardFromB"
import { CardTimeB } from "../components/cardTimeB"
import { CardAverage } from "../components/cardAverage"
import { CardVolume } from "../components/cardVolume"
import useTranslation from "next-translate/useTranslation"
import { FilterDashboard } from "../../../../components/filter/dashboard"
import { useEffect, useState } from "react"
import { liveTraffic } from "../../../../api"
import { formatCurrency } from "../../../dashboardA/traffic/components/cardTime"
import { formatDate } from "../../formatDate"

export const TrafficMain = ({ filter, setFilter, allRoads }) => {
  let { t } = useTranslation()
  const [dataPerRoad, setDataPerRoad] = useState([])
  const [speedFilter, setSpeedFilter] = useState("Inbound")

  //API call

  useEffect(() => {
    try {
      if (filter.length > 1) {
        const getData = allRoads.features.filter(
          (a) => a.properties.Route_Name === filter[1].value
        )
        console.log(
          "get allRoads",
          getData.map((a) => a.properties)
        )
        setDataPerRoad(getData ? getData.map((a) => a.properties) : [])
      } else if (filter.length > 0) {
        const getData = allRoads.features.filter(
          (a) => a.properties.Route_Name === filter[0].value
        )
        console.log(
          "get allRoads",
          getData.map((a) => a.properties)
        )
        setDataPerRoad(getData ? getData.map((a) => a.properties) : [])
      } else {
        console.log("kosong")
        setDataPerRoad([])
      }
    } catch (error) {
      console.log(error)
    }
  }, [allRoads, filter])
  //API call end

  return (
    <div className="Container">
      <FilterDashboard filter={filter} setFilter={setFilter} />
      <div className={`${styles.divider}`} />
      <div className={`${styles.summaryContainer}`}>
        <div className={`${styles.header}`}>
          <div className={`${styles.title}`}>Summary</div>
          <div className={`${styles.icon}`}>
            <Image
              alt="/icons/options.svg"
              src={"/icons/options.svg"}
              width={20}
              height={20}
              style={{ cursor: "pointer" }}
            />
          </div>
        </div>
        <div className={`${styles.update}`}>
          {allRoads.features
            ? `Last update ${formatDate(
                allRoads.features[0].properties.ts_unix * 1000
              )}`
            : ""}
        </div>
      </div>
      <div
        className={`d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder`}
      >
        <div className={`${styles.titleIcon}`}>
          <div>
            <Image
              alt="/icons/monitorActive.svg"
              src={"/icons/monitorActive.svg"}
              width={16}
              height={16}
            />
          </div>
          <div className={`${styles.title} mx-1`}>
            {t("dashboardb:trafficPolicy.realTimeCongestion")}
          </div>
        </div>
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
      <div className={`row mx-2 mt-2`}>
        <div className={`col`}>
          <CardFromB
            data={{
              title: t("dashboardb:trafficPolicy.medianIncome"),
              colorTitle: "#6c63f0",
              value: dataPerRoad[0]
                ? formatCurrency(dataPerRoad[0]["median income"].value)
                : "0",
              param: "+40",
              footer: "From Feb 20, 2022 - May 20, 2022",
            }}
          />
        </div>
        <div className={`col`}>
          <CardFromB
            data={{
              title: "Total Congested Cost",
              colorTitle: "#6c63f0",
              value: dataPerRoad[0]
                ? formatCurrency(dataPerRoad[0]["congestion cost"].month.value)
                : "0",
              param: "+40",
              footer: "From Feb 20, 2022 - May 20, 2022",
            }}
          />
        </div>
      </div>
      <div
        className={`d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder`}
      >
        <div className={`${styles.titleIcon}`}>
          <div>
            <Image
              alt="/icons/monitorActiveBlue.svg"
              src={"/icons/monitorActiveBlue.svg"}
              width={16}
              height={16}
            />
          </div>
          <div className={`${styles.title} mx-1`}>{t("dashboardb:speed")}</div>
        </div>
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
      <div className={`row mx-2 mt-2`}>
        <div className={`col`}>
          <CardAverage
            data={{
              title: t("dashboardb:trafficPolicy.inbound"),
              mainValue: `${
                dataPerRoad.filter((a) => a.Direction === "Inbound").length ===
                1
                  ? dataPerRoad.filter((a) => a.Direction === "Inbound")[0]
                      .traffic.pct_of_ffs
                  : 0
              }%`,
              icon: "/icons/upred.svg",
              param: "+",
              description:
                "Traffic congestion or other road obstacles causing delays.",
              average: `${
                dataPerRoad.filter((a) => a.Direction === "Inbound").length ===
                1
                  ? dataPerRoad.filter((a) => a.Direction === "Inbound")[0]
                      .ave_speed.value
                  : 0
              } KM  `,
              freeFlow: `${
                dataPerRoad.filter((a) => a.Direction === "Inbound").length ===
                1
                  ? dataPerRoad.filter((a) => a.Direction === "Inbound")[0].ffs
                      .value
                  : 0
              } KM`,
            }}
          />
        </div>
        <div className={`col`}>
          <CardAverage
            data={{
              title: t("dashboardb:trafficPolicy.outbound"),
              mainValue: `${
                dataPerRoad.filter((a) => a.Direction === "Outbound").length ===
                1
                  ? dataPerRoad.filter((a) => a.Direction === "Outbound")[0]
                      .traffic.pct_of_ffs
                  : 0
              }%`,

              icon: "/icons/upred.svg",
              param: "+40",
              description:
                "Traffic congestion or other road obstacles causing delays.",
              average: `${
                dataPerRoad.filter((a) => a.Direction === "Outbound").length ===
                1
                  ? dataPerRoad.filter((a) => a.Direction === "Outbound")[0]
                      .ave_speed.value
                  : 0
              } KM`,
              freeFlow: `${
                dataPerRoad.filter((a) => a.Direction === "Outbound").length ===
                1
                  ? dataPerRoad.filter((a) => a.Direction === "Outbound")[0].ffs
                      .value
                  : 0
              } KM`,
            }}
          />
        </div>
      </div>

      <div
        className={`d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder`}
      >
        <div className={`${styles.titleIcon}`}>
          <div>
            <Image
              alt="/icons/monitorActiveGreen.svg"
              src={"/icons/monitorActiveGreen.svg"}
              width={16}
              height={16}
            />
          </div>
          <div className={`${styles.title} mx-1`}>
            {t("dashboardb:trafficPolicy.volume")}
          </div>
        </div>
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
      <CardVolume data={dataPerRoad} />
    </div>
  )
}
