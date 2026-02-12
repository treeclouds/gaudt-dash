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
      text: "Distribution of Crowd Pressure",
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
    "No Risk Pressure": "#22C55E", // 🟢 Hijau - Level 0 (Aman)
    "Low Risk Pressure": "#84CC16", // 🟢 Hijau Muda - Level 0.5 (Rendah)
    "Medium Risk Pressure": "#EAB308", // 🟡 Kuning/Gold - Level 1 (Sedang)
    "Medium-High Risk Pressure": "#F97316", // 🟠 Orange - Level 1.5 (Tinggi)
    "High Risk Pressure": "#EF4444", // 🔴 Merah - Level 2 (Kritis)
  };

  const getOption = (data) => ({
    title: {
      text: "Distribution of Crowd Pressure",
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
    const low = parseFloat(thresholds.low);
    const high = parseFloat(thresholds.high);
    const slow = parseFloat(thresholds.slow);
    const fast = parseFloat(thresholds.fast);

    // ✅ Semua field harus diisi dan merupakan angka yang valid
    const allFilled =
      !isNaN(low) && !isNaN(high) && !isNaN(slow) && !isNaN(fast);

    // ✅ Low Density harus lebih kecil dari High Density
    const densityValid = low < high;

    // ✅ Slow Movement harus lebih kecil dari Fast Movement
    const movementValid = slow < fast;

    return allFilled && densityValid && movementValid;
  };
  const isButtonDisabled = isLoading || !isThresholdsValid();

  // Update option when data changes
  useEffect(() => {
    if (echartData && echartData.length > 0) {
      // Transform data
      const chartData = echartData.map((item) => ({
        value: parseFloat(item.percentage_count).toFixed(2),
        name: item.crowd_pressure_label,
        count: parseInt(item.total_count),
        itemStyle: {
          color: colorMap[item.crowd_pressure_label] || "#6B7280",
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
        <AccordionTitle>Crowd Pressure Graph </AccordionTitle>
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

            <ThresholdItem>
              <ThresholdLabel>Slow Movement</ThresholdLabel>
              <ThresholdInput
                type="text"
                value={formatNumber(thresholds.slow)}
                onChange={handleChange((value) =>
                  setThresholds((prev) => ({ ...prev, slow: value }))
                )}
                placeholder="3.5"
              />
            </ThresholdItem>

            <ThresholdItem>
              <ThresholdLabel>Fast Movement</ThresholdLabel>
              <ThresholdInput
                type="text"
                value={formatNumber(thresholds.fast)}
                onChange={handleChange((value) =>
                  setThresholds((prev) => ({ ...prev, fast: value }))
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

          <LegendContainer>
            <div className="legend-title">Understanding Crowd Pressure</div>

            <div className="legend-description">
              Crowd pressure measures how much the crowd situation changes from
              one hour to the next, based on crowd density and movement speed.
            </div>

            <div className="pressure-levels">
              <div className="levels-header">Pressure Levels (0 to 2)</div>

              <div className="pressure-item">
                <div
                  className="pressure-dot"
                  style={{ background: colorMap["No Risk Pressure"] }}
                ></div>
                <div className="pressure-info">
                  <span className="pressure-value">0</span>
                  <span className="pressure-name">No Risk Pressure</span>
                </div>
              </div>

              <div className="pressure-item">
                <div
                  className="pressure-dot"
                  style={{ background: colorMap["Low Risk Pressure"] }}
                ></div>
                <div className="pressure-info">
                  <span className="pressure-value">0.5</span>
                  <span className="pressure-name">Low Risk Pressure</span>
                </div>
              </div>

              <div className="pressure-item">
                <div
                  className="pressure-dot"
                  style={{ background: colorMap["Medium Risk Pressure"] }}
                ></div>
                <div className="pressure-info">
                  <span className="pressure-value">1</span>
                  <span className="pressure-name">Medium Risk Pressure</span>
                </div>
              </div>

              <div className="pressure-item">
                <div
                  className="pressure-dot"
                  style={{ background: colorMap["Medium-High Risk Pressure"] }}
                ></div>
                <div className="pressure-info">
                  <span className="pressure-value">1.5</span>
                  <span className="pressure-name">
                    Medium-High Risk Pressure
                  </span>
                </div>
              </div>

              <div className="pressure-item">
                <div
                  className="pressure-dot"
                  style={{ background: colorMap["High Risk Pressure"] }}
                ></div>
                <div className="pressure-info">
                  <span className="pressure-value">2</span>
                  <span className="pressure-name">High Risk Pressure</span>
                </div>
              </div>
            </div>

            <div className="calculation-section">
              <div className="calc-header">How It's Calculated</div>
              <div className="calc-formula">
                <span className="calc-text">Compare</span>
                <span className="calc-highlight">previous hour</span>
                <span className="calc-text">with</span>
                <span className="calc-highlight">current hour</span>
                <span className="calc-text">
                  → Find difference in density & velocity → Add together →
                  Divide by 2
                </span>
              </div>
            </div>

            {/* <div className="factors-grid">
              <div className="factor-card">
                <div className="factor-title">Density Levels</div>
                <div className="factor-items">
                  <span className="factor-tag">Low = 0</span>
                  <span className="factor-tag">Medium = 1</span>
                  <span className="factor-tag">High = 2</span>
                </div>
              </div>

              <div className="factor-card">
                <div className="factor-title">Velocity Levels</div>
                <div className="factor-items">
                  <span className="factor-tag">Fast = 0</span>
                  <span className="factor-tag">Normal = 1</span>
                  <span className="factor-tag">Slow = 2</span>
                </div>
              </div>
            </div> */}
          </LegendContainer>
        </GraphContent>
      )}
    </AccordionWrapper>
  );
};

export default GraphAccordion;
