import React, { useState } from "react";
import Image from "next/image";
import styles from "./congestion.module.css";
import { SwitchContent1 } from "../../../components/inputs/switchContent1";
import { Speed } from "./speed";
import { Volume } from "./volume";
import { Cost } from "./cost";
import { Map } from "../../../components/map";

export const Congestion = () => {
  const [pos, setPos] = useState(0);
  const filter = ["Speed", "Volume", "Cost"];
  return (
    <div className={`${styles.body}`}>
      <div className={`${styles.leftContent}`}>
        <Map />
      </div>
      <div className={`${styles.rightContent}`}>
        <div className={`${styles.summary}`}>
          <div
            className={`d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder`}
          >
            <div className={`${styles.title}`}>Summary</div>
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
          <div className="px-4">
            <span style={{ color: "#475467" }}>
              Last Update 11:53 AM, 24 Apr 2023
            </span>
          </div>
          <div className={`d-flex fw-bolder mt-4`}>
            <SwitchContent1 items={filter} pos={pos} setPos={setPos} />
          </div>

          {pos === 0 ? <Speed /> : pos === 1 ? <Volume /> : <Cost />}

          {/* <SwitchButton items={filter} pos={pos} setPos={setPos} /> */}
        </div>
      </div>
    </div>
  );
};
