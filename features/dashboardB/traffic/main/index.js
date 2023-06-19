import { FilterDashboardB } from "../../../../components/filter/dashboardB";
import Image from "next/image";
import styles from "./main.module.css";

import { CardFromB } from "../components/cardFromB";
import { CardTimeB } from "../components/cardTimeB";
import { CardAverage } from "../components/cardAverage";
import { CardVolume } from "../components/cardVolume";
import useTranslation from "next-translate/useTranslation";

export const TrafficMain = ({ filter, setFilter }) => {
  let { t } = useTranslation();

  return (
    <div className="Container">
      <FilterDashboardB filter={filter} setFilter={setFilter} />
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
              style={{cursor: "pointer"}}
            />
          </div>
        </div>
        <div className={`${styles.update}`}>
          Last Update 11:53 AM, 24 Apr 2023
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
              width={20}
              height={20}
            />
          </div>
          <div className={`${styles.title} mx-1`}>
            {t("dashboardb:trafficPolicy.congestionNow")}
          </div>
        </div>
        <div>
          <Image
            alt="/icons/options.svg"
            src={"/icons/options.svg"}
            width={20}
            height={20}
            style={{cursor: "pointer"}}
          />
        </div>
      </div>
      <div className={`row mx-2 mt-2`}>
        <div className={`col`}>
          <CardFromB
            data={{
              title: t("dashboardb:trafficPolicy.medianIncome"),
              colorTitle: "#6c63f0",
              value: "256",
              param: "+40",
              footer: "From Feb 20, 2022 - May 20, 2022",
            }}
          />
        </div>
        <div className={`col`}>
          <CardFromB
            data={{
              title: t("dashboardb:trafficPolicy.medianIncome"),
              colorTitle: "#6c63f0",
              value: "Rp601.487.373",
              param: "+40",
              footer: "From Feb 20, 2022 - May 20, 2022",
            }}
          />
          {/* <CardTimeB 
            data={{
              title: t("dashboardb:trafficPolicy.medianIncome"),
              value: 601487373,
              footer: "From Feb 20, 2022 - May 20, 2022",
            }}
          /> */}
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
              width={20}
              height={20}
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
            style={{cursor: "pointer"}}
          />
        </div>
      </div>
      <div className={`row mx-2 mt-2`}>
        <div className={`col`}>
          <CardAverage
            data={{
              title: t("dashboardb:trafficPolicy.inbound"),
              mainValue: "25.2%",
              icon: "/icons/upred.svg",
              param: "+40",
              description:
                "Traffic congestion or other road obstacles causing delays.",
              average: "20.6 KM",
              freeFlow: "25.2 KM",
            }}
          />
        </div>
        <div className={`col`}>
          <CardAverage
            data={{
              title: t("dashboardb:trafficPolicy.outbound"),
              mainValue: "12.44%",
              icon: "/icons/upred.svg",
              param: "+40",
              description:
                "Traffic congestion or other road obstacles causing delays.",
              average: "23.2 KM",
              freeFlow: "20.4 KM",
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
              width={20}
              height={20}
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
            style={{cursor: "pointer"}}
          />
        </div>
      </div>
      <CardVolume />
    </div>
  );
};
