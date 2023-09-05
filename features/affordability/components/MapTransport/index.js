import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Layer, Map, Marker, Popup, Source } from "react-map-gl";
import { DropDown } from "../../../../components/inputs/dropdown";
import { FilterContainer } from "../MapTransportationCost/element";
import DropDownCardAfforadbility from "../dropDownCardAfforadbility";

const MAPBOX_TOKEN =
  "pk.eyJ1Ijoia3lvdG9rYWwiLCJhIjoiY2xoc3ZtdWQzMGtwdjNwcW1maHVhNWRicyJ9.xVoGZpeIyrwr14f_IV0rNQ";

const filterLayer = {
  id: "outline",
  type: "line",
  source: "maine",
  layout: {},
  paint: {
    "line-color": "#98A2B3",
    "line-width": 2,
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
    "line-width": 3,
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
    "line-width": 3,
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
  "Public Transport",
  "Ride Hailing Car",
  "Ride Hailing Motorcycle",
  "Private Car",
  "Private Motorcycle",
];


const MapTransport = ({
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
  listColor,
  setListColor,
  listGrade,
  setListGrade,
}) => {
  const mapRef = useRef();
  const [allLocation, setAllLocation] = useState();
  const [layer, setLayer] = useState({});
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

  async function updateDataMap(_fromOrigin) {
    let temp = allData;
    const filterBy =
      transport === "Public Transport"
        ? "t.fare"
        : transport === "Ride Hailing Car"
        ? "rh.gocar"
        : transport === "Ride Hailing Motorcycle"
        ? "rh.tw.gojek"
        : transport === "Private Car"
        ? "d.cost"
        : transport === "Private Motorcycle"
        ? "tw.cost"
        : "fare_standard";

    await temp.features.forEach((item) => {
      const tempItem = _fromOrigin[item.properties["WADMKD"]];
      if (tempItem) {
        item.properties["t.dist"] = parseFloat(tempItem["t.dist"]);
        item.properties["d.dist"] = parseFloat(tempItem["d.dist"]);
        item.properties["t.fare"] = parseFloat(tempItem["t.fare"]);
        item.properties["rh.gocar"] = parseFloat(tempItem["rh.gocar"]);
        item.properties["rh.tw.gojek"] = parseFloat(tempItem["rh.tw.gojek"]);
        item.properties["d.cost"] = parseFloat(tempItem["d.cost"]);
        item.properties["tw.cost"] = parseFloat(tempItem["tw.cost"]);
        item.properties["color"] = getColor(parseFloat(tempItem[filterBy]));
      } else {
        item.properties["t.dist"] = 0;
        item.properties["d.dist"] = 0;
        item.properties["t.fare"] = 0;
        item.properties["rh.gocar"] = 0;
        item.properties["rh.tw.gojek"] = 0;
        item.properties["d.cost"] = 0;
        item.properties["tw.cost"] = 0;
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
      transport === "Public Transport"
        ? "transit cost"
        : transport === "Ride Hailing Car"
        ? "ridehail car cost"
        : transport === "Ride Hailing Motorcycle"
        ? "motorcycle cost"
        : transport === "Private Car"
        ? "driving cost"
        : transport === "Private Motorcycle"
        ? "motorcycle cost"
        : "transit cost";
    const tempColor = colorLayer[filterLayer]["color"];
    const tempGrade = colorLayer[filterLayer]["grades"];

    setListColor(tempColor);
    setListGrade(tempGrade);

    for (let i = 0, len = tempColor.length; i < len; i++) {
      values.push(tempGrade[i]);
      values.push(tempColor[i]);
    }

    const filterBy =
      transport === "Public Transport"
        ? "t.fare"
        : transport === "Ride Hailing Car"
        ? "rh.gocar"
        : transport === "Ride Hailing Motorcycle"
        ? "rh.tw.gojek"
        : transport === "Private Car"
        ? "d.cost"
        : transport === "Private Motorcycle"
        ? "tw.cost"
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

  useEffect(() => {
    styleMap();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transport, origin]);

  useEffect(() => {
    setAllLocation(allData);
  }, [allData]);

  function handleLocationOpen() {
    setIsOpenLocation(!isOpenLocation);
  }

  function handleApply(tempOrigin, tempDestination) {
    if (tempOrigin) {
      setOrigin(tempOrigin);
      setAllLocation(null);
      updateDataMap(tempOrigin.from_origin);
      setFillOriginStyle(updateStyleClick("originStyle", "#FFF"));
      if (tempDestination) {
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
                  value: tempDestination["rh.gocar"] / 1000,
                  itemStyle: {
                    color: "#625ADF",
                    barBorderRadius: [10, 10, 0, 0],
                  },
                },
                {
                  value: tempDestination["rh.tw.gojek"] / 1000,
                  itemStyle: {
                    color: "#7ACAF4",
                    barBorderRadius: [10, 10, 0, 0],
                  },
                },
                {
                  value: tempDestination["t.fare"] / 1000,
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

        setDestination(tempDestination);
        setFillDestinationStyle(
          updateStyleClick("destinationStyle", tempDestination.color)
        );
      } else {
        setDestination(null);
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
        const from_origin = JSON.parse(feature.properties.from_origin);
        const coordinate = JSON.parse(feature.properties.centroid);
        setViewPort({
          ...viewPort,
          longitude: coordinate.lng,
          latitude: coordinate.lat,
        });
        let tempProperties = feature.properties;
        tempProperties["longitude"] = coordinate.lng;
        tempProperties["latitude"] = coordinate.lat;
        if (origin) {
          if (destination) {
            setDestination(null);
            setOrigin(tempProperties);
            setAllLocation(null);
            updateDataMap(from_origin);
            setFillOriginStyle(updateStyleClick("originStyle", "#FFF"));
          } else {
            setDestination(tempProperties);
            setFillDestinationStyle(
              updateStyleClick("destinationStyle", feature.properties.color)
            );
          }
        } else {
          setDestination(null);
          setOrigin(tempProperties);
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
        onMouseMove={onHover}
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

export default MapTransport;
