import styles from "./transportationCost.module.css";
import { useEffect, useState } from "react";
import { LoadingScreen } from "../../../components";
import MapTransportationCost from "../components/MapTransportationCost";
import CompareMapTransportation from "../components/compareMapTransportation";

const TransportationCost = ({ allData, listData, setListData, colorLayer }) => {
  const [loading, setLoading] = useState(true);
  const [isCompare, setIsCompare] = useState(false);
  const [origin, setOrigin] = useState(null);
  const [destination, setDestination] = useState(null);
  const [origin2, setOrigin2] = useState(null);
  const [destination2, setDestination2] = useState(null);
  const [transport, setTransport] = useState("Public Transport");
  const [transport2, setTransport2] = useState("Public Transport");

  useEffect(() => {
    setLoading(false);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  } else {
    return (
      <div className={`${styles.body}`}>
        {/* Is Compare Spliting map */}
        {isCompare ? (
          <CompareMapTransportation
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
            setListData={setListData}
            colorLayer={colorLayer}
            transport={transport}
            setTransport={setTransport}
            transport2={transport2}
            setTransport2={setTransport2}
          />
        )}
      </div>
    );
  }
};

export default TransportationCost;
