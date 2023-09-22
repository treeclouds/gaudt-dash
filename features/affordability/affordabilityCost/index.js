import styles from "./affordabilityCost.module.css";
import { useEffect, useState } from "react";
import { LoadingScreen } from "../../../components";
import MapAffordabilityCost from "../components/MapAffordabilityCost";
import CompareAffordability from "../components/compareAffordability";
import { getEconomicData } from "../../../api";

const AffordabilityCost = ({ allData, listData, setListData, colorLayer }) => {
  const [loading, setLoading] = useState(true);
  const [isCompare, setIsCompare] = useState(false);
  const [origin, setOrigin] = useState(null);
  const [destination, setDestination] = useState(null);
  const [origin2, setOrigin2] = useState(null);
  const [destination2, setDestination2] = useState(null);
  const [transport, setTransport] = useState("Public Transit");
  const [transport2, setTransport2] = useState("Public Transit");
  const [economicData, setEconomicData] = useState(null);

  async function getInitData() {
    await getEconomicData().then((res) => {
      console.log("RESPONSE ECONOMIC", res.dataset);
      setEconomicData(res.dataset);
    }).catch((err) => {
      console.log("ERROR", err)
    })
  }

  useEffect(() => {
    getInitData();
    setLoading(false);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  } else {
    return (
      <div className={`${styles.body}`}>
        {/* Is Compare Spliting map */}
        {isCompare ? (
          <CompareAffordability
            setIsCompare={setIsCompare}
            allData={allData}
            listData={listData}
            setListData={setListData}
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
            economicData={economicData}
          />
        ) : (
          <MapAffordabilityCost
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
            setListData={setListData}
            colorLayer={colorLayer}
            transport={transport}
            setTransport={setTransport}
            transport2={transport2}
            setTransport2={setTransport2}
            economicData={economicData}
          />
        )}
      </div>
    );
  }
};

export default AffordabilityCost;
