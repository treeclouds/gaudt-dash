import ElderlyIcon from "@mui/icons-material/Elderly";
import InfoIcon from "@mui/icons-material/Info";
import { Box } from "@mui/material";
import ReactEcharts from "echarts-for-react";
import { useEffect, useState } from "react";
import {
  getDescriptionAmenitiesAccessFunction,
  getPOICategorySimulationFunction,
  getSummaryDetailNewGoodCityFunction,
} from "../../../api/saga";
import { useSharedState } from "../../../context/SharedStateContext";
import { CustomTooltip } from "../../../utils/formatter";
import ProgressBar from "../ProgressBar";
import { SKIP_CITIES } from "../index.js";
import {
  DetailChartWrapper,
  SummaryWrapper,
  ToolTipWrapper,
  WalkScoreWrapper,
  Wrapper,
} from "./element";
import { useParams } from "next/navigation";
const Summary = ({ globalAreaA, globalAreaB }) => {
  const { sharedValue } = useSharedState();
  const params = useParams();
  const data = [
    { name: "Healthcare", max: 100, value: 50 },
    { name: "Community", max: 100, value: 50 },
    { name: "HealthyFood", max: 100, value: 50 },
    { name: "Greenspace", max: 100, value: 50 },
    { name: "Safety", max: 100, value: 50 },
    { name: "Transport", max: 100, value: 50 },
    { name: "Education", max: 100, value: 50 },
  ];

  const [dataA, setDataA] = useState(null);
  const indicatorNames = data?.map((item) => item.name);
  const indicatorValues = data?.map((item) => item.value);

  const optionsRadar = {
    tooltip: {
      trigger: "item", // Trigger the tooltip for individual items
      position: function (point, params, dom, rect, size) {
        const { viewSize, contentSize } = size;

        // Calculate the tooltip position to be at the center top
        const tooltipX = (viewSize[0] - contentSize[0]) / 2; // Center horizontally
        const tooltipY = 10 - contentSize[1] * 0.8; // Position 10px from the top of the chart

        return [tooltipX, tooltipY];
      },
      extraCssText: "z-index: 10001;", // Ensure the z-index is high
    },
    radar: {
      radius: "50%",
      shape: "polygon", // Shape of the radar
      indicator: indicatorNames?.map((name) => ({ name, max: 100 })), // Radar indicators
    },
    series: [
      {
        type: "radar",
        data: [
          {
            value: [40, 40, 40, 40, 40, 40, 40, 40], // Radar chart values
            name: "Area 1", // Series name
            areaStyle: {
              color: "rgba(255, 0, 0, 0.3)", // Updated area fill color (red with transparency)
            },
            lineStyle: {
              width: 1, // Line width
            },
            itemStyle: {
              color: "rgba(255, 0, 0, 1)", // Color of the symbol (dot)
            },
          },
          {
            itemStyle: {
              color: "rgb(0, 0, 255)", // Color of the symbol (dot)
            },
            value: [40, 40, 40, 40, 40, 40, 40, 40], // Radar chart values
            name: "Area 2", // Series name
            areaStyle: {
              color: "rgba(0, 128, 255, 0.3)", // Area fill color
            },
            lineStyle: {
              width: 1, // Line width
            },
          },
        ],
      },
    ],
  };

  const [radarDataA, setRadarDataA] = useState(optionsRadar);

  const [dataB, setDataB] = useState(null);

  const [loading, setLoading] = useState(false);
  const [loadingB, setLoadingB] = useState(false);
  const [description, setDescription] = useState("");
  const [detailA, setDetailA] = useState([]);

  const [detailB, setDetailB] = useState([]);
  const [categoryCountryList, setCategoryCountryList] = useState([]);
  const JAKARTA_TOOLTIP =
    "Accessibility scores for Greenspaces are evaluated using the InVEST Urban Nature Access model, while the other POI categories are assessed based on the proportion of their coverage area within a defined walking distance. This distance typically corresponds to a 5-minute walking radius (approximately 400 m) but may extend up to 800 m or 5 km, depending on the type of POI.";

  useEffect(() => {
    if (SKIP_CITIES.includes(sharedValue?.toLowerCase())) {
      setDescription("");
      setCategoryCountryList([]);
      return;
    }

    // reset to your original default config
    setRadarDataA(optionsRadar);

    let isMounted = true;

    const getCategoryListCountry = async () => {
      const result = await getPOICategorySimulationFunction(sharedValue);

      if (isMounted && result.status === 200) {
        setCategoryCountryList(result.data);

        setRadarDataA((prev) => ({
          ...prev,
          radar: {
            ...prev.radar,
            indicator: result.data.map((item) => ({
              name: item.title,
              max: 100,
            })),
          },
        }));
      }
    };

    const getDescription = async () => {
      const result = await getDescriptionAmenitiesAccessFunction(
        sharedValue,
        params.slug,
      );
      setDescription(result?.data?.amenities_access_description || "");
    };

    getCategoryListCountry();
    getDescription();

    return () => {
      isMounted = false;
    };
  }, [sharedValue]);

  const handleSummary = async ({ area, setDetail, setData, indexSeries }) => {
    const name = area.ntaname || area.name || area.SUBZONE_N || "";

    try {
      const result = await getSummaryDetailNewGoodCityFunction(
        name,
        sharedValue,
      );

      if (result.status === 200 && categoryCountryList.length > 0) {
        const scores = categoryCountryList.map((cat) => ({
          name: cat.title,
          value: result.data[`${cat.category}_score`] || 0,
        }));
        const indicatorValues = scores.map((s) => s.value);

        const counts = categoryCountryList.map((cat) => ({
          name: cat.title,
          value: result.data[`${cat.category}_count`] || 0,
        }));
        const indicatorCount = counts.map((c) => c.value);

        setDetail(indicatorCount);
        setData(result.data);

        setRadarDataA((prev) => ({
          ...prev,
          series: [
            {
              ...prev.series[0],
              data: prev.series[0].data.map((d, idx) =>
                idx === indexSeries
                  ? { ...d, name, value: indicatorValues }
                  : d,
              ),
            },
          ],
        }));
      }
    } catch (error) {
      console.error("Error fetching GeoJSON data:", error);
    }
  };

  useEffect(() => {
    if (categoryCountryList.length === 0) return;
    handleSummary({
      area: globalAreaA,
      setDetail: setDetailA,
      setData: setDataA,
      indexSeries: 0,
    });
  }, [globalAreaA]);

  useEffect(() => {
    if (categoryCountryList.length === 0) return;
    handleSummary({
      area: globalAreaB,
      setDetail: setDetailB,
      setData: setDataB,
      indexSeries: 1,
    });
  }, [globalAreaB]);

  const truncateName = (name, maxLength = 27) => {
    if (name && name.length > maxLength) {
      return name.slice(0, maxLength) + "...";
    }
    return name;
  };

  const SummaryCard = ({ data, loading, dotColor }) => (
    <SummaryWrapper>
      <div className={`${dotColor}-dot`}></div>
      {loading || data === null ? (
        <div className="content">
          <p className="t14-semibold">...</p>
        </div>
      ) : (
        <div className="content">
          <div className="t14-semibold title-content">
            {truncateName(data?.name) || "-"}
          </div>
          <div className="sub-content">
            <img
              src={"/icons/newgoodcity/location-icon.svg"}
              alt="location-icon"
            />
            <p>{data?.district || "0"}</p>
          </div>
        </div>
      )}
    </SummaryWrapper>
  );

  const InfoTooltipContent = () => {
    return (
      <ToolTipWrapper>
        <div className="sub-content">
          <img
            src={"/icons/newgoodcity/location-icon.svg"}
            alt="location-icon"
          />
          <span>Location Name</span>
        </div>
        <div className="sub-content">
          <img
            src={"/icons/newgoodcity/population-icon.svg"}
            alt="population-icon"
          />
          <span>Total Population</span>
        </div>
        {sharedValue === "singapore" ? (
          <div className="sub-content">
            <ElderlyIcon fontSize="small" />
            <span style={{ whiteSpace: "nowrap" }}>
              Total Population (65+ y.o)
            </span>
          </div>
        ) : null}
        <div className="sub-content">
          <img src={"/icons/newgoodcity/area-icon.svg"} alt="area-icon" />
          <span>Area Width</span>
        </div>
        <div className="sub-content">
          <img src={"/icons/newgoodcity/coverage.svg"} alt="location-icon" />
          <span>Coverage Score</span>
        </div>
      </ToolTipWrapper>
    );
  };

  const InfoTooltipContentPOI = ({ category, area1, area2 }) => {
    return (
      <div style={{ fontSize: 13, lineHeight: 1.5, maxWidth: 240 }}>
        <div style={{ fontWeight: 600, marginBottom: 4 }}></div>
        <div>
          {category === "PublicServices"
            ? "Public Services (Toilet)"
            : category}{" "}
          in Area 1 is
          <b> {globalAreaA?.[category.toLowerCase() + "_score"] ?? "-"}</b>,
          Area 2 is{" "}
          <b>{globalAreaB?.[category.toLowerCase() + "_score"] ?? "-"}</b> as
          per the coverage area evaluation.
        </div>

        <div style={{ marginTop: 4 }}>
          The actual number of POIs in Area 1 and Area 2 indicates the exact
          number of facilities within each boundary.
        </div>
      </div>
    );
  };

  return (
    <Wrapper>
      <div
        style={{
          padding: "0 0 5% 0",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%", // Ensures full width for proper spacing
        }}
      >
        <div className="t18-semibold">Selected Area</div>
        <CustomTooltip placement="top-start" title={<InfoTooltipContent />}>
          <Box
            sx={{
              display: "flex",
              gap: "5px",
              alignItems: "center",
              cursor: "pointer",
              color: "black",
              "&:hover": { color: "#625ADF" }, // ✅ Both icon & text change color on hover
            }}
          >
            <InfoIcon sx={{ fontSize: 20 }} />
            <p style={{ margin: 0 }}>Info</p>
          </Box>
        </CustomTooltip>
      </div>

      <div className="destination-section">
        <SummaryCard data={dataA} loading={loading} dotColor="red" />
        <SummaryCard data={dataB} loading={loadingB} dotColor="blue" />
      </div>
      <br />

      <ProgressBar dataA={dataA} dataB={dataB} />
      <br />

      <p>{description}</p>
      <br />

      <div className="title-with-icon">
        <p className="t18-semibold">Amenities Access Score</p>
        {sharedValue === "jakarta" ? (
          <CustomTooltip placement="right" title={JAKARTA_TOOLTIP}>
            <img
              src="/icons/info_1.svg"
              alt="Info Icon"
              width={18}
              height={18}
            />
          </CustomTooltip>
        ) : null}
      </div>
      <WalkScoreWrapper>
        <div className="score-wrapper">
          <div className="location-wrapper">
            <div className="red-dot"></div>
            <div className="location-section t14-semibold">
              {truncateName(dataA?.name, 15) || "-"}
            </div>
            <div className="separator"></div>
            <div className="t16-semibold">{dataA?.average_score || 0}</div>
          </div>
          <br />
          <div className="location-wrapper">
            <div className="blue-dot"></div>
            <div className="location-section t14-semibold">
              {truncateName(dataB?.name, 15) || "-"}
            </div>
            <div className="separator"></div>
            <div className="t16-semibold">{dataB?.average_score || 0}</div>
          </div>
        </div>
        <ReactEcharts
          option={radarDataA}
          style={{ height: "550px", width: "100%", margin: " -120px 0" }}
          opts={{ renderer: "svg" }}
          notMerge={true}
        />
      </WalkScoreWrapper>

      <br />

      <p className="t18-semibold">
        Total number of POI within 400 meter radius{" "}
      </p>

      {categoryCountryList?.length > 0 ? (
        <DetailChartWrapper className="detail-chart-grid">
          <div className="header">
            <div>POI</div>
            <div className="header-right">
              <div className="header-title">
                <div className="red-dot" />
                Area 1
              </div>
              <div className="header-title">
                <div className="blue-dot" />
                Area 2
              </div>
            </div>
          </div>
          <hr />

          {categoryCountryList.map((val, index) => (
            <div key={`row-${index}`} className="detail-row">
              <div className="category-label">
                <div>
                  <img
                    src={`/icons_maki/${val.category}.svg`}
                    alt={val.category}
                    onError={(e) => (e.currentTarget.src = "/icons/close.svg")}
                    style={{ width: 18, height: 18, marginRight: 8 }}
                  />
                </div>
                <div>
                  {val.title}
                  {val.category === "publicservices" && (
                    <div
                      style={{
                        fontSize: "0.85em",
                        color: "#666",
                        marginTop: 2,
                      }}
                    >
                      (Toilet)
                    </div>
                  )}
                </div>
                <CustomTooltip
                  placement="right"
                  title={
                    <InfoTooltipContentPOI
                      area1={detailA?.[index] ?? "-"}
                      area2={detailB?.[index] ?? "-"}
                      category={
                        val.category === "publicservices"
                          ? "PublicServices"
                          : val.title
                      }
                    />
                  }
                >
                  <InfoIcon sx={{ fontSize: 15 }} />
                </CustomTooltip>
              </div>
              <div className="category-value dataA">
                {detailA?.[index] ?? "-"}
              </div>
              <div className="category-value dataB">
                {detailB?.[index] ?? "-"}
              </div>
            </div>
          ))}
        </DetailChartWrapper>
      ) : (
        <DetailChartWrapper>...</DetailChartWrapper>
      )}
    </Wrapper>
  );
};

export default Summary;
