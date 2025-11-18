import { useState, useEffect } from "react";
import { ExpandMore } from "@mui/icons-material";
import {
  AccordionWrapper,
  AccordionHeader,
  AccordionTitle,
  AccordionIcon,
  GraphContent,
  ThresholdContainer,
  ThresholdItem,
  ThresholdLabel,
  ThresholdInput,
  ChartContainer,
  ChartTitle,
  LegendContainer,
  LegendTitle,
  LegendItems,
  LegendItem,
  LegendLabel,
  LegendText,
  ButtonContainer,
  GenerateButton,
  LoadingSpinner,
} from "./element";
import { Refresh } from "@mui/icons-material";
import ReactEcharts from "echarts-for-react";
const GraphAccordion = ({
  setThresholds,
  thresholds,
  onGenerate,
  echartData,
  isLoading,
}) => {
  const [isOpen, setIsOpen] = useState(true);
  const errorMessage = "No data available for the selected timestamp.";
  const getEmptyOption = () => ({
    title: {
      text: "Distribution of Crowd Density",
      left: "left",
      top: 20,
      textStyle: {
        fontSize: 20,
        fontWeight: "600",
        color: "#9ca3af",
      },
    },
    graphic: [
      {
        type: "group",
        left: "center",
        top: "center",
        children: [
          {
            type: "circle",
            shape: { r: 80 },
            style: {
              fill: "transparent",
              stroke: "#e5e7eb",
              lineWidth: 24,
            },
          },
          {
            type: "text",
            left: "center",
            top: "center",
            style: {
              text: "No Data",
              fontSize: 16,
              fontWeight: "600",
              fill: "#9ca3af",
              textAlign: "center",
            },
          },
        ],
      },
    ],
  });

  const [chartOption, setChartOption] = useState(getEmptyOption);

  const colorMap = {
    "Low Density": "#3B82F6", // 🔵 Biru (sesuai gambar)
    "Medium Density": "#22C55E", // 🟢 Hijau
    "High Density": "#EF4444", // 🔴 Merah
    "Critical Density": "#DC2626", // 🔴 Merah tua
  };

  const getOption = (data) => ({
    title: {
      text: "Distribution of Crowd Density",
      left: "left",
      top: 20,
      textStyle: {
        fontSize: 20,
        fontWeight: "600",
        color: "#1f2937",
      },
    },
    graphic: {
      elements: [],
    },
    tooltip: {
      trigger: "item",
      formatter: (params) => {
        return `
          <div style="font-weight: 600; margin-bottom: 4px;">
            ${params.name}
          </div>
          <div>Percentage: ${params.value}%</div>
          <div>Total Count: ${params.data.count.toLocaleString()}</div>
        `;
      },
    },
    legend: {
      orient: "vertical",
      right: "10%",
      top: "center",
      itemWidth: 16,
      itemHeight: 16,
      textStyle: {
        fontSize: 14,
        color: "#374151",
      },
    },
    series: [
      {
        name: "Flow Rate",
        type: "pie",
        radius: ["45%", "70%"],
        center: ["30%", "55%"],
        avoidLabelOverlap: false,
        itemStyle: {
          borderColor: "#fff",
          borderWidth: 2,
        },
        label: {
          show: true,
          position: "inside",
          formatter: "{d}%",
          fontSize: 14,
          fontWeight: "bold",
          color: "#fff", // 👈 Tetap putih
          textBorderColor: "rgba(0,0,0,0.5)", // 👈 Tambah border hitam transparan
          textBorderWidth: 4, // 👈 Ketebalan border
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 18,
            fontWeight: "bold",
          },
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: "rgba(0, 0, 0, 0.3)",
          },
        },
        labelLine: {
          show: false,
        },
        data: data,
      },
    ],
  });

  const handleChange = (setter) => (e) => {
    const raw = e.target.value.replace(/,/g, "");
    // Allow empty string, digits, and one decimal point
    if (raw === "" || /^\d*\.?\d*$/.test(raw)) {
      setter(raw);
    }
  };
  const formatNumber = (value) => {
    if (value === "") return "";

    // Split by decimal point
    const parts = String(value).split(".");

    // Format the integer part with thousand separators
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    // Join back with decimal (if exists)
    return parts.join(".");
  };

  const isThresholdsValid = () => {
    const low = parseFloat(thresholds.low) || 0;
    const high = parseFloat(thresholds.high) || 0;

    return low < high;
  };
  const isButtonDisabled = isLoading || !isThresholdsValid();

  // Update option when data changes
  useEffect(() => {
    if (echartData && echartData.length > 0) {
      // Transform data
      const chartData = echartData.map((item) => ({
        value: parseFloat(item.percentage_count).toFixed(2),
        name: item.crowd_density_label,
        count: parseInt(item.total_count),
        itemStyle: {
          color: colorMap[item.crowd_density_label] || "#6B7280",
        },
      }));

      setChartOption(getOption(chartData));
    } else {
      setChartOption(getEmptyOption());
    }
  }, [echartData]);
  return (
    <AccordionWrapper>
      <AccordionHeader onClick={() => setIsOpen(!isOpen)}>
        <AccordionTitle>Crowd Density Graph </AccordionTitle>
        <AccordionIcon $isOpen={isOpen}>
          <ExpandMore />
        </AccordionIcon>
      </AccordionHeader>

      {isOpen && (
        <GraphContent>
          <ThresholdContainer>
            <ThresholdItem>
              <ThresholdLabel>Low Density </ThresholdLabel>
              <ThresholdInput
                type="text"
                value={formatNumber(thresholds.low)}
                onChange={handleChange((value) =>
                  setThresholds((prev) => ({ ...prev, low: value }))
                )}
                placeholder="3"
              />
            </ThresholdItem>

            {/* <ThresholdItem>
              <ThresholdLabel>Normal Movement</ThresholdLabel>
              <ThresholdInput
                type="text"
                value={formatNumber(thresholds.normal)}
                onChange={handleChange((value) =>
                  setThresholds((prev) => ({ ...prev, normal: value }))
                )}
                placeholder="3.5"
              />
            </ThresholdItem> */}

            <ThresholdItem>
              <ThresholdLabel>High Density</ThresholdLabel>
              <ThresholdInput
                type="text"
                value={formatNumber(thresholds.high)}
                onChange={handleChange((value) =>
                  setThresholds((prev) => ({ ...prev, high: value }))
                )}
                placeholder="5"
              />
            </ThresholdItem>
          </ThresholdContainer>

          <ButtonContainer>
            <GenerateButton onClick={onGenerate} disabled={isButtonDisabled}>
              {isLoading ? (
                <>
                  <LoadingSpinner />
                  Generating...
                </>
              ) : (
                <>
                  <Refresh style={{ fontSize: "18px" }} />
                  Generate
                </>
              )}
            </GenerateButton>
          </ButtonContainer>
          {echartData?.length === 0 ? (
            <div
              style={{
                width: "100%",
                padding: "12px 16px",
                background: "#fef3c7",
                border: "1px solid #fbbf24",
                borderRadius: "8px",
                color: "#92400e",
                fontSize: "14px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "12px",
              }}
            >
              <span style={{ fontSize: "18px" }}>⚠️</span>
              {errorMessage}
            </div>
          ) : null}

          <ChartContainer>
            <div
              style={{
                height: "400px",
                background: "#f9fafb",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#9ca3af",
                fontSize: "14px",
              }}
            >
              <ReactEcharts
                notMerge={true}
                option={chartOption}
                style={{ height: "100%", width: "100%" }}
                opts={{ renderer: "canvas" }}
              />
            </div>
          </ChartContainer>

          {/* Legend */}
          <LegendContainer>
            <LegendTitle>Legend</LegendTitle>
            <LegendItems>
              <LegendItem>
                <LegendLabel $color={colorMap["Low Density"]}>
                  Low Density →
                </LegendLabel>
                <LegendText>
                  Square has people fewer than {thresholds.low} people per m2
                </LegendText>
              </LegendItem>

              <LegendItem>
                <LegendLabel $color={colorMap["Medium Density"]}>
                  Medium Density →
                </LegendLabel>
                <LegendText>
                  Square has people Between {thresholds.low} and{" "}
                  {thresholds.high} people per m2
                </LegendText>
              </LegendItem>

              <LegendItem>
                <LegendLabel $color={colorMap["High Density"]}>
                  High Density →
                </LegendLabel>
                <LegendText>
                  Square has more than in total {thresholds.high} people per m2
                </LegendText>
              </LegendItem>
            </LegendItems>
          </LegendContainer>
        </GraphContent>
      )}
    </AccordionWrapper>
  );
};

export default GraphAccordion;
