import Image from "next/image";
import Fillter from "./components/filter";
import ReactEcharts from "echarts-for-react";
import styles from "./transportationCost.module.css";
import { useEffect, useState } from "react";

const TransportationCost = () => {
  const [isCompare, setIsCompare] = useState(false);
  const [data, setData] = useState(["aa"]);
  const [option, setOption] = useState({});

  useEffect(() => {
    const option = {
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
              value: 3.8,
              itemStyle: { color: "#625ADF", barBorderRadius: [10, 10, 0, 0] },
            },
            {
              value: 12,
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
    setOption(option);
  }, []);
  return (
    <div className={`${styles.body}`}>
      {/* Is Comare Spliting map */}
      {isCompare ? null : (
        <>
          <div className={`${styles.main}`}>
            <Fillter />
          </div>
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
                      <b>Click area on the map</b> to set an origin and
                      destination location <b>or you can use search.</b>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default TransportationCost;
