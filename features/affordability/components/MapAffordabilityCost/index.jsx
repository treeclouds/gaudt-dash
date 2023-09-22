import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import {
  Container,
  FilterContainer,
  MapContainer,
  Summary,
  SummaryEmpty,
} from "./element";
import { Layer, Map, Marker, Popup, Source } from "react-map-gl";
import { DropDown } from "../../../../components/inputs/dropdown";
import ReactEcharts from "echarts-for-react";
import Image from "next/image";
import DropDownCardAfforadbility from "../dropDownCardAfforadbility";
import ModalCompareMap from "../modalCompareMap";
import { formatCurrency } from "../../../../utils/formatter";
import Legend from "../Legend";
import { getSummary } from "../../../../api";

const MAPBOX_TOKEN =
  "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ";

const transportData = [
  "Public Transit",
  "Ride Hailing",
  "Private Vehicle: Car",
  "Private Vehicle: Motorcycle",
];

const filterLayer = {
  id: "outline",
  type: "line",
  source: "maine",
  layout: {},
  paint: {
    "line-color": "#98A2B3",
    "line-width": 0.5,
  },
};

const originLayer = {
  id: "oriOutline",
  type: "line",
  source: "maine",
  layout: {},
  paint: {
    "line-color": "#F04438",
    "line-dasharray": [2, 1],
    "line-width": 0.5,
  },
};

const originPolygon = {
  id: "oriPoly",
  type: "fill",
  source: "maine",
  layout: {},
  paint: {
    "fill-color": ["interpolate", ["linear"], ["get", "WADMKD"], 1, "#f7fcf0"],
    "fill-opacity": 1,
  },
};

const destinationLayer = {
  id: "destinationLayer",
  type: "line",
  source: "maine",
  layout: {},
  paint: {
    "line-color": "#F04438",
    "line-dasharray": [2, 1],
    "line-width": 0.5,
  },
};

const filterPolygon = {
  id: "desPoly",
  type: "fill",
  source: "maine",
  layout: {},
  paint: {
    "fill-color": ["interpolate", ["linear"], ["get", "WADMKD"], 1, "#DAEED1"],
    "fill-opacity": 1,
  },
};

const MapAffordabilityCost = ({
  setIsCompare,
  allData,
  listData,
  setListData,
  colorLayer,
  origin,
  setOrigin,
  origin2,
  setOrigin2,
  destination,
  setDestination,
  destination2,
  setDestination2,
  transport,
  setTransport,
  transport2,
  setTransport2,
}) => {
  const mapRef = useRef();
  const [allLocation, setAllLocation] = useState();
  const [layer, setLayer] = useState({});
  const [listColor, setListColor] = useState([]);
  const [listGrade, setListGrade] = useState([]);
  const [isOpenLocation, setIsOpenLocation] = useState(false);
  // const [transport, setTransport] = useState("Public Transport");
  const [fillOriginStyle, setFillOriginStyle] = useState(originPolygon);
  const [openModal, setOpenModal] = useState(false);
  const [summary, setSummary] = useState("");

  const [fillDestinationStyle, setFillDestinationStyle] =
    useState(filterPolygon);

  const [viewPort, setViewPort] = useState({
    longitude: 106.80969,
    latitude: -6.20008,
    zoom: 12,
    maxZoom:15,

  });

  const [hoverInfo, setHoverInfo] = useState({
    longitude: null,
    latitude: null,
    countyName: "",
    color: "#FFF",
  });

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
    const styleLayer = {
      id: "data",
      type: "fill",
      source: "data",
      paint: {
        "fill-color": temp.concat(values),
        "fill-opacity": 0.5,
      },
    };
    setLayer(styleLayer);
  }

  async function getSummaryAPI(_origin, _destination) {
    await getSummary(_origin, _destination).then((res) => {
      setSummary(res.data.summary);
    });
  }

  // Handle if Transportation is changing
  useEffect(() => {
    styleMap();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transport, origin, destination, filterOrigin, filterDestination]);

  function IsJsonString(str) {
    try {
      var json = JSON.parse(str);
      return typeof json === "object";
    } catch (e) {
      return false;
    }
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
        getSummaryAPI(temp.WADMKD, tempDestiantion.WADMKD);
      }
    }
    // styleMap();
    setAllLocation(allData);
  }, [allData]);

  async function handleApply(tempOrigin, tempDestination) {
    if (tempOrigin) {
      setOrigin(tempOrigin);
      localStorage.setItem("originAffordability", JSON.stringify(tempOrigin));
      setAllLocation(null);
      updateDataMap(tempOrigin.from_origin);
      setFillOriginStyle(updateStyleClick("originStyle", "#FFF"));
      if (tempDestination) {
        setDestination(tempDestination);
        getSummaryAPI(tempOrigin.WADMKD, tempDestination.WADMKD);
        localStorage.setItem(
          "destinatinoAffordability",
          JSON.stringify(tempDestination)
        );
        setFillDestinationStyle(
          updateStyleClick("destinationStyle", tempDestination.color)
        );
      }
    }
  }

  function updateStyleClick(_id, _color) {
    return {
      id: _id,
      type: "fill",
      source: "maine",
      layout: {},
      paint: {
        "fill-color": ["interpolate", ["linear"], ["get", "WADMKD"], 1, _color],
        "fill-opacity": 1,
      },
    };
  }

  const selectedOrigin = (origin && origin.OBJECTID) || "";
  const selectedDestination = (destination && destination.OBJECTID) || "";

  const filterOrigin = useMemo(
    () => ["in", "OBJECTID", selectedOrigin],
    [selectedOrigin]
  );

  const filterDestination = useMemo(
    () => ["in", "OBJECTID", selectedDestination],
    [selectedDestination]
  );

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

  const onClick = useCallback(
    (event) => {
      const feature = event.features && event.features[0];
      if (feature) {
        let from_origin;
        let coordinate;
        const temp = feature.properties;
        if (IsJsonString(temp.from_origin)) {
          from_origin = JSON.parse(temp.from_origin);
          temp["from_origin"] = from_origin;
        } else {
          from_origin = temp.from_origin;
        }
        if (IsJsonString(temp.centroid)) {
          coordinate = JSON.parse(temp.centroid);
          temp["centroid"] = coordinate;
        } else {
          coordinate = temp.centroid;
        }

        setViewPort({
          ...viewPort,
          longitude: coordinate.lng,
          latitude: coordinate.lat,
        });

        temp["longitude"] = coordinate.lng;
        temp["latitude"] = coordinate.lat;
        if (origin) {
          if (destination) {
            localStorage.setItem("destinatinoAffordability", null);
            setDestination(null);
            setOrigin(temp);
            localStorage.setItem("originAffordability", JSON.stringify(temp));
            setAllLocation(null);
            updateDataMap(from_origin);
            setFillOriginStyle(updateStyleClick("originStyle", "#FFF"));
          } else {
            setDestination(temp);
            getSummaryAPI(origin.WADMKD, temp.WADMKD);
            localStorage.setItem(
              "destinatinoAffordability",
              JSON.stringify(temp)
            );
            setFillDestinationStyle(
              updateStyleClick("destinationStyle", feature.properties.color)
            );
          }
        } else {
          localStorage.setItem("destinatinoAffordability", null);
          setDestination(null);
          setOrigin(temp);
          localStorage.setItem("originAffordability", JSON.stringify(temp));
          setFillOriginStyle(updateStyleClick("originStyle", "#FFF"));
          // updateDataMap(from_origin);
          setAllLocation(null);
          updateDataMap(from_origin);
        }
      }
    },
    [allLocation, origin, destination]
  );

  function handleLocationOpen() {
    setIsOpenLocation(!isOpenLocation);
  }

  function handleOpenModal() {
    setOpenModal(true);
  }

  const selectedHover = (hoverInfo && hoverInfo.OBJECTID) || "";

  async function onHover(event) {
    const county = event.features && event.features[0];
    if (county) {
      setHoverInfo({
        longitude: event.lngLat.lng,
        latitude: event.lngLat.lat,
        OBJECTID: county && county.properties.OBJECTID,
        countyName: county && county.properties.WADMKD,
        color: county.properties.color ? county.properties.color : "#FFF",
      });
    } else {
      setHoverInfo(null);
    }
  }

  return (
    <Container>
      <MapContainer>
        <FilterContainer>
          <div className={`label`}>Layer</div>
          <div className={`inputContainer`}>
            <DropDownCardAfforadbility
              placeholder={"Select Origin and Destination"}
              listData={listData}
              origin={origin}
              setOrigin={setOrigin}
              destination={destination}
              setDestination={setDestination}
              isOpen={isOpenLocation}
              handleOpen={handleLocationOpen}
              handleClose={() => {
                setIsOpenLocation(false);
              }}
              handleApply={handleApply}
            />
          </div>
          <div className={`inputContainer`}>
            <DropDown
              placeholder={"Select Mode"}
              name={transport}
              items={transportData}
              setValue={setTransport}
            />
          </div>
          <div className={`rightContent`}>
            <div
              className={`btnCompare`}
              onClick={() => {
                handleOpenModal();

                // setIsCompare(true);
              }}
            >
              Compare Map
              <div>
                <Image
                  alt="/icons/dropdownCloseWhite.svg"
                  src={"/icons/dropdownCloseWhite.svg"}
                  width={13}
                  height={13}
                />
              </div>
            </div>
            {openModal ? (
              <ModalCompareMap
                listData={listData}
                setOpenModal={setOpenModal}
                setIsCompare={setIsCompare}
                origin={origin}
                setOrigin={setOrigin}
                origin2={origin2}
                setOrigin2={setOrigin2}
                destination={destination}
                setDestination={setDestination}
                destination2={destination2}
                setDestination2={setDestination2}
                transport={transport}
                setTransport={setTransport}
                transport2={transport2}
                setTransport2={setTransport2}
              />
            ) : null}
          </div>
        </FilterContainer>
        {/* <FilterComponent
          setIsCompare={false}
          listData={listData}
          origin={origin}
          setOrigin={setOrigin}
          destination={destination}
          setDestination={setDestination}
          origin2={origin2}
          setOrigin2={setOrigin2}
          destination2={destination2}
          setDestination2={setDestination2}
          transport={transport}
          setTransport={setTransport}
          transport2={transport2}
          setTransport2={setTransport2}
          handleApply={handleApplyFilter}
        /> */}
        <Map
          ref={mapRef}
          onClick={onClick}
          onMouseMove={onHover}
          mapboxAccessToken={MAPBOX_TOKEN}
          initialViewState={viewPort}
          style={{ width: "100%", height: "100%" }}
          mapStyle="mapbox://styles/kyotokal/cljp9qpwa00s501r5abj72o76"
          interactiveLayerIds={["data"]}
        >
          {allLocation ? (
            <Source type="geojson" data={allLocation}>
              <Layer beforeId="waterway-label" {...layer} />
              <Layer beforeId="waterway-label" {...filterLayer} />
              <Layer {...originLayer} filter={filterOrigin} />
              <Layer {...fillOriginStyle} filter={filterOrigin} />
              <Layer {...destinationLayer} filter={filterDestination} />
              <Layer {...fillDestinationStyle} filter={filterDestination} />
            </Source>
          ) : null}

          {origin ? (
            <Marker longitude={origin.longitude} latitude={origin.latitude}>
              <div style={{ fontSize: "24px" }}>
                <Image
                  alt="/icons/dotsMap.svg"
                  src="/icons/dotsMap.svg"
                  width={44}
                  height={44}
                />
              </div>
            </Marker>
          ) : null}

          {destination ? (
            <Marker
              longitude={destination.longitude}
              latitude={destination.latitude}
            >
              <div style={{ fontSize: "24px" }}>
                <Image
                  alt="/icons/location.svg"
                  src="/icons/location.svg"
                  width={30}
                  height={30}
                />
              </div>
            </Marker>
          ) : null}
          {hoverInfo && (
            <Popup
              longitude={hoverInfo?.longitude}
              latitude={hoverInfo?.latitude}
              offset={[0, -10]}
              closeButton={false}
              className="county-info"
            >
              {hoverInfo.countyName}
            </Popup>
          )}
        </Map>
      </MapContainer>
      <Summary>
        <div className={`title t16-semibold`}>
          Summary
          <Image
            alt="/icons/options.svg"
            src={"/icons/options.svg"}
            width={20}
            height={20}
            style={{ cursor: "pointer" }}
          />
        </div>
        {origin && destination ? (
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
                {origin?.WADMKD}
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
                {destination?.WADMKD}
              </div>
            </div>
            <div className={`description t14-regular`}>
             {summary}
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
                  <div className={`textTitleCard`}>
                    Affordability Cost Ratio
                  </div>
                </div>
                <div className={`cardContent`}>
                  <div className={`cardValue`}>
                    {destination?.["affordabillity"] ?? 0} %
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
                    {destination?.["hCostRatio"] ?? 0}%
                  </div>
                </div>
                <div className={`dashed`} />
                <div className={`cardTitle`}>
                  <div className={`textTitleCard`}>Breakdown (Per Month)</div>
                </div>
                <div className={`row g-0 cardTable`}>
                  <div className={`col t14-regular`}>Cost:</div>
                  <div className={`col t16-bold`}>
                    {formatCurrency(destination?.["home_loc_hCost"])}
                  </div>
                </div>
                <div className={`row g-0 cardTable`}>
                  <div className={`col t14-regular`}>Median Income:</div>
                  <div className={`col t16-bold`}>
                    {formatCurrency(destination?.["income"])}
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
                  <div className={`textTitleCard`}>
                    Transportation Cost Ratio
                  </div>
                </div>
                <div className={`cardContent`}>
                  <div className={`cardValue`}>
                    {destination?.["tCostRatio"] ?? 0}%
                  </div>
                </div>
                <div className={`dashed`} />
                <div className={`cardTitle`}>
                  <div className={`textTitleCard`}>Breakdown (Per Month)</div>
                </div>
                <div className={`row g-0 cardTable`}>
                  <div className={`col t14-regular`}>Cost:</div>
                  <div className={`col t16-bold`}>
                    {formatCurrency(destination?.["transitCost"])}
                  </div>
                </div>
                <div className={`row g-0 cardTable`}>
                  <div className={`col t14-regular`}>Median Income:</div>
                  <div className={`col t16-bold`}>
                    {formatCurrency(destination?.["income"])}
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
        ) : (
          <SummaryEmpty>
            <div className="t14-regular">
              To set an origin and destination location:
            </div>
            <div className="t14-semibold">
              &#8226; Input the areas name on layer.
            </div>
            <div className="t14-semibold">
              &#8226; Click area on the map directly.
            </div>
          </SummaryEmpty>
        )}
      </Summary>
      <Legend
        label={"Affordability Cost"}
        listColor={listColor}
        listGrade={listGrade}
      />
    </Container>
  );
};

export default MapAffordabilityCost;
