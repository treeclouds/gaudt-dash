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
      <div className="">
        <FilterDashboardB filter={filter} setFilter={setFilter} />
      </div>
      <div
        className={`d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder`}
      >
        <div className={`${styles.title}`}>{t("dashboardb:summary")}</div>
        <div>
          <Image
            alt="/icons/options.svg"
            src={"/icons/options.svg"}
            width={20}
            height={20}
          />
        </div>
      </div>
      <div className="px-4">
        <span style={{ color: "#475467" }}>
          {t("dashboardb:lastUpdate")} 11:53 AM, 24 Apr 2023
        </span>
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
          <div className={`${styles.title} mx-1`}>{t("dashboardb:trafficPolicy.congestionNow")}</div>
        </div>
        <div>
          <Image
            alt="/icons/options.svg"
            src={"/icons/options.svg"}
            width={20}
            height={20}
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
          <CardTimeB 
            data={{
              title: t("dashboardb:trafficPolicy.totalCongestedCost")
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
          <div className={`${styles.title} mx-1`}>{t("dashboardb:trafficPolicy.volume")}</div>
        </div>
        <div>
          <Image
            alt="/icons/options.svg"
            src={"/icons/options.svg"}
            width={20}
            height={20}
          />
        </div>
      </div>
      <div
        className={`d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder`}
      >
        <CardVolume/>
      </div>
    </div>
  );
};
