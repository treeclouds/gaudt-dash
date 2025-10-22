import DataSaverOffIcon from "@mui/icons-material/DataSaverOff";
import ElderlyIcon from "@mui/icons-material/Elderly";
import EqualizerIcon from "@mui/icons-material/Equalizer";
import { Box, Tab, Tabs } from "@mui/material";
import React from "react";
import DonutChart from "./donutChart";
import {
  Bar,
  BarWrapper,
  BoxPanel,
  ProgressContainer,
  ValueLabel,
  Wrapper,
} from "./element";
import { useSharedState } from "../../../context/SharedStateContext";

const ProgressBar = ({ dataA, dataB }) => {
  const [value, setValue] = React.useState(0);
  const { sharedValue } = useSharedState();

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const formatNumber = (number) => {
    if (number === null || number === undefined || Number.isNaN(number)) {
      return "-";
    }
    return number.toLocaleString();
  };

  return (
    <Wrapper>
      <Box sx={{ width: "100%" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          variant="fullWidth"
          TabIndicatorProps={{
            style: {
              backgroundColor: "#625ADF", // warna garis bawah aktif
              height: 3, // ketebalan garis bawah
            },
          }}
        >
          <Tab
            icon={<EqualizerIcon />}
            sx={{
              minHeight: 48,
              height: 48,
              justifyContent: "center",
              textTransform: "none",
              color: value === 0 ? "#625ADF" : "gray",
              "& .MuiSvgIcon-root": {
                color: value === 0 ? "#625ADF" : "gray",
              },
            }}
          />
          <Tab
            icon={<DataSaverOffIcon />}
            sx={{
              minHeight: 48,
              height: 48,
              justifyContent: "center",
              textTransform: "none",
              color: value === 1 ? "#625ADF" : "gray",
              "& .MuiSvgIcon-root": {
                color: value === 1 ? "#625ADF" : "gray",
              },
            }}
          />
        </Tabs>

        <Box sx={{ mt: 2 }}>
          {value === 0 ? (
            <>
              <BoxPanel>
                <div className="items-section">
                  <div>
                    <img
                      src={"/icons/newgoodcity/population-icon.svg"}
                      alt="population-icon"
                    />
                  </div>
                  <div className="info-section">
                    <label className="t12-regular">Total population:</label>
                    <p className="t14-semibold">
                      {formatNumber(dataA?.population + dataB?.population)}{" "}
                      people
                    </p>

                    <ProgressContainer>
                      {/* Kalkulasi presentase */}
                      {(() => {
                        const a = dataA?.population || 0;
                        const b = dataB?.population || 0;
                        const total = a + b || 1;

                        const percentA =
                          total === 0 ? 5 : Math.max((a / total) * 100, 5);
                        const percentB =
                          total === 0 ? 5 : Math.max((b / total) * 100, 5);

                        return (
                          <>
                            <BarWrapper>
                              <Bar color="#F04438" width={percentA} />
                              <ValueLabel>{formatNumber(a)}</ValueLabel>
                            </BarWrapper>
                            <BarWrapper>
                              <Bar color="#625ADF" width={percentB} />
                              <ValueLabel>{formatNumber(b)}</ValueLabel>
                            </BarWrapper>
                          </>
                        );
                      })()}
                    </ProgressContainer>
                  </div>
                </div>
              </BoxPanel>
              {sharedValue !== "kuala_lumpur" &&
                sharedValue !== "jakarta" &&
                sharedValue !== "ind-varanasi" && (
                  <BoxPanel>
                    <div className="items-section">
                      <div>
                        <ElderlyIcon fontSize="small" />
                      </div>
                      <div className="info-section">
                        <label className="t12-regular">
                          Total Population (65+ y.o):
                        </label>
                        <p className="t14-semibold">
                          {formatNumber(
                            dataA?.population_65_plus +
                              dataB?.population_65_plus
                          )}{" "}
                          people
                        </p>
                        <ProgressContainer>
                          {/* Kalkulasi presentase */}
                          {(() => {
                            const a = dataA?.population_65_plus || 0;
                            const b = dataB?.population_65_plus || 0;
                            const total = a + b || 1;

                            const percentA =
                              total === 0 ? 5 : Math.max((a / total) * 100, 5);
                            const percentB =
                              total === 0 ? 5 : Math.max((b / total) * 100, 5);

                            return (
                              <>
                                <BarWrapper>
                                  <Bar color="#F04438" width={percentA} />
                                  <ValueLabel>{formatNumber(a)}</ValueLabel>
                                </BarWrapper>
                                <BarWrapper>
                                  <Bar color="#625ADF" width={percentB} />
                                  <ValueLabel>{formatNumber(b)}</ValueLabel>
                                </BarWrapper>
                              </>
                            );
                          })()}
                        </ProgressContainer>
                      </div>
                    </div>
                  </BoxPanel>
                )}
              <BoxPanel>
                <div className="items-section">
                  <div>
                    <img
                      src={"/icons/newgoodcity/area-icon-new.svg"}
                      alt="area-icon"
                    />
                  </div>
                  <div className="info-section">
                    <label className="t12-regular">Total Area Width:</label>
                    <p className="t14-semibold">
                      {formatNumber(dataA?.area_km2 + dataB?.area_km2)} km2
                    </p>
                    <ProgressContainer>
                      {/* Kalkulasi presentase */}
                      {(() => {
                        const a = dataA?.area_km2 || 0;
                        const b = dataB?.area_km2 || 0;
                        const total = a + b || 1;

                        const percentA =
                          total === 0 ? 5 : Math.max((a / total) * 100, 5);
                        const percentB =
                          total === 0 ? 5 : Math.max((b / total) * 100, 5);

                        return (
                          <>
                            <BarWrapper>
                              <Bar color="#F04438" width={percentA} />
                              <ValueLabel>{formatNumber(a)}</ValueLabel>
                            </BarWrapper>
                            <BarWrapper>
                              <Bar color="#625ADF" width={percentB} />
                              <ValueLabel>{formatNumber(b)}</ValueLabel>
                            </BarWrapper>
                          </>
                        );
                      })()}
                    </ProgressContainer>
                  </div>
                </div>
              </BoxPanel>
            </>
          ) : (
            <BoxPanel>
              <div className="items-section-2">
                <div>
                  <DataSaverOffIcon fontSize="small" />
                </div>
                <div className="t12-regular">Coverage Score (%):</div>
              </div>
              <div className="chart-content">
                <DonutChart
                  percentage={dataA?.average_score}
                  size={180}
                  color="#F04438"
                />
                <DonutChart
                  percentage={dataB?.average_score}
                  size={180}
                  color="#625ADF"
                />
              </div>
            </BoxPanel>
          )}
        </Box>
      </Box>
    </Wrapper>
  );
};

export default ProgressBar;
