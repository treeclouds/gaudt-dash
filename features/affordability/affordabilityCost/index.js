import Image from "next/image";
import CompareMap from "../components/compareMap";
import SingleMap from "../components/singleMap";
import { useEffect, useState } from "react";
import styles from "./affordabilityCost.module.css";
import SwitchButton from "../../../components/inputs/switchButton";
import { getDataAffordability, getDataVizhints } from "../../../api";
import { LoadingScreen } from "../../../components";
const AffordabilityCost = () => {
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
  const [selectedData, setSelectedData] = useState();

  const layerList = ["Layer 1", "Layer 2"];
  const [pos, setPos] = useState(0); // Hooks for switching layer
  const [colorLayer, setColorLayer] = useState([null]);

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


  const geoJSONURLs = [
    "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-pusat-rw.js",
    "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-selatan-rw.js",
    "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-barat-rw.js",
    "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-timur-rw.js",
    "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-utara-rw.js",
  ];

  function extractJSONFromResponse(responseText) {
    try {
      // Remove the variable declaration part (e.g., "var jpusatData =")
      const jsonString = responseText.replace(/^[^{]*({[\s\S]*)/, "$1");
      return JSON.parse(jsonString);
    } catch (error) {
      console.error("Error extracting JSON from response:", error);
      return null;
    }
  }
  async function addGeoJSONLayers(geoJSONURLs) {
    const result = [];
    try {
      for (const url of geoJSONURLs) {
        console.log("Fetching data from:", url);

        const response = await fetch(url);
        const responseText = await response.text();
        const geojsonData = extractJSONFromResponse(responseText);

        // Check if geojsonData is not null before adding it to the map
        if (geojsonData) {
          // Add GeoJSON source
          result.push(...geojsonData.features);
        }
      }
      const bigJson = {
        features: result,
        type: "FeatureCollection",
      };
      setAllData(bigJson);
      console.log("RESULT APPEND", bigJson);
    } catch (error) {
      console.error("Error adding GeoJSON layer:", error);
      const errorMessage = `Error adding GeoJSON layer: ${error.message}`;

      // Display the error message on the webpage
      const errorMessageElement = document.createElement("p");
      errorMessageElement.textContent = errorMessage;
      errorMessageElement.classList.add("error-message");
      document.body.appendChild(errorMessageElement);
    }
  }
  async function getInitData() {
    await getDataVizhints()
    .then((res) => {
      setColorLayer(res.data.metadata);
    })
    .catch((err) => {
      console.log(err);
    });
    await addGeoJSONLayers(geoJSONURLs);
   
    setLoading(false);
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
            setLoading={setLoading}
            setSelectedData={setSelectedData}
            colorLayer={colorLayer}
            label={"Affordability Cost"}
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
                  Typical Household. In this location, estimated driving costs
                  for this household are $15,419/yr.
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
                    <b>Click area on the map</b> to set an origin and
                    destination location <b>or you can use search.</b>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
};

export default AffordabilityCost;
