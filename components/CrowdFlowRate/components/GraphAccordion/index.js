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
      text: "Distribution of Crowd Flow",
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
    "Normal Flow": "#22c55e", // Hijau (exact dari legend)
    "Medium Flow": "#eab308", // Kuning (exact dari legend)
    "Moderate Flow": "#eab308", // Sama dengan Medium (kalau backend return "Moderate")
    "High Flow": "#f97316", // Orange (exact dari legend)
    "Critical Flow": "#ef4444", // Merah (exact dari legend)
  };

  const chartData =
    echartData?.map((item) => ({
      value: parseFloat(item.percentage_count).toFixed(2),
      name: item.flow_rate_label,
      count: parseInt(item.total_count),
      itemStyle: {
        color: colorMap[item.flow_rate_label] || "#6B7280",
      },
    })) || [];

  const getOption = () => ({
    title: {
      text: "Distribution of Crowd Flow",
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
        center: ["35%", "55%"],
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
        data: chartData,
      },
    ],
  });

  const formatNumber = (value) => {
    const num = value.replace(/,/g, "");
    if (num === "") return "";
    return parseInt(num).toLocaleString("en-US");
  };

  const handleChange = (setter) => (e) => {
    const raw = e.target.value.replace(/,/g, "");
    if (raw === "" || /^\d+$/.test(raw)) {
      // simpan raw number tanpa format ke state
      setter(raw);
    }
  };

  const isThresholdsValid = () => {
    const normal = parseFloat(thresholds.normal) || 0;
    const moderate = parseFloat(thresholds.moderate) || 0;
    const high = parseFloat(thresholds.high) || 0;

    // Check if: normal < moderate < high
    return normal < moderate && moderate < high;
  };
  const isButtonDisabled = isLoading || !isThresholdsValid();

  // Update option when data changes
  useEffect(() => {
    if (echartData && echartData.length > 0) {
      // Transform data
      const chartData = echartData.map((item) => ({
        value: parseFloat(item.percentage_count).toFixed(2),
        name: item.flow_rate_label,
        count: parseInt(item.total_count),
        itemStyle: {
          color: colorMap[item.flow_rate_label] || "#6B7280",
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
        <AccordionTitle>Flow Rate Graph </AccordionTitle>
        <AccordionIcon $isOpen={isOpen}>
          <ExpandMore />
        </AccordionIcon>
      </AccordionHeader>

      {isOpen && (
        <GraphContent>
          <ThresholdContainer>
            <ThresholdItem>
              <ThresholdLabel>Normal Threshold</ThresholdLabel>
              <ThresholdInput
                type="text"
                value={formatNumber(thresholds.normal)}
                onChange={handleChange((value) =>
                  setThresholds((prev) => ({ ...prev, normal: value }))
                )}
                placeholder="100"
              />
            </ThresholdItem>

            <ThresholdItem>
              <ThresholdLabel>Moderate Threshold</ThresholdLabel>
              <ThresholdInput
                type="text"
                value={formatNumber(thresholds.moderate)}
                onChange={handleChange((value) =>
                  setThresholds((prev) => ({ ...prev, moderate: value }))
                )}
                placeholder="300"
              />
            </ThresholdItem>

            <ThresholdItem>
              <ThresholdLabel>High Threshold</ThresholdLabel>
              <ThresholdInput
                type="text"
                value={formatNumber(thresholds.high)}
                onChange={handleChange((value) =>
                  setThresholds((prev) => ({ ...prev, high: value }))
                )}
                placeholder="500"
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
                <LegendLabel $color="#22c55e">Normal Flow →</LegendLabel>
                <LegendText>
                  Fewer than {thresholds.normal} people pass the road per minute
                </LegendText>
              </LegendItem>

              <LegendItem>
                <LegendLabel $color="#eab308">Moderate Flow →</LegendLabel>
                <LegendText>
                  Between {thresholds.normal} and {thresholds.moderate} people
                  pass the road per minute
                </LegendText>
              </LegendItem>

              <LegendItem>
                <LegendLabel $color="#f97316">High Flow →</LegendLabel>
                <LegendText>
                  Between {thresholds.moderate} and {thresholds.high} people
                  pass the road per minute
                </LegendText>
              </LegendItem>

              <LegendItem>
                <LegendLabel $color="#ef4444">Critical Flow →</LegendLabel>
                <LegendText>
                  More than {thresholds.high} people pass the road per minute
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
