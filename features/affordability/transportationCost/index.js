import Image from "next/image";
import styles from "./transportationCost.module.css";
import { useEffect, useState } from "react";
import SingleMap from "../components/singleMap";
import ReactEcharts from "echarts-for-react";
import CompareMap from "../components/compareMap";
import { LoadingScreen } from "../../../components";
import { getDataAffordability } from "../../../api";

const TransportationCost = () => {
  const [loading, setLoading] = useState(true);
  const [isCompare, setIsCompare] = useState(false);
  const [data, setData] = useState();
  const [allData, setAllData] = useState(null);
  const [dataMap1, setDataMap1] = useState([]);
  const [dataMap2, setDataMap2] = useState([]);
  const [option, setOption] = useState({});
  const [origin, setOrigin] = useState(null);
  const [destination, setDestination] = useState(null);
  const [origin2, setOrigin2] = useState(null);
  const [destination2, setDestination2] = useState(null);
  const [transport, setTransport] = useState("Public Transport");
  const [transport2, setTransport2] = useState("Public Transport");

  const dummy = {
    xAxis: {
      type: "category",
      data: ["Driving", "Ride Hailing", "Transit"],
    },
    yAxis: {
      type: "value",
      axisLabel: {
        formatter: "{value}K",
      },
    },
    series: [
      {
        data: [
          {
            value: 1.3,
            itemStyle: { color: "#625ADF", barBorderRadius: [10, 10, 0, 0] },
          },
          {
            value: 2.9,
            itemStyle: { color: "#7ACAF4", barBorderRadius: [10, 10, 0, 0] },
          },
          {
            value: 1.8,
            itemStyle: { color: "#FDB022", barBorderRadius: [10, 10, 0, 0] },
          },
        ],
        type: "bar",
      },
    ],
  };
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
    setOption(dummy);
    getInitData();
  }, []);

  if (loading) {
    return <LoadingScreen />;
  } else {
    return (
      <div className={`${styles.body}`}>
        {/* Is Compare Spliting map */}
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
        {isCompare ? (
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
              {origin ? (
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
                        {origin?.WADMKD}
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
                      <div className={`${styles.textLocation}`}>
                        {destination?.WADMKD}
                      </div>
                    </div>
                  </div>
                  <div className={`${styles.description}`}>
                    Transportation costs are considered affordable if they are
                    15% or less of household income, or $9,258/yr for the
                    Regional Typical Household. In this location, estimated
                    driving costs for this household are $15,419/yr.
                  </div>
                  <div className={`${styles.shortDistance}`}>
                    <div className={`${styles.titleShortDistance}`}>
                      Shortest Distance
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
                            Driving
                          </div>
                        </div>
                      </div>
                      <div className={`${styles.cardContent}`}>
                        <div className={`${styles.cardValue}`}>4.5 KM</div>
                        <div className={`${styles.cardParam}`}>/ Hour</div>
                      </div>
                      <div className={`${styles.dashed}`} />
                      <div className={`${styles.cardTitle}`}>
                        <div className={`${styles.labelIcon}`}>
                          <div className={`${styles.image}`}>
                            <Image
                              alt="/icons/affordability/directionsBus.svg"
                              src={"/icons/affordability/directionsBus.svg"}
                              width={16}
                              height={16}
                            />
                          </div>
                          <div className={`${styles.textTitleCard}`}>
                            Transit
                          </div>
                        </div>
                      </div>
                      <div className={`${styles.cardContent}`}>
                        <div className={`${styles.cardValue}`}>4.5 KM</div>
                        <div className={`${styles.cardParam}`}>/ Hour</div>
                      </div>
                    </div>
                  </div>
                  <div className={`${styles.chart}`}>
                    <div className={`${styles.chartTitle}`}>Average Cost</div>
                    <ReactEcharts
                      style={{ margin: 0, padding: 0, width: "100%" }}
                      option={option}
                    />
                  </div>
                </div>
              ) : (
                <div className={`${styles.isEmpty}`}>
                  <div className={`${styles.contentEmpty}`}>
                    <div className={`${styles.labelEmpty}`}>
                      <div className="t14-regular">
                        To set an origin and destination location:
                      </div>
                      <br />
                      <div className="t14-bold">
                        &#8226; Input the areas name on layer.
                      </div>
                      <div className="t14-bold">
                        &#8226; Click area on the map directly.
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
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
              {origin ? (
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
                        {origin?.WADMKD}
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
                      <div className={`${styles.textLocation}`}>
                        {destination?.WADMKD}
                      </div>
                    </div>
                  </div>
                  <div className={`${styles.description}`}>
                    Transportation costs are considered affordable if they are
                    15% or less of household income, or $9,258/yr for the
                    Regional Typical Household. In this location, estimated
                    driving costs for this household are $15,419/yr.
                  </div>
                  <div className={`${styles.shortDistance}`}>
                    <div className={`${styles.titleShortDistance}`}>
                      Shortest Distance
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
                            Driving
                          </div>
                        </div>
                      </div>
                      <div className={`${styles.cardContent}`}>
                        <div className={`${styles.cardValue}`}>4.5 KM</div>
                        <div className={`${styles.cardParam}`}>/ Hour</div>
                      </div>
                      <div className={`${styles.dashed}`} />
                      <div className={`${styles.cardTitle}`}>
                        <div className={`${styles.labelIcon}`}>
                          <div className={`${styles.image}`}>
                            <Image
                              alt="/icons/affordability/directionsBus.svg"
                              src={"/icons/affordability/directionsBus.svg"}
                              width={16}
                              height={16}
                            />
                          </div>
                          <div className={`${styles.textTitleCard}`}>
                            Transit
                          </div>
                        </div>
                      </div>
                      <div className={`${styles.cardContent}`}>
                        <div className={`${styles.cardValue}`}>4.5 KM</div>
                        <div className={`${styles.cardParam}`}>/ Hour</div>
                      </div>
                    </div>
                  </div>
                  <div className={`${styles.chart}`}>
                    <div className={`${styles.chartTitle}`}>Average Cost</div>
                    <ReactEcharts
                      style={{ margin: 0, padding: 0, width: "100%" }}
                      option={option}
                    />
                  </div>
                </div>
              ) : (
                <div className={`${styles.isEmpty}`}>
                  <div className={`${styles.contentEmpty}`}>
                    <div className={`${styles.labelEmpty}`}>
                      <div className="t14-regular">
                        To set an origin and destination location:
                      </div>
                      <br />
                      <div className="t14-bold">
                        &#8226; Input the areas name on layer.
                      </div>
                      <div className="t14-bold">
                        &#8226; Click area on the map directly.
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }
};

export default TransportationCost;
