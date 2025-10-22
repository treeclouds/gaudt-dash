import React, { useState, useCallback, useEffect, useMemo } from "react";
import { Container, HalfMap, SplitContainer, SummaryContent } from "./element";
// import "react-map-gl-geocoder/dist/mapbox-gl-geocoder.css";
import "mapbox-gl/dist/mapbox-gl.css";

import { dataLayer, filterLayerMain, highlightLayer } from "./mapStyles";
import {
  Layer,
  Map,
  Marker,
  Popup,
  Source,
  useMap,
  NavigationControl,
} from "react-map-gl";
import { getEconomicData } from "../../../api";
import { LoadingScreen } from "../../../components";
import { TitleOption } from "../../../components/TitleOption";
import SingleCard from "../components/SingleCard";
import { formatCurrency } from "../../../utils/formatter";
import MultiCard from "../components/MultiCard";
import Image from "next/image";
import Legend from "../components/Legend";
import SearchControlMap from "../components/SearchControlMap";
import EmptyComponent from "../components/EmptyContent";

// import { dataLayer } from "./mapStyle";

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

const HousingCost = ({ allData, listData, colorLayer }) => {
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState(null);
  // const [allData, setAllData] = useState(null);
  const [economicData, setEconomicData] = useState(null);
  const [features, setFeatures] = useState(null);
  const [layer, setLayer] = useState();
  const [filterLayer, setFilterLayer] = useState();
  const [filterPolygon, setFilterPolygon] = useState();
  const [selectedData, setSelectedData] = useState(null);
  const [housingData, setHousingData] = useState(null);
  const [temp, setTemp] = useState(null);
  const [listColor, setListColor] = useState([]);
  const [listGrade, setListGrade] = useState([]);
  const [listCity, setListCity] = useState(listData);

  const [hoverInfo, setHoverInfo] = useState({
    longitude: null,
    latitude: null,
    countyName: "",
  });

  const [viewPort, setViewPort] = useState({
    longitude: 106.80969,
    latitude: -6.20008,
    zoom: 12,
    maxZoom: 15,
  });

  // const listGrade = [
  //   0, 2000000, 4000000, 600000000, 800000000, 11000000000, 12000000000,
  //   14000000000,
  // ];
  // const listColor = [
  //   "#FFD068",
  //   "#FFDF9A",
  //   "#FFEFCD",
  //   "#FFF7E4",
  //   "#F6EDEB",
  //   "#F5C7BD",
  //   "#F1AD9E",
  //   "#EC6763",
  // ];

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

  function styleMap() {
    const values = [];
    const tempColor = colorLayer["housing cost"]["color"];
    const tempGrade = colorLayer["housing cost"]["grades"];

    setListColor(tempColor);
    setListGrade(tempGrade);

    for (let i = 0, len = tempColor.length; i < len; i++) {
      values.push(tempGrade[i]);
      values.push(tempColor[i]);
    }
    const temp = ["interpolate", ["linear"], ["get", "H"]];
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

  async function getInitData() {
    setLoading(true);
    const temp = allData;
    await getEconomicData().then((res) => {
      const economicDataTemp = res.dataset;
      setEconomicData(economicDataTemp);
      temp.features.forEach((item) => {
        const H =
          economicDataTemp[item.properties.WADMKK]["ave home price"]["house"][
            "price"
          ]["value"];
        item.properties["color"] = getColor(H);
        item.properties["H"] = H;
        item.properties["income"] =
          economicDataTemp[item.properties.WADMKK]["income"]["value"];
        item.properties["averageHp"] =
          economicDataTemp[item.properties.WADMKK]["ave home price"]["house"][
            "price"
          ]["value"] * 10;

        item.properties["mortgage"] =
          economicDataTemp[item.properties.WADMKK]["ave home price"]["house"][
            "mortgage"
          ]["value"];
        item.properties["rentalApart"] =
          economicDataTemp[item.properties.WADMKK]["rental cost"]["apartment"][
            "value"
          ];
        item.properties["rentalHouse"] =
          economicDataTemp[item.properties.WADMKK]["rental cost"]["house"][
            "value"
          ];
      });

      const tempListData = temp.features.filter((obj, index) => {
        return (
          index ===
          temp.features.findIndex(
            (o) => obj.properties.WADMKD === o.properties.WADMKD
          )
        );
      });
      setListCity(tempListData);
      setHousingData(temp);
    });
    setLoading(false);
  }

  function handleSelect(_data) {
    if (_data) {
      const tempFilter = {
        id: "outline",
        type: "line",
        source: "maine",
        layout: {},
        paint: {
          "line-color": "#FFF",
          "line-dasharray": [2, 1],
          "line-width": 0.5,
        },
      };

      const temp = getColor(_data.H);
      const coordinate = _data["centroid"];
      const tempFilterPolygon = {
        id: "poly",
        type: "fill",
        source: "maine",
        layout: {},
        paint: {
          "fill-color": [
            "interpolate",
            ["linear"],
            ["get", "OBJECTID"],
            1,
            temp,
          ],
          "fill-opacity": 1,
        },
      };
      setFilterPolygon(tempFilterPolygon);
      setFilterLayer(tempFilter);
      setViewPort({
        ...viewPort,
        longitude: coordinate["lng"],
        latitude: coordinate["lat"],
      });
      const updateTemp = {
        ...viewPort,
        longitude: coordinate["lng"],
        latitude: coordinate["lat"],
        WADMKD: _data && _data.WADMKD,
      };
      setTemp(updateTemp);
      setSummary(_data);
    }
  }

  const data = useMemo(() => {
    return allData;
  }, [allData]);

  const onHover = useCallback((event) => {
    const county = event.features && event.features[0];
    setHoverInfo({
      longitude: event.lngLat.lng,
      latitude: event.lngLat.lat,
      OBJECTID: county && county.properties.OBJECTID,
      countyName: county && county.properties.WADMKD,
    });
  }, []);

  useEffect(() => {
    getInitData();
  }, [allData]);

  useEffect(() => {
    styleMap();
  }, [housingData]);

  const onClick = useCallback((event) => {
    const feature = event.features && event.features[0];
    if (feature) {
      const tempFilter = {
        id: "outline",
        type: "line",
        source: "maine",
        layout: {},
        paint: {
          "line-color": "#FFF",
          "line-dasharray": [2, 1],
          "line-width": 0.5,
        },
      };

      const temp = feature.properties.color;
      const coordinate = JSON.parse(feature.properties["centroid"]);
      feature.properties["centroid"] = coordinate;
      const tempFilterPolygon = {
        id: "poly",
        type: "fill",
        source: "maine",
        layout: {},
        paint: {
          "fill-color": [
            "interpolate",
            ["linear"],
            ["get", "OBJECTID"],
            1,
            temp,
          ],
          "fill-opacity": 1,
        },
      };
      setFilterPolygon(tempFilterPolygon);
      setFilterLayer(tempFilter);
      setViewPort({
        ...viewPort,
        longitude: coordinate["lng"],
        latitude: coordinate["lat"],
      });
      const updateTemp = {
        ...viewPort,
        longitude: coordinate["lng"],
        latitude: coordinate["lat"],
        WADMKD: feature && feature.properties.WADMKD,
      };
      setSelectedData(feature.properties);
      setTemp(updateTemp);
      setSummary(feature.properties);
    }
  }, []);

  const selectedCounty = (temp && temp.WADMKD) || "";
  const filter = useMemo(
    () => ["in", "WADMKD", selectedCounty],
    [selectedCounty]
  );

  const selectedHover = (hoverInfo && hoverInfo.OBJECTID) || "";
  const hoverHighlight = useMemo(
    () => ["in", "OBJECTID", selectedCounty],
    [selectedCounty]
  );

  if (loading) {
    return <LoadingScreen />;
  } else {
    return (
      <Container>
        <SearchControlMap
          data={listCity}
          positionTop={"150px"}
          selectedData={selectedData}
          setSelectedData={setSelectedData}
          handleSelect={handleSelect}
        />
        {summary ? (
          <SplitContainer>
            <HalfMap>
              <Map
                mapboxAccessToken={MAPBOX_TOKEN}
                initialViewState={viewPort}
                onClick={onClick}
                style={{ width: "100%", height: "100%" }}
                mapStyle="mapbox://styles/kyotokal/cljp9qpwa00s501r5abj72o76"
                interactiveLayerIds={["data"]}
                onMouseMove={onHover}
              >
                <NavigationControl
                  position="bottom-left"
                  style={{
                    position: "absolute",
                    bottom: 60 - -70,
                    left: "1vw",
                    borderRadius: " 0px 0px 5px 5px",
                  }}
                />
                {housingData ? (
                  <Source type="geojson" data={housingData}>
                    <Layer beforeId="waterway-label" {...layer} />
                    <Layer beforeId="waterway-label" {...filterLayerMain} />
                    <Layer
                      beforeId="waterway-label"
                      {...filterLayer}
                      filter={filter}
                    />
                    <Layer
                      beforeId="waterway-label"
                      {...filterPolygon}
                      filter={filter}
                    />
                  </Source>
                ) : null}

                {/* <NavigateButton /> */}
                <Marker
                  longitude={viewPort.longitude}
                  latitude={viewPort.latitude}
                >
                  <div style={{ fontSize: "24px" }}>
                    <Image
                      alt="/icons/dotsMap.svg"
                      src="/icons/dotsMap.svg"
                      width={44}
                      height={44}
                    />
                  </div>
                </Marker>
                {selectedHover && (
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
            </HalfMap>
            <SummaryContent>
              <TitleOption title={summary.WADMKD} handleClick={() => {}} />
              <SingleCard
                border={true}
                title={"Median Income"}
                color={"#625ADF"}
                value={formatCurrency(summary.income)}
                param="Month"
                iconURL="/icons/chartMedian.svg"
              />
              <MultiCard color={"#625ADF"} data={summary} />
            </SummaryContent>
          </SplitContainer>
        ) : (
          <>
            <EmptyComponent top={30} right={30} />
            {housingData ? (
              <>
                <Map
                  mapboxAccessToken={MAPBOX_TOKEN}
                  initialViewState={viewPort}
                  onClick={onClick}
                  style={{ width: "100%", height: "100%" }}
                  mapStyle="mapbox://styles/kyotokal/cljp9qpwa00s501r5abj72o76"
                  interactiveLayerIds={["data"]}
                  generateId={true}
                  onMouseMove={onHover}
                >
                  <NavigationControl
                    position="bottom-left"
                    style={{
                      position: "absolute",
                      bottom: 60 - -70,
                      left: "1vw",
                      borderRadius: " 0px 0px 5px 5px",
                    }}
                  />
                  <Source type="geojson" data={housingData}>
                    <Layer beforeId="waterway-label" {...layer} />
                    <Layer beforeId="waterway-label" {...filterLayerMain} />
                    <Layer {...highlightLayer} filter={hoverHighlight} />
                  </Source>
                  {selectedHover && (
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
            ) : null}
          </>
        )}
        <Legend
          label={"Housing Cost"}
          listColor={listColor}
          listGrade={listGrade}
        />
      </Container>
    );
  }
};

export default HousingCost;
