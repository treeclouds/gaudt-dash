// CompareAffordability
import { Layer, Map, Source } from "react-map-gl";
import FilterCompare from "../filterCompare";
import styles from "./compareMap.module.css";
import { useEffect, useMemo, useState } from "react";

// import MapAffordability from "../MapTransport";

import { Color, ContentWrapper, Summary, Wrapper, WrapperRight } from "./element";
import Image from "next/image";
import { formatCurrency } from "../../../../utils/formatter";
import MapCompareAffordability from "../mapCompareAffordability";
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
const CompareAffordability = ({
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
  const [allLocation, setAllLocation] = useState();
  const selectedOrigin = (origin && origin.WADMKD) || "";
  const selectedDestination = (destination && destination.WADMKD) || "";
  const [posLayer, setPosLayer] = useState(0);
  const [listColor, setListColor] = useState([]);
  const [listGrade, setListGrade] = useState([]);
  const [listColor2, setListColor2] = useState([]);
  const [listGrade2, setListGrade2] = useState([]);
  const [summary, setSummary] = useState("");
  const [summary2, setSummary2] = useState("");
  
  function styleMap() {
    const values = [];
    const filterLayer =
      transport === "Public Transit"
        ? "affordability transit"
        : transport === "Ride Hailing"
        ? "affordability driving"
        : transport === "Private Vehicle: Car"
        ? "affordability driving"
        : transport === "Private Vehicle: Motorcycle"
        ? "affordability driving"
        : "affordability transit";
    const tempColor = colorLayer[filterLayer]["color"];
    const tempGrade = colorLayer[filterLayer]["grades"];

    setListColor(tempColor);
    setListGrade(tempGrade);

    for (let i = 0, len = tempColor.length; i < len; i++) {
      values.push(tempGrade[i]);
      values.push(tempColor[i]);
    }

    const filterBy =
      transport === "Public Transit"
        ? "tCostRatio"
        : transport === "Ride Hailing"
        ? "rh.gocar"
        : transport === "Private Vehicle: Car"
        ? "rh.tw.gojek"
        : transport === "Private Vehicle: Motorcycle"
        ? "d.cost"
        : "fare_standard";

    const temp = ["interpolate", ["linear"], ["get", filterBy]];
  }

  function IsJsonString(str) {
    try {
      var json = JSON.parse(str);
      return typeof json === "object";
    } catch (e) {
      return false;
    }
  }
  
  function getColor(d) {
    return d > listGrade[7]
      ? listColor[7]
      : d > listGrade[6]
      ? listColor[6]
      : d > listGrade[5]
      ? listColor[5]
      : d > listGrade[4]
      ? listColor[4]
      : d > listGrade[3]
      ? listColor[3]
      : d > listGrade[2]
      ? listColor[2]
      : d > listGrade[1]
      ? listColor[1]
      : d > listGrade[0]
      ? listColor[0]
      : listColor[0];
  }

  function getIncomeLevel(kab_kota) {
    let income = 0;

    if (kab_kota == 0) {
      income = "<i>no data</i>";
    } else if (kab_kota == "JAKARTA BARAT") {
      income = 7601612.9;
    } else if (kab_kota == "JAKARTA TIMUR") {
      income = 7601612.9;
    } else if (kab_kota == "JAKARTA UTARA") {
      income = 7601612.9;
    } else if (kab_kota == "JAKARTA SELATAN") {
      income = 7601612.9;
    } else if (kab_kota == "JAKARTA PUSAT") {
      income = 7601612.9;
    }
    return income;
  }


  function gethCost(kab_kota) {
    let hCost = 0;

    if (kab_kota == 0) {
      hCost = "<i>no data</i>";
    } else if (kab_kota == "JAKARTA BARAT") {
      hCost = 728109.74;
    } else if (kab_kota == "JAKARTA TIMUR") {
      hCost = 757004.63;
    } else if (kab_kota == "JAKARTA UTARA") {
      hCost = 767450.4;
    } else if (kab_kota == "JAKARTA SELATAN") {
      hCost = 797014.78;
    } else if (kab_kota == "JAKARTA PUSAT") {
      hCost = 1237300.61;
    }
    return hCost;
  }

  async function updateDataMap(_fromOrigin) {
    let temp = allData;
    const filterBy =
      transport === "Public Transit"
        ? "t.fare"
        : transport === "Ride Hailing"
        ? "rh.gocar"
        : transport === "Private Vehicle: Car"
        ? "rh.tw.gojek"
        : transport === "Private Vehicle: Motorcycle"
        ? "d.cost"
        : "fare_standard";

    await temp.features.forEach((item) => {
      const tempItem = _fromOrigin[item.properties["WADMKD"]];

      if (tempItem) {
        let income = getIncomeLevel(item.properties["WADMKK"]);
        let home_loc_hCost = gethCost(item.properties["WADMKK"]);
        let transitCost = 0;
        let transitCostIntg = "<i>Not eligible</i>";
        if (tempItem["t.fare_intg"] != 0) {
          transitCostIntg = "IDR " + tempItem["t.fare_intg"];
          transitCost = tempItem ? tempItem["t.fare_intg"] * 2 * 30.5 : 0;
        } else {
          transitCost = tempItem ? tempItem["t.fare"] * 2 * 30.5 : 0;
        }
        const affordabillity =
          Math.round(100 * ((transitCost + home_loc_hCost) / income) * 100) /
          100;
        const hCostRatio =
          Math.round(100 * (home_loc_hCost / income) * 100) / 100;
        const tCostRatio = Math.round(100 * (transitCost / income) * 100) / 100;

        item.properties["t.dist"] = parseFloat(tempItem["t.dist"]);
        item.properties["d.dist"] = parseFloat(tempItem["d.dist"]);
        item.properties["t.fare"] = parseFloat(tempItem["t.fare"]);
        item.properties["rh.gocar"] = parseFloat(tempItem["rh.gocar"]);
        item.properties["rh.tw.gojek"] = parseFloat(tempItem["rh.tw.gojek"]);
        item.properties["d.cost"] = parseFloat(tempItem["d.cost"]);
        item.properties["tw.cost"] = parseFloat(tempItem["tw.cost"]);
        item.properties["affordabillity"] = affordabillity;
        item.properties["hCostRatio"] = hCostRatio;
        item.properties["tCostRatio"] = tCostRatio;
        item.properties["home_loc_hCost"] = parseFloat(home_loc_hCost);
        item.properties["income"] = parseFloat(income);
        item.properties["transitCost"] = parseFloat(transitCost);
        item.properties["color"] = getColor(parseFloat(tempItem[filterBy]));
      } else {
        item.properties["t.dist"] = 0;
        item.properties["d.dist"] = 0;
        item.properties["t.fare"] = 0;
        item.properties["rh.gocar"] = 0;
        item.properties["rh.tw.gojek"] = 0;
        item.properties["d.cost"] = 0;
        item.properties["tw.cost"] = 0;
        item.properties["affordabillity"] = 0;
        item.properties["hCostRatio"] = 0;
        item.properties["tCostRatio"] = 0;
        item.properties["home_loc_hCost"] = 0;
        item.properties["income"] = 0;
        item.properties["transitCost"] = 0;
        item.properties["color"] = getColor(0);
      }
    });

    const listData = temp.features.filter((obj, index) => {
      return (
        index ===
        temp.features.findIndex(
          (o) => obj.properties.WADMKD === o.properties.WADMKD
        )
      );
    });

    setListData(listData);
    setAllLocation(temp);
    styleMap();
  }
  // Handle if Transportation is changing
  useEffect(() => {
    styleMap();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transport, origin, destination, origin2, destination2, filterOrigin, filterDestination]);

  async function getSummaryAPI() {
    await getSummary(origin.WADMKD, destination.WADMKD).then((res) => {
      setSummary2(res.data.summary);
    })
    await getSummary(origin2.WADMKD, destination2.WADMKD).then((res) => {
      setSummary2(res.data.summary);
    })
  }
  useEffect(() => {
   
    const temp = JSON.parse(localStorage.getItem("originAffordability"));
    if (temp) {
      setOrigin(temp);
      let from_origin;
      if (IsJsonString(temp.from_origin)) {
        from_origin = JSON.parse(temp.from_origin);
      } else {
        from_origin = temp.from_origin;
      }

      updateDataMap(from_origin);
      const tempDestiantion = JSON.parse(
        localStorage.getItem("destinatinoAffordability")
      );
      if (tempDestiantion) {
        setDestination(tempDestiantion);
      }
    }
    getSummaryAPI()
  }, [allData]);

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
      setDestination(destination2);
      setTransport(transport2);
      setTransport2(null);
      setOrigin2(null);
      setDestination2(null);
    } else {
      setTransport2(null);
      setOrigin2(null);
      setDestination2(null);
    }
    setIsCompare(false);
  }

  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.map}`}>
        <MapCompareAffordability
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
            <div className="t12-regular">{listGrade[0]}%</div>
            <div className="t12-regular">{listGrade[1]}%</div>
            <div className="t12-regular">{listGrade[2]}%</div>
            <div className="t12-regular">{listGrade[3]}%</div>
            <div className="t12-regular">{listGrade[4]}%</div>
            <div className="t12-regular">{listGrade[5]}%</div>
            <div className="t12-regular">{listGrade[6]}%</div>
            <div className="t12-regular">
              {">"}
              {listGrade[7]}%
            </div>
          </ContentWrapper>
        </Wrapper>
      </div>
      <div className={`${styles.map}`}>
        <MapCompareAffordability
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
            <div className="t12-regular">{listGrade[0]}%</div>
            <div className="t12-regular">{listGrade[1]}%</div>
            <div className="t12-regular">{listGrade[2]}%</div>
            <div className="t12-regular">{listGrade[3]}%</div>
            <div className="t12-regular">{listGrade[4]}%</div>
            <div className="t12-regular">{listGrade[5]}%</div>
            <div className="t12-regular">{listGrade[6]}%</div>
            <div className="t12-regular">
              {">"}
              {listGrade[7]}%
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
              Layer {item}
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
            {/* <div className={`t14-semibold`}>Shortest Distance</div> */}
            <div className={`contentCard`}>
              <div className={`cardTitle`}>
                <Image
                  alt="/icons/affordability/directionsBus.svg"
                  src={"/icons/affordability/directionsBus.svg"}
                  width={16}
                  height={16}
                />
                <div className={`textTitleCard`}>Affordability Cost Ratio</div>
              </div>
              <div className={`cardContent`}>
                <div className={`cardValue`}>
                  {posLayer === 0
                    ? destination?.["affordabillity"]
                    : destination2?.["affordabillity"]}
                  %
                </div>
              </div>
            </div>
            <div className={`contentCard`}>
              <div className={`cardTitle`}>
                <Image
                  alt="/icons/affordability/directionsBus.svg"
                  src={"/icons/affordability/directionsBus.svg"}
                  width={16}
                  height={16}
                />
                <div className={`textTitleCard`}>Housing Cost Ratio</div>
              </div>
              <div className={`cardContent`}>
                <div className={`cardValue`}>
                  {posLayer === 0
                    ? destination?.["hCostRatio"]
                    : destination2?.["hCostRatio"]}
                  %
                </div>
              </div>
              <div className={`dashed`} />
              <div className={`cardTitle`}>
                <div className={`textTitleCard`}>Breakdown</div>
              </div>
              <div className={`row g-0 cardTable`}>
                <div className={`col t14-regular`}>Cost:</div>
                <div className={`col t16-bold`}>
                  {posLayer === 0
                    ? formatCurrency(destination?.["home_loc_hCost"])
                    : formatCurrency(destination2?.["home_loc_hCost"])}
                </div>
              </div>
              <div className={`row g-0 cardTable`}>
                <div className={`col t14-regular`}>Median Income:</div>
                <div className={`col t16-bold`}>
                  {posLayer === 0
                    ? formatCurrency(
                      destination?.["income"]
                      )
                    : formatCurrency(
                      destination2?.["income"])}
                </div>
              </div>
            </div>

            <div className={`contentCard`}>
              <div className={`cardTitle`}>
                <Image
                  alt="/icons/affordability/directionsBus.svg"
                  src={"/icons/affordability/directionsBus.svg"}
                  width={16}
                  height={16}
                />
                <div className={`textTitleCard`}>Transportation Cost Ratio</div>
              </div>
              <div className={`cardContent`}>
                <div className={`cardValue`}>
                  {posLayer === 0
                    ? destination?.["tCostRatio"]
                    : destination2?.["tCostRatio"]}
                  %
                </div>
              </div>
              <div className={`dashed`} />
              <div className={`cardTitle`}>
                <div className={`textTitleCard`}>Breakdown</div>
              </div>
              <div className={`row g-0 cardTable`}>
                <div className={`col t14-regular`}>Cost:</div>
                <div className={`col t16-bold`}>
                  {posLayer === 0
                    ? formatCurrency(destination?.["transitCost"])
                    : formatCurrency(destination2?.["transitCost"])}
                </div>
              </div>
              <div className={`row g-0 cardTable`}>
                <div className={`col t14-regular`}>Median Income:</div>
                <div className={`col t16-bold`}>
                {posLayer === 0
                    ? formatCurrency(
                      destination?.["income"]
                      )
                    : formatCurrency(
                      destination2?.["income"])}
                </div>
              </div>
            </div>
          </div>
          <div
            className="t12-regular"
            style={{ color: "#98A2B3", marginTop: "12px" }}
          >
            Data Source: Bank Indonesia
          </div>
        </>
      </Summary>
    </div>
  );
};

export default CompareAffordability;
