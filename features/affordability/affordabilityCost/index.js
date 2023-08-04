import Image from "next/image";
import CompareMap from "../components/compareMap";
import SingleMap from "../components/singleMap";
import { useEffect, useState } from "react";
import styles from "./affordabilityCost.module.css";
import SwitchButton from "../../../components/inputs/switchButton";
import { getDataAffordability } from "../../../api";
const AffordabilityCost = () => {
  const [isCompare, setIsCompare] = useState(false);
  const [data, setData] = useState(["AA"]);
  const [dataMap1, setDataMap1] = useState([]);
  const [dataMap2, setDataMap2] = useState([]);
  const [pos, setPos] = useState(0);
  const [allData, setAllData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [origin, setOrigin] = useState(null);
  const [destination, setDestination] = useState(null);
  const [origin2, setOrigin2] = useState(null);
  const [destination2, setDestination2] = useState(null);
  const [transport, setTransport] = useState("Public Transport");
  const [transport2, setTransport2] = useState("Public Transport");


  async function getInitData() {
    await getDataAffordability()
      .then((res) => {
        delete res.crs;
        const result = {
          features: res.features,
          type: "FeatureCollection",
        };
        setAllData(result);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Could not load data", err);
        setLoading(false);
      });
  }

  useEffect(() => {
    getInitData();
  }, []);
  return (
    <div className={`${styles.body}`}>
      {isCompare ? (
        <CompareMap
          setIsCompare={setIsCompare}
          allData={allData}
          origin={origin}
          setOrigin={setOrigin}
          destination={destination}
          destination2={destination2}
          origin2={origin2}
          setOrigin2={setOrigin2}
          setDestination2={setDestination2}
          setDestination={setDestination}
          transport={transport}
          setTransport={setTransport}
          transport2={transport2}
          setTransport2={setTransport2}
        />
      ) : (
        <SingleMap
          setIsCompare={setIsCompare}
          allData={allData}
          origin={origin}
          setOrigin={setOrigin}
          destination={destination}
          destination2={destination2}
          origin2={origin2}
          setOrigin2={setOrigin2}
          setDestination2={setDestination2}
          setDestination={setDestination}
          transport={transport}
          setTransport={setTransport}
          transport2={transport2}
          setTransport2={setTransport2}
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
