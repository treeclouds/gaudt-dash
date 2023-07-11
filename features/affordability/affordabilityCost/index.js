import Image from "next/image";
import CompareMap from "../components/compareMap";
import SingleMap from "../components/singleMap";
import { useState } from "react";
import styles from "./affordabilityCost.module.css";
import SwitchButton from "../../../components/inputs/switchButton";
const AffordabilityCost = () => {
  const [isCompare, setIsCompare] = useState(false);
  const [data, setData] = useState(["AA"]);
  const [dataMap1, setDataMap1] = useState([]);
  const [dataMap2, setDataMap2] = useState([]);
  const [pos, setPos] = useState(0);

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
            <div className={`${styles.content}`}>
              <div className={`${styles.location}`}>
                <div className={`${styles.labelIcon}`}>
                  <div className={`${styles.image}`}>
                    <Image
                      alt="/icons/affordability/dotPurple.svg"
                      src={"/icons/affordability/dotPurple.svg"}
                      width={14}
                      height={14}
                      style={{ cursor: "pointer" }}
                    />
                  </div>
                  <div className={`${styles.textLocation}`}>
                    Gelora Kembangan
                  </div>
                </div>
                <div className={`${styles.image}`}>&#8594;</div>
                <div className={`${styles.labelIcon}`}>
                  <div className={`${styles.image}`}>
                    <Image
                      alt="/icons/location.svg"
                      src={"/icons/location.svg"}
                      width={14}
                      height={14}
                      style={{ cursor: "pointer" }}
                    />
                  </div>
                  <div className={`${styles.textLocation}`}>Cengkareng</div>
                </div>
              </div>
              <div className={`${styles.description}`}>
                Transportation costs are considered affordable if they are 15%
                or less of household income, or $9,258/yr for the Regional
                Typical Household. In this location, estimated driving costs for
                this household are $15,419/yr.
              </div>
              <div className={`${styles.switchBtn}`}>
                <SwitchButton
                  items={["Affordability", "People"]}
                  pos={pos}
                  setPos={setPos}
                />
              </div>
              <div className={`${styles.contentCard}`}>
                <div className={`${styles.cardTitle}`}>
                  <div className={`${styles.labelIcon}`}>
                    <div className={`${styles.image}`}>
                      <Image
                        alt="/icons/affordability/directionsCar.svg"
                        src={"/icons/affordability/directionsCar.svg"}
                        width={16}
                        height={16}
                      />
                    </div>
                    <div className={`${styles.textTitleCard}`}>
                      Affordability Cost Ratio
                    </div>
                  </div>
                </div>
                <div className={`${styles.cardContent}`}>
                  <div className={`${styles.cardValue}`}>15%</div>
                </div>
                
              </div>
              <div className={`${styles.contentCard}`}>
                <div className={`${styles.cardTitle}`}>
                  <div className={`${styles.labelIcon}`}>
                    <div className={`${styles.image}`}>
                      <Image
                        alt="/icons/affordability/directionsCar.svg"
                        src={"/icons/affordability/directionsCar.svg"}
                        width={16}
                        height={16}
                      />
                    </div>
                    <div className={`${styles.textTitleCard}`}>
                      Housing Cost Ratio
                    </div>
                  </div>
                </div>
                <div className={`${styles.cardContent}`}>
                  <div className={`${styles.cardValue}`}>20%</div>
                </div>
                <div className={`${styles.dashed}`} />
                <div className={`${styles.cardTitle}`}>
                  <div className={`${styles.labelIcon}`}>
                    <div className={`${styles.textTitleCard}`}>Breakdown</div>
                  </div>
                </div>
                <div className={`${styles.cardContent}`}>
                  <div className={`${styles.cardParam}`}>Cost: </div>
                  <div className={`${styles.cardValue}`}>Rp2.000.000</div>
                </div>
                <div className={`${styles.cardContent}`}>
                  <div className={`${styles.cardParam}`}>Median Income: </div>
                  <div className={`${styles.cardValue}`}>Rp10.000.000</div>
                </div>
              </div>
              <div className={`${styles.contentCard}`}>
                <div className={`${styles.cardTitle}`}>
                  <div className={`${styles.labelIcon}`}>
                    <div className={`${styles.image}`}>
                      <Image
                        alt="/icons/affordability/directionsCar.svg"
                        src={"/icons/affordability/directionsCar.svg"}
                        width={16}
                        height={16}
                      />
                    </div>
                    <div className={`${styles.textTitleCard}`}>
                      Transportation Cost Ratio
                    </div>
                  </div>
                </div>
                <div className={`${styles.cardContent}`}>
                  <div className={`${styles.cardValue}`}>15%</div>
                </div>
                <div className={`${styles.dashed}`} />
                <div className={`${styles.cardTitle}`}>
                  <div className={`${styles.labelIcon}`}>
                    <div className={`${styles.textTitleCard}`}>Breakdown</div>
                  </div>
                </div>
                <div className={`${styles.cardContent}`}>
                  <div className={`${styles.cardParam}`}>Cost: </div>
                  <div className={`${styles.cardValue}`}>Rp1.500.000</div>
                </div>
                <div className={`${styles.cardContent}`}>
                  <div className={`${styles.cardParam}`}>Median Income: </div>
                  <div className={`${styles.cardValue}`}>Rp10.000.000</div>
                </div>
              </div>
            </div>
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
