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
  LegendWrapper,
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
      text: "Distribution of Throughput Efficiency",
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
    "Underused Road": "#22C55E", // 🟢 Green - Low traffic
    "Optimum Road": "#F97316", // 🟠 Orange - Optimal
    "Overused Road": "#EF4444", // 🔴 Red - Congested
  };

  const getOption = (data) => ({
    title: {
      text: "Distribution of Throughput Efficiency",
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
      right: "0%",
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
        avoidLabelOverlap: true,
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
    const underused = parseFloat(thresholds.underused);
    const overused = parseFloat(thresholds.overused);
    const capacity = parseFloat(thresholds.capacity);

    // ✅ Semua field harus diisi dan merupakan angka yang valid
    const allFilled = !isNaN(underused) && !isNaN(overused) && !isNaN(capacity);

    return allFilled;
  };
  const isButtonDisabled = isLoading || !isThresholdsValid();

  // Update option when data changes
  useEffect(() => {
    if (echartData && echartData.length > 0) {
      // Transform data
      const chartData = echartData.map((item) => ({
        value: parseFloat(item.percentage_count).toFixed(2),
        name: item.throughput_efficiency_label,
        count: parseInt(item.total_count),
        itemStyle: {
          color: colorMap[item.throughput_efficiency_label] || "#6B7280",
        },
      }));

      setChartOption(getOption(chartData));
    } else {
      setChartOption(getEmptyOption());
    }
  }, [echartData]);

  const underusedLegend = (thresholds.underused * thresholds.capacity) / 100;
  const overusedLegend = (thresholds.overused * thresholds.capacity) / 100;

  return (
    <AccordionWrapper>
      <AccordionHeader onClick={() => setIsOpen(!isOpen)}>
        <AccordionTitle>Throughput Efficiency Graph </AccordionTitle>
        <AccordionIcon $isOpen={isOpen}>
          <ExpandMore />
        </AccordionIcon>
      </AccordionHeader>

      {isOpen && (
        <GraphContent>
          <ThresholdContainer>
            <ThresholdItem>
              <ThresholdLabel>Maximum Capacity</ThresholdLabel>
              <ThresholdInput
                type="text"
                value={formatNumber(thresholds.capacity)}
                onChange={handleChange((value) =>
                  setThresholds((prev) => ({ ...prev, capacity: value }))
                )}
                placeholder="3"
              />
            </ThresholdItem>

            <ThresholdItem>
              <ThresholdLabel>Underused Efficiency </ThresholdLabel>
              <ThresholdInput
                type="text"
                value={formatNumber(thresholds.underused)}
                onChange={handleChange((value) =>
                  setThresholds((prev) => ({ ...prev, underused: value }))
                )}
                placeholder="5"
              />
            </ThresholdItem>

            <ThresholdItem>
              <ThresholdLabel>Overused Efficiency</ThresholdLabel>
              <ThresholdInput
                type="text"
                value={formatNumber(thresholds.overused)}
                onChange={handleChange((value) =>
                  setThresholds((prev) => ({ ...prev, overused: value }))
                )}
                placeholder="3.5"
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

          <LegendWrapper>
            <div className="legend-title">
              Throughput Efficiency Classification
            </div>

            <div className="legend-description">
              Each road has a maximum capacity of{" "}
              <span style={{ color: "#3B82F6", fontWeight: "bold" }}>
                {thresholds.capacity}
              </span>{" "}
              people per minute per meter. Roads operating below{" "}
              <span
                style={{
                  color: colorMap["Underused Road"],
                  fontWeight: "bold",
                }}
              >
                {thresholds.underused}%
              </span>{" "}
              of this capacity are{" "}
              <span
                style={{
                  color: colorMap["Underused Road"],
                  fontWeight: "bold",
                }}
              >
                Underused
              </span>
              , those above{" "}
              <span
                style={{ color: colorMap["Overused Road"], fontWeight: "bold" }}
              >
                {thresholds.overused}%
              </span>{" "}
              are{" "}
              <span
                style={{ color: colorMap["Overused Road"], fontWeight: "bold" }}
              >
                Overused
              </span>
              , and those between{" "}
              <span
                style={{ color: colorMap["Optimum Road"], fontWeight: "bold" }}
              >
                {`${thresholds.underused} - ${thresholds.overused}`}%
              </span>{" "}
              are in the{" "}
              <span
                style={{ color: colorMap["Optimum Road"], fontWeight: "bold" }}
              >
                Optimum Road
              </span>
              .
            </div>

            <div className="legend-items">
              <div className="legend-item">
                <div className="legend-label">Underused Road</div>
                <div
                  className="legend-value"
                  style={{ color: colorMap["Underused Road"] }}
                >
                  &lt; {underusedLegend.toFixed(1)} %
                </div>
              </div>

              <div className="legend-item">
                <div className="legend-label">Optimum Road</div>
                <div
                  className="legend-value"
                  style={{ color: colorMap["Optimum Road"] }}
                >
                  Between {thresholds.underused} - {thresholds.overused} %
                </div>
              </div>

              <div className="legend-item">
                <div className="legend-label">Overused </div>
                <div
                  className="legend-value"
                  style={{ color: colorMap["Overused Road"] }}
                >
                  &gt; {overusedLegend.toFixed(1)} %
                </div>
              </div>
            </div>
          </LegendWrapper>
        </GraphContent>
      )}
    </AccordionWrapper>
  );
};

export default GraphAccordion;
