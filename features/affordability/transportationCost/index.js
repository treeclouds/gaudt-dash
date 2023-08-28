import Image from "next/image";
import styles from "./transportationCost.module.css";
import { useEffect, useState } from "react";
import SingleMap from "../components/singleMap";
import ReactEcharts from "echarts-for-react";
import CompareMap from "../components/compareMap";
import { LoadingScreen } from "../../../components";
import {
  getDataAffordability,
  getDataAffordabilityMaps,
  getDataVizhints,
  getDummy,
  getStaticProps,
} from "../../../api";
import NavItem from "../../../components/navitem";
import ChartComponent from "../components/ChartComponent";
import MapTransportationCost from "../components/MapTransportationCost";

const TransportationCost = ({ allData, listData, colorLayer }) => {
  const [loading, setLoading] = useState(true);
  const [isCompare, setIsCompare] = useState(false);
  const [data, setData] = useState();
  const [dataMap1, setDataMap1] = useState([]);
  const [dataMap2, setDataMap2] = useState([]);
  const [option, setOption] = useState({});
  const [origin, setOrigin] = useState(null);
  const [destination, setDestination] = useState(null);
  const [origin2, setOrigin2] = useState(null);
  const [destination2, setDestination2] = useState(null);
  const [transport, setTransport] = useState("Public Transport");
  const [transport2, setTransport2] = useState("Public Transport");
  const [selectedData, setSelectedData] = useState();

  const layerList = ["Layer 1", "Layer 2"];
  const [pos, setPos] = useState(0); // Hooks for switching layer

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

  // // "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-pusat-rw_v2.js",
  // // "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-selatan-rw_v2.js",
  // // "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-barat-rw_v2.js",
  // // "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-timur-rw_v2.js",
  // // "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-utara-rw_v2.js",
  // const geoJSONURLs = [
  //   "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-pusat-rw.js",
  //   "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-selatan-rw.js",
  //   "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-barat-rw.js",
  //   "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-timur-rw.js",
  //   "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-utara-rw.js",
  // ];

  // function extractJSONFromResponse(responseText) {
  //   try {
  //     // Remove the variable declaration part (e.g., "var jpusatData =")
  //     const jsonString = responseText.replace(/^[^{]*({[\s\S]*)/, "$1");
  //     return JSON.parse(jsonString);
  //   } catch (error) {
  //     console.error("Error extracting JSON from response:", error);
  //     return null;
  //   }
  // }
  // async function addGeoJSONLayers(geoJSONURLs) {
  //   const result = [];
  //   try {
  //     for (const url of geoJSONURLs) {
  //       console.log("Fetching data from:", url);

  //       const response = await fetch(url);
  //       const responseText = await response.text();
  //       const geojsonData = extractJSONFromResponse(responseText);

  //       // Check if geojsonData is not null before adding it to the map
  //       if (geojsonData) {
  //         // Add GeoJSON source
  //         result.push(...geojsonData.features);
  //       }
  //     }
  //     const bigJson = {
  //       features: result,
  //       type: "FeatureCollection",
  //     };

  //     const listData = result.filter((obj, index) => {
  //       return index === result.findIndex(o => obj.properties.WADMKD === o.properties.WADMKD);
  //     });
  //     setListData(listData)
  //     console.log("Filter data", listData)
  //     setAllData(bigJson);
  //     console.log("RESULT APPEND", bigJson);
  //   } catch (error) {
  //     console.error("Error adding GeoJSON layer:", error);
  //     const errorMessage = `Error adding GeoJSON layer: ${error.message}`;

  //     // Display the error message on the webpage
  //     const errorMessageElement = document.createElement("p");
  //     errorMessageElement.textContent = errorMessage;
  //     errorMessageElement.classList.add("error-message");
  //     document.body.appendChild(errorMessageElement);
  //   }
  // }
  // async function getInitData() {
  //   await addGeoJSONLayers(geoJSONURLs);
  //   await getDataVizhints().then((res) => {
  //     setColorLayer(res.data.metadata)
  //   }).catch((err) => {
  //     console.log(err)
  //   });
  //   setLoading(false);

  // }

  useEffect(() => {
    setOption(dummy);
    setLoading(false);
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
            listData={listData}
            colorLayer={colorLayer}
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
          <MapTransportationCost
            setIsCompare={setIsCompare}
            origin={origin}
            setOrigin={setOrigin}
            destination={destination}
            destination2={destination2}
            origin2={origin2}
            setOrigin2={setOrigin2}
            setDestination2={setDestination2}
            setDestination={setDestination}
            allData={allData}
            listData={listData}
            colorLayer={colorLayer}
            transport={transport}
            setTransport={setTransport}
            transport2={transport2}
            setTransport2={setTransport2}
          />
          // <SingleMap
          //   setIsCompare={setIsCompare}
          //   allData={allData}
          //   listData={listData}
          //   origin={origin}
          //   setOrigin={setOrigin}
          //   destination={destination}
          //   destination2={destination2}
          //   origin2={origin2}
          //   setOrigin2={setOrigin2}
          //   setDestination2={setDestination2}
          //   setDestination={setDestination}
          //   transport={transport}
          //   setTransport={setTransport}
          //   transport2={transport2}
          //   setTransport2={setTransport2}
          //   setLoading={setLoading}
          //   setSelectedData={setSelectedData}
          //   colorLayer={colorLayer}
          //   label={"Transportation Cost"}
          // />
        )}
        {/* {isCompare ? (
          <div className={`${styles.secondary}`}>
            <div
              className={`${styles.header} d-flex justify-content-between px-4 mb-1 pt-3`}
            >
              <div className={``}>Comparative Analysis</div>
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
              {layerList.map((item, index) => (
                <div
                  className={`${styles.navItem} t16-bold`}
                  key={index}
                  onClick={() => setPos(index)}
                >
                  {index === pos ? (
                    <NavItem item={item} active={true} />
                  ) : (
                    <NavItem item={item} active={false} />
                  )}
                </div>
              ))}
            </div>
            <div className={`d-flex justify-content-between px-4 mb-1 pt-3`}>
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
                  Transportation costs are considered affordable if they are 15%
                  or less of household income, or $9,258/yr for the Regional
                  Typical Household. In this location, estimated driving costs
                  for this household are $15,419/yr.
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
                        <div className={`${styles.textTitleCard}`}>Driving</div>
                      </div>
                    </div>
                    <div className={`${styles.cardContent}`}>
                      <div className={`${styles.cardValue}`}>
                        {selectedData["T driving"]}
                      </div>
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
                        <div className={`${styles.textTitleCard}`}>Transit</div>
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
            </div>
          </div>
        ) : (
          <div className={`${styles.secondary}`}>
           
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
                        <div className={`${styles.cardValue}`}>
                          {selectedData ? selectedData["T driving"] : 0}
                        </div>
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
                        <div className={`${styles.cardValue}`}>
                          {selectedData ? selectedData["T transit"] : 0}
                        </div>
                        <div className={`${styles.cardParam}`}>/ Hour</div>
                      </div>
                    </div>
                  </div>
                  <div className={`${styles.chart}`}>
                    <div className={`${styles.chartTitle}`}>Average Cost</div>
                    <ChartComponent data={selectedData} style={{padding: '20px'}}/>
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
        )} */}
      </div>
    );
  }
};

export default TransportationCost;
