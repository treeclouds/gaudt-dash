import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Layer, Map, Marker, Popup, Source } from "react-map-gl";
import { DropDown } from "../../../../components/inputs/dropdown";
import { FilterContainer } from "../MapTransportationCost/element";
import DropDownCardAfforadbility from "../dropDownCardAfforadbility";
import { getSummary } from "../../../../api";

const MAPBOX_TOKEN =
  "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ";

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

const transportData = [
  "Public Transit",
  "Ride Hailing",
  "Private Vehicle: Car",
  "Private Vehicle: Motorcycle",
];

const MapCompareAffordability = ({
  origin,
  setOrigin,
  destination,
  setDestination,
  allData,
  colorLayer,
  setListData,
  listData,
  transport,
  setTransport,
  closeHandle,
  tipe,
  setSummary,
}) => {
  const mapRef = useRef();
  const [allLocation, setAllLocation] = useState();
  const [layer, setLayer] = useState({});
  const [listColor, setListColor] = useState([]);
  const [listGrade, setListGrade] = useState([]);
  const [fillOriginStyle, setFillOriginStyle] = useState(originPolygon);
  const [fillDestinationStyle, setFillDestinationStyle] =
    useState(filterPolygon);
  const [viewPort, setViewPort] = useState({
    longitude: 106.80969,
    latitude: -6.20008,
    zoom: 12,
  });
  const [isOpenLocation, setIsOpenLocation] = useState(false);

  const [hoverInfo, setHoverInfo] = useState({
    longitude: null,
    latitude: null,
    countyName: "",
    color: "#FFF",
  });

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
    await getSummary(_origin.WADMKD, _destination.WADMKD).then((res) => {
      setSummary(res.data.summary);
    });
  }

  // Handle if Transportation is changing
  useEffect(() => {
    if (origin) {
      updateDataMap(origin.from_origin);
      styleMap();
    }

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
    // styleMap();
    setAllLocation(allData);
  }, [allData]);

  function handleLocationOpen() {
    setIsOpenLocation(!isOpenLocation);
  }

  function handleApply(tempOrigin, tempDestination) {
    if (tempOrigin) {
      setOrigin(tempOrigin);
      localStorage.setItem("originAffordability", JSON.stringify(tempOrigin));
      setAllLocation(null);
      updateDataMap(tempOrigin.from_origin);
      setFillOriginStyle(updateStyleClick("originStyle", "#FFF"));
      if (tempDestination) {
        getSummaryAPI(tempOrigin, tempDestination);
        setDestination(tempDestination);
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
            getSummaryAPI(origin, temp);
            setDestination(temp);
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

  const selectedHover = (hoverInfo && hoverInfo.OBJECTID) || "";

  const onHover = useCallback((event) => {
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
  }, []);

  return (
    <>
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
        <div
          className={`btn`}
          onClick={() => {
            closeHandle(tipe);
          }}
        >
          <Image
            alt="/icons/cancel.svg"
            src={"/icons/cancel.svg"}
            width={10}
            height={10}
            style={{ marginLeft: "14px" }}
          />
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
        mapboxAccessToken={MAPBOX_TOKEN}
        initialViewState={viewPort}
        style={{ width: "100%", height: 800 }}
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
    </>
  );
};

export default MapCompareAffordability;
