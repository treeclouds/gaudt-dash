// Transportation
import styles from "./compareMap.module.css";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Color,
  ContentWrapper,
  Summary,
  Wrapper,
  WrapperRight,
} from "./element";
import Image from "next/image";
import ReactEcharts from "echarts-for-react";
import MapTransport from "../MapTransport";
import Legend from "../Legend";
import { getSummary } from "../../../../api";

const MAPBOX_TOKEN =
  "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ";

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
          value: 0,
          itemStyle: { color: "#625ADF", barBorderRadius: [10, 10, 0, 0] },
        },
        {
          value: 0,
          itemStyle: { color: "#7ACAF4", barBorderRadius: [10, 10, 0, 0] },
        },
        {
          value: 0,
          itemStyle: { color: "#FDB022", barBorderRadius: [10, 10, 0, 0] },
        },
      ],
      type: "bar",
    },
  ],
};
const CompareMapTransportation = ({
  setIsCompare,
  allData,
  setListData,
  listData,
  colorLayer,
  origin,
  setOrigin,
  destination,
  destination2,
  origin2,
  setOrigin2,
  setDestination2,
  setDestination,
  transport,
  setTransport,
  transport2,
  setTransport2,
}) => {
  const [viewState, setViewState] = useState({
    longitude: -122.43,
    latitude: 37.78,
    zoom: 12,
    pitch: 30,
  });

  const selectedOrigin = (origin && origin.WADMKD) || "";
  const selectedDestination = (destination && destination.WADMKD) || "";
  const [posLayer, setPosLayer] = useState(0);
  const [option, setOption] = useState(dummy);
  const [listColor, setListColor] = useState([]);
  const [listGrade, setListGrade] = useState([]);
  const [listColor2, setListColor2] = useState([]);
  const [listGrade2, setListGrade2] = useState([]);
  const [summary, setSummary] = useState("");
  const [summary2, setSummary2] = useState("");

  async function getSummaryAPI() {
    await getSummary(origin.WADMKD, destination.WADMKD).then((res) => {
      setSummary2(res.data.summary);
    })
    await getSummary(origin2.WADMKD, destination2.WADMKD).then((res) => {
      setSummary2(res.data.summary);
    })
  }

  useEffect(() => {
    if (destination) {
      getSummaryAPI()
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
        // tooltip: {
        //   tringger: "item",
        //   formatter: function(params) {
        //     // Assuming you're working with a basic series
        //     const value = params[0].data;  // Adjust accordingly if you have multiple series or different data structures

        //     const multipliedValue = value * 1000;

        //     return `<b>${params[0].name}</b><br/>Cost: <b>${multipliedValue}</b>`;
        // }
        // },
        series: [
          {
            data: [
              {
                value:
                  posLayer === 0
                    ? destination?.["rh.gocar"] / 1000
                    : destination2?.["rh.gocar"] / 1000,
                itemStyle: {
                  color: "#625ADF",
                  barBorderRadius: [10, 10, 0, 0],
                },
              },
              {
                value:
                  posLayer === 0
                    ? destination?.["rh.tw.gojek"] / 1000
                    : destination2?.["rh.tw.gojek"] / 1000,
                itemStyle: {
                  color: "#7ACAF4",
                  barBorderRadius: [10, 10, 0, 0],
                },
              },
              {
                value:
                  posLayer === 0
                    ? destination?.["t.fare"] / 1000
                    : destination2?.["t.fare"] / 1000,
                itemStyle: {
                  color: "#FDB022",
                  barBorderRadius: [10, 10, 0, 0],
                },
              },
            ],
            type: "bar",
          },
        ],
      };
      
      setOption(dummy);
    } else {
      setOption({});
    }
  }, [destination, destination2, posLayer]);

  const filterOrigin = useMemo(
    () => ["in", "WADMKD", selectedOrigin],
    [selectedOrigin]
  );

  const filterDestination = useMemo(
    () => ["in", "WADMKD", selectedDestination],
    [selectedDestination]
  );

  function handleClose(temp) {
    if (temp === 1) {
      setOrigin(origin2);
      localStorage.setItem("origin", JSON.stringify(origin2));
      setDestination(destination2);
      localStorage.setItem("destination", JSON.stringify(destination2));
      setTransport(transport2);
      setTransport2(null);
      setOrigin2(null);
      setDestination2(null);
      setOption(dummy)
    } else {
      setTransport2(null);
      setOrigin2(null);
      setDestination2(null);
      setOption(dummy)

    }
    setIsCompare(false);
  }

  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.map}`}>
        <MapTransport
          origin={origin}
          setOrigin={setOrigin}
          destination={destination}
          setDestination={setDestination}
          allData={allData}
          setListData={setListData}
          listData={listData}
          colorLayer={colorLayer}
          transport={transport}
          setTransport={setTransport}
          tipe={1}
          closeHandle={handleClose}
          setListColor={setListColor}
          listColor={listColor}
          setListGrade={setListGrade}
          listGrade={listGrade}
          setSummary={setSummary}
        />
        <Wrapper>
          <p className="t14-bold">{transport}</p>
          <ContentWrapper>
            <Color color={listColor[0]} />
            <Color color={listColor[1]} />
            <Color color={listColor[2]} />
            <Color color={listColor[3]} />
            <Color color={listColor[4]} />
            <Color color={listColor[5]} />
            <Color color={listColor[6]} />
            <Color color={listColor[7]} />
            <div className="t12-regular">{listGrade[0] / 1000}K</div>
            <div className="t12-regular">{listGrade[1] / 1000}K</div>
            <div className="t12-regular">{listGrade[2] / 1000}K</div>
            <div className="t12-regular">{listGrade[3] / 1000}K</div>
            <div className="t12-regular">{listGrade[4] / 1000}K</div>
            <div className="t12-regular">{listGrade[5] / 1000}K</div>
            <div className="t12-regular">{listGrade[6] / 1000}K</div>
            <div className="t12-regular">
              {">"}
              {listGrade[7] / 1000}K
            </div>
          </ContentWrapper>
        </Wrapper>
      </div>
      <div className={`${styles.map}`}>
        <MapTransport
          origin={origin2}
          setOrigin={setOrigin2}
          destination={destination2}
          setDestination={setDestination2}
          allData={allData}
          setListData={setListData}
          listData={listData}
          colorLayer={colorLayer}
          transport={transport2}
          setTransport={setTransport2}
          tipe={2}
          closeHandle={handleClose}
          setListColor={setListColor2}
          listColor={listColor2}
          setListGrade={setListGrade2}
          listGrade={listGrade2}
          setSummary={setSummary2}
        />
        <WrapperRight>
          <p className="t14-bold">{transport2}</p>
          <ContentWrapper>
            <Color color={listColor[0]} />
            <Color color={listColor[1]} />
            <Color color={listColor[2]} />
            <Color color={listColor[3]} />
            <Color color={listColor[4]} />
            <Color color={listColor[5]} />
            <Color color={listColor[6]} />
            <Color color={listColor[7]} />
            <div className="t12-regular">{listGrade[0] / 1000}K</div>
            <div className="t12-regular">{listGrade[1] / 1000}K</div>
            <div className="t12-regular">{listGrade[2] / 1000}K</div>
            <div className="t12-regular">{listGrade[3] / 1000}K</div>
            <div className="t12-regular">{listGrade[4] / 1000}K</div>
            <div className="t12-regular">{listGrade[5] / 1000}K</div>
            <div className="t12-regular">{listGrade[6] / 1000}K</div>
            <div className="t12-regular">
              {">"}
              {listGrade[7] / 1000}K
            </div>
          </ContentWrapper>
        </WrapperRight>
      </div>
      <Summary>
        <div className={`title t16-semibold`}>
          Comparative Analysis
          <Image
            alt="/icons/options.svg"
            src={"/icons/options.svg"}
            width={20}
            height={20}
            style={{ cursor: "pointer" }}
            className="hidden"

          />
        </div>
        <div className="switchLayer">
          {[1, 2].map((item, index) => (
            <div
              key={index}
              className={`layer t14-regular ${
                index === posLayer ? "active" : null
              }`}
              onClick={() => {
                setPosLayer(index);
              }}
            >
              Filter {item}
            </div>
          ))}
        </div>
        <>
          <div className={`location`}>
            <div className={`iconLabel t14-semibold`}>
              <Image
                alt="/icons/affordability/dotPurple.svg"
                src={"/icons/affordability/dotPurple.svg"}
                width={14}
                height={14}
                style={{ cursor: "pointer" }}
              />
              {posLayer === 0 ? origin?.WADMKD : origin2?.WADMKD}
            </div>
            <div className={`iconLabel`}>
              <Image
                alt="/icons/arrow.svg"
                src={"/icons/arrow.svg"}
                width={14}
                height={14}
              />
            </div>
            <div className={`iconLabel t14-semibold`}>
              <Image
                alt="/icons/location.svg"
                src={"/icons/location.svg"}
                width={14}
                height={14}
              />
              {posLayer === 0 ? destination?.WADMKD : destination2?.WADMKD}
            </div>
          </div>
          <div className={`description t14-regular`}>
              {posLayer === 0 ? summary : summary2}
          </div>
          <div className={`shortDistance`}>
            <div className={`t14-semibold`}>Shortest Distance</div>
            <div className={`contentCard`}>
              <div className={`cardTitle`}>
                <Image
                  alt="/icons/affordability/directionsBus.svg"
                  src={"/icons/affordability/directionsBus.svg"}
                  width={16}
                  height={16}
                />

                <div className={`textTitleCard`}>Driving</div>
              </div>
              <div className={`cardContent`}>
                <div className={`cardValue`}>
                  {posLayer === 0
                    ? (destination?.["d.dist"] / 1000).toFixed(2) ?? 0
                    : (destination2?.["d.dist"] / 1000).toFixed(2) ?? 0}
                </div>
                <div className={`cardParam`}> KM</div>
              </div>
              <div className={`dashed`} />
              <div className={`cardTitle`}>
                <Image
                  alt="/icons/affordability/directionsBus.svg"
                  src={"/icons/affordability/directionsBus.svg"}
                  width={16}
                  height={16}
                />
                <div className={`textTitleCard`}>Transit</div>
              </div>
              <div className={`cardContent`}>
                <div className={`cardValue`}>
                  {posLayer === 0
                    ? (destination?.["t.dist"] / 1000).toFixed(2) ?? 0
                    : (destination2?.["t.dist"] / 1000).toFixed(2) ?? 0}
                </div>
                <div className={`cardParam`}> KM</div>
              </div>
            </div>
          </div>
          <div className={`chart`}>
            <div className={`t14-semibold`}>Average Cost</div>
            <ReactEcharts
              style={{ margin: 0, padding: 0, width: "100%" }}
              option={option}
            />
          </div>
        </>
      </Summary>
    </div>
  );
};

export default CompareMapTransportation;
