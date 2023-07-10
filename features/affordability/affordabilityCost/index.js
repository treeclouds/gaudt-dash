import Image from "next/image";
import CompareMap from "../components/compareMap";
import SingleMap from "../components/singleMap";
import { useState } from "react";
import styles from "./affordabilityCost.module.css";
const AffordabilityCost = () => {
  const [isCompare, setIsCompare] = useState(false);
  const [data, setData] = useState([]);
  const [dataMap1, setDataMap1] = useState([]);
  const [dataMap2, setDataMap2] = useState([]);

  return (
    <div className={`${styles.body}`}>
      {isCompare ? (
        <CompareMap
          data={dataMap1}
          setData={setDataMap1}
          data2={dataMap2}
          setData2={setDataMap2}
          setIsCompare={setIsCompare}
        />
      ) : (
        <SingleMap
          data={dataMap1}
          setData={setDataMap1}
          isCompare={isCompare}
          setIsCompare={setIsCompare}
        />
      )}
      <div className={`${styles.secondary}`}>
        {/* Header */}
        <div
          className={`${styles.header} d-flex justify-content-between px-4 mb-1 pt-3`}
        >
          <div className={``}>Summary</div>
          <div>
            <Image
              alt="/icons/options.svg"
              src={"/icons/options.svg"}
              width={20}
              height={20}
              style={{ cursor: "pointer" }}
            />
          </div>
        </div>
        <div className={`d-flex justify-content-between px-4 mb-1 pt-3`}>
          {data.length > 0 ? (
            <div className={`${styles.content}`}></div>
          ) : (
            <div className={`${styles.isEmpty}`}>
              <div className={`${styles.contentEmpty}`}>
                <div className={`${styles.labelEmpty}`}>
                  <b>Click area on the map</b> to set an origin and destination
                  location <b>or you can use search.</b>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AffordabilityCost;
