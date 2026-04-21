import React from "react";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import RouteIcon from "@mui/icons-material/Route";
import SpeedIcon from "@mui/icons-material/Speed";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import {
  MainWrapper,
  Title,
  ComparisonContainer,
  RouteCard,
  RouteHeader,
  RouteLabel,
  RouteName,
  RouteType,
  ColorIndicator,
  MetricsGrid,
  MetricItem,
  MetricLabel,
  MetricValue,
  MetricIcon,
  RecommendationBox,
  RecommendationTitle,
  RecommendationItem,
  RecommendationIcon,
  EmptyState,
  EmptyStateText,
  Divider,
} from "./element";

const Summary = ({ direction, direction2 }) => {
  const calculateRouteSummary = (routeData) => {
    if (!routeData || !routeData.features) return null;

    const features = routeData.features;

    const totalDistance = features.reduce(
      (sum, feature) => sum + (feature.properties?.length || 0),
      0,
    );

    const totalTimeMinutes = features.reduce(
      (sum, feature) => sum + (feature.properties?.time || 0),
      0,
    );

    const avgSpeed =
      totalTimeMinutes > 0 ? totalDistance / (totalTimeMinutes / 60) : 0;

    const lastFeature = features[features.length - 1];
    const arriveTimeUTC = lastFeature?.properties?.arriveTimeUTC || "";

    let etaTime = "";
    if (arriveTimeUTC) {
      const date = new Date(arriveTimeUTC);

      // Convert UTC to local timezone (browser automatically handles this)
      etaTime = date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "UTC", // Force UTC
      });
    }

    return {
      distance: totalDistance.toFixed(2),
      time: totalTimeMinutes.toFixed(1),
      avgSpeed: avgSpeed.toFixed(1),
      eta: etaTime,
    };
  };

  const routeA = calculateRouteSummary(direction);
  const routeB = calculateRouteSummary(direction2);

  if (!routeA && !routeB) {
    return (
      <MainWrapper>
        <EmptyState>
          <LocationOnIcon style={{ fontSize: 48, opacity: 0.3 }} />
          <EmptyStateText>
            1. Click on the button 'Click to Start'.
            <br />
            2. Select start and end points
            <br />
            on the map to compare routes.
          </EmptyStateText>
        </EmptyState>
      </MainWrapper>
    );
  }

  const fasterRoute =
    routeA && routeB
      ? parseFloat(routeA.time) < parseFloat(routeB.time)
        ? "A"
        : "B"
      : null;

  const shorterRoute =
    routeA && routeB
      ? parseFloat(routeA.distance) < parseFloat(routeB.distance)
        ? "A"
        : "B"
      : null;

  return (
    <MainWrapper>
      <Title>Route Comparison</Title>

      <ComparisonContainer>
        {/* Route A */}
        {routeA && (
          <RouteCard color="#22c55e">
            <RouteHeader>
              <RouteLabel>
                <ColorIndicator color="#22c55e" />
                <RouteName>Route A</RouteName>
                <RouteType>default</RouteType>
              </RouteLabel>
            </RouteHeader>

            <MetricsGrid>
              <MetricItem>
                <MetricLabel>Time</MetricLabel>
                <MetricValue>
                  <MetricIcon>
                    <AccessTimeIcon fontSize="inherit" />
                  </MetricIcon>
                  {routeA.time} min
                </MetricValue>
              </MetricItem>

              <MetricItem>
                <MetricLabel>Distance</MetricLabel>
                <MetricValue>
                  <MetricIcon>
                    <RouteIcon fontSize="inherit" />
                  </MetricIcon>
                  {routeA.distance} km
                </MetricValue>
              </MetricItem>

              <MetricItem>
                <MetricLabel>Avg Speed</MetricLabel>
                <MetricValue>
                  <MetricIcon>
                    <SpeedIcon fontSize="inherit" />
                  </MetricIcon>
                  {routeA.avgSpeed} km/h
                </MetricValue>
              </MetricItem>

              <MetricItem>
                <MetricLabel>Arrive Time</MetricLabel>
                <MetricValue>
                  <MetricIcon>
                    <LocationOnIcon fontSize="inherit" />
                  </MetricIcon>
                  {routeA.eta}
                </MetricValue>
              </MetricItem>
            </MetricsGrid>
          </RouteCard>
        )}

        {/* Route B */}
        {routeB && (
          <RouteCard color="#ef4444">
            <RouteHeader>
              <RouteLabel>
                <ColorIndicator color="#ef4444" />
                <RouteName>Route B</RouteName>
                <RouteType>alternative</RouteType>
              </RouteLabel>
            </RouteHeader>

            <MetricsGrid>
              <MetricItem>
                <MetricLabel>Time</MetricLabel>
                <MetricValue>
                  <MetricIcon>
                    <AccessTimeIcon fontSize="inherit" />
                  </MetricIcon>
                  {routeB.time} min
                </MetricValue>
              </MetricItem>

              <MetricItem>
                <MetricLabel>Distance</MetricLabel>
                <MetricValue>
                  <MetricIcon>
                    <RouteIcon fontSize="inherit" />
                  </MetricIcon>
                  {routeB.distance} km
                </MetricValue>
              </MetricItem>

              <MetricItem>
                <MetricLabel>Avg Speed</MetricLabel>
                <MetricValue>
                  <MetricIcon>
                    <SpeedIcon fontSize="inherit" />
                  </MetricIcon>
                  {routeB.avgSpeed} km/h
                </MetricValue>
              </MetricItem>

              <MetricItem>
                <MetricLabel>Arrive Time</MetricLabel>
                <MetricValue>
                  <MetricIcon>
                    <LocationOnIcon fontSize="inherit" />
                  </MetricIcon>
                  {routeB.eta}
                </MetricValue>
              </MetricItem>
            </MetricsGrid>
          </RouteCard>
        )}

        {/* Recommendation */}
        {routeA && routeB && (
          <>
            {/* <Divider />
            <RecommendationBox>
              <RecommendationTitle>
                <InfoOutlinedIcon fontSize="small" />
                Recommendation
              </RecommendationTitle>

              {fasterRoute && (
                <RecommendationItem>
                  <RecommendationIcon>
                    <CheckCircleIcon
                      fontSize="small"
                      style={{
                        color: fasterRoute === "A" ? "#22c55e" : "#ef4444",
                      }}
                    />
                  </RecommendationIcon>
                  <span>
                    <strong>Route {fasterRoute}</strong> is faster by{" "}
                    <strong>
                      {Math.abs(
                        parseFloat(routeA.time) - parseFloat(routeB.time)
                      ).toFixed(1)}{" "}
                      min
                    </strong>
                  </span>
                </RecommendationItem>
              )}

              {shorterRoute &&
                parseFloat(routeA.distance) !== parseFloat(routeB.distance) && (
                  <RecommendationItem>
                    <RecommendationIcon>•</RecommendationIcon>
                    <span>
                      Route {shorterRoute} is shorter by{" "}
                      <strong>
                        {Math.abs(
                          parseFloat(routeA.distance) -
                            parseFloat(routeB.distance)
                        ).toFixed(2)}{" "}
                        km
                      </strong>
                    </span>
                  </RecommendationItem>
                )}
            </RecommendationBox> */}
          </>
        )}
      </ComparisonContainer>
    </MainWrapper>
  );
};

export default Summary;
