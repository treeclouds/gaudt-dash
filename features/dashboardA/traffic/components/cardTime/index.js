import { useState } from "react";
import styles from "./cardTime.module.css";
import Image from "next/image";
import { useSharedState } from "../../../../../context/SharedStateContext";

export function formatCurrency(_price, location = "jakarta") {
  let val = (_price / 1).toFixed(0).replace(".", ",");
  const currency =
    location && location.toLowerCase() === "jakarta" ? "Rp" : "TT$";
  const result =
    currency + val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return result;
}

export const CardTime = ({ data }) => {
  const [time, setTime] = useState("Day");
  const { sharedValue } = useSharedState();
  const status = "down";
  return (
    // Card
    <div className={`${styles.card}`}>
      {/* Body */}
      <div className={`${styles.body}`}>
        {/* Title */}
        <div className={`${styles.title}`}>
          <div className={`${styles.label}`}>Total Congested Cost</div>
        </div>
        {/* Content */}
        <div className={`${styles.content}`}>
          <div className={`${styles.values}`}>
            {formatCurrency(
              data[time.toLocaleLowerCase()]
                ? data[time.toLocaleLowerCase()].value
                : 0,
              sharedValue
            )}
          </div>
          {/* <span className={`${styles.param}`}>
            <div className={`${styles.num}`}>
              +40
              <Image
                alt={status == "up" ? "/icons/upgreen.svg" : "/icons/upred.svg"}
                src={status == "up" ? "/icons/upgreen.svg" : "/icons/upred.svg"}
                width={8}
                height={8}
              />
            </div>
          </span> */}
        </div>
        <div className={`${styles.time}`}>
          {/* Time: <b>Day</b>
          <Image
            alt={"/icons/drop.svg"}
            src={"/icons/drop.svg"}
            width={6}
            height={8.33}
          /> */}
          <div className={`${styles.time} dropdown`}>
            Time:
            <button
              style={{
                backgroundColor: "transparent",
                backgroundRepeat: "no-repeat",
                border: "none",
                cursor: "pointer",
                overflow: "hidden",
                outline: "none",
              }}
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <div className={`${styles.time}`}>
                {time}
                <Image
                  alt={"/icons/drop.svg"}
                  src={"/icons/drop.svg"}
                  width={6}
                  height={8.33}
                />
              </div>
            </button>
            <ul className="dropdown-menu">
              <li>
                <a
                  className="dropdown-item"
                  href="#"
                  onClick={() => setTime("Day")}
                >
                  <div className={`${styles.time}`}>Day</div>
                </a>
              </li>
              <li>
                <a
                  className="dropdown-item"
                  href="#"
                  onClick={() => setTime("Week")}
                >
                  <div className={`${styles.time}`}>Week</div>
                </a>
              </li>
              <li>
                <a
                  className="dropdown-item"
                  href="#"
                  onClick={() => setTime("Month")}
                >
                  <div className={`${styles.time}`}>Month</div>
                </a>
              </li>
              <li>
                <a
                  className="dropdown-item"
                  href="#"
                  onClick={() => setTime("Year")}
                >
                  <div className={`${styles.time}`}>Year</div>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
