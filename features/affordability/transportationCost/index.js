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

const TransportationCost = ({ allData, listData, setListData, colorLayer }) => {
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
      </div>
    );
  }
};

export default TransportationCost;
