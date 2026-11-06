import Image from "next/image";
import POIComponent from "../Components/POIComponent";
import { ChevronDown, ChevronUp } from "lucide-react";
import SearchOffIcon from "@mui/icons-material/SearchOff";
import { useState } from "react";
import {
  Wrapper,
  TripDetailContainer,
  TripDetailHeader,
  DetailChartWrapper,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableHeader,
  TableCell,
  RouteLabel,
  TypeBadge,
  ValueWrapper,
  ValueText,
  DirectionContainer,
  DirectionTitle,
  RoutesWrapper,
  RouteCard,
  RouteHeader,
  RouteHeaderContent,
  RouteHeaderTop,
  RouteTitle,
  RouteBadge,
  RouteMeta,
  DirectionsList,
  DirectionItem,
  StepCircle,
  DirectionText,
  EmptyRowText,
} from "./element";
import { getRouteColor } from "../constant";
import { CustomTooltip } from "../../../utils/formatter";
const Summary = ({
  labelsearchOrigin,
  labelsearchDestination,
  isClick,
  summarySection,
  summaryEsriSection,
  summaryLoading,
  esriLoading,
}) => {
  const { destination, origin } =
    summarySection?.route?.features[0]?.properties || {};

  console.log("summaryEsriSection", summaryEsriSection);
  let end_address = destination;
  let start_address = origin;
  const [expandedRoutes, setExpandedRoutes] = useState([1]);
  const toggleRoute = (rank) => {
    setExpandedRoutes((prev) =>
      prev.includes(rank) ? prev.filter((r) => r !== rank) : [...prev, rank]
    );
  };

  const groupedByRank = (summarySection?.route?.features || []).reduce(
    (acc, feature) => {
      const rank = feature.properties.rank;
      if (!acc[rank]) {
        acc[rank] = [];
      }
      acc[rank].push(feature);
      return acc;
    },
    {}
  );

  const groupedByEsriRank = (summaryEsriSection?.route?.features || []).reduce(
    (acc, feature) => {
      const rank = feature.properties.rank;
      if (!acc[rank]) {
        acc[rank] = [];
      }
      acc[rank].push(feature);
      return acc;
    },
    {}
  );

  // Create route summaries
  const routes = Object.keys(groupedByRank)
    .map(Number)
    .sort((a, b) => a - b)
    .map((rank) => {
      const features = groupedByRank[rank];
      const props = features[0].properties;

      return {
        rank,
        route_type: props.route_type,
        total_duration_min: props.total_duration_min,
        total_distance_km: props.total_distance_km,
        amenities_count: props.amenities_count,
        amenities_category: props.amenities_category,
        efficiency_score: props.efficiency_score,
        steps: features.length,
        features: features, // simpan untuk map nanti
      };
    });

  const routesEsri = Object.keys(groupedByEsriRank)
    .map(Number)
    .sort((a, b) => a - b)
    .map((rank) => {
      const features = groupedByEsriRank[rank];
      const props = features[0].properties;

      return {
        rank,
        route_type: props.route_type,
        total_duration_min: props.total_duration_min,
        total_distance_km: props.total_distance_km,
        amenities_count: props.amenities_count,
        amenities_category: props.amenities_category,
        efficiency_score: props.efficiency_score,
        steps: features.length,
        features: features, // simpan untuk map nanti
      };
    });

  console.log("Routes:", routes);
  console.log("routesEsri:", routesEsri);

  // Only show the empty state once the request has settled, otherwise it
  // flashes "No route found" while the routes are still loading.
  const showNoRoute = !summaryLoading && routes.length === 0;
  const showNoDtacRoute = !esriLoading && routesEsri.length === 0;

  return (
    <Wrapper>
      <DirectionTitle>Summary </DirectionTitle>
      <div className="current-destination">
        <div>
          <Image
            src="/icons/start-point.svg"
            width={18}
            height={18}
            alt="start-icon"
          />
          <span className="t14-regular">Origin</span>
          <p className="t14-bold">
            {isClick
              ? start_address || "Point Start"
              : labelsearchOrigin || "Point Start"}
          </p>
        </div>
        <div>→</div>
        <div>
          <Image
            src={`/icons/anchor.svg`}
            width={14}
            height={14}
            alt="start-icon"
          />
          <span className="t14-regular">Destination</span>

          <p className="t14-bold">
            {isClick
              ? end_address || "Point End"
              : labelsearchDestination || "Point End"}
          </p>
        </div>
      </div>
      <hr />
      <br />
      <TripDetailContainer>
        <DirectionTitle>Trip Detail </DirectionTitle>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableHeader $align="center">Route</TableHeader>
                <TableHeader $align="center">Type</TableHeader>
                <TableHeader $align="center">Time</TableHeader>
                <TableHeader $align="center">Distance</TableHeader>
              </TableRow>
            </TableHead>
            <tbody>
              {routes.map((route) => {
                const colors = getRouteColor(route.rank);

                return (
                  <TableRow key={route.rank}>
                    <TableCell>
                      <RouteLabel>{route.rank}</RouteLabel>
                    </TableCell>
                    <TableCell $align="center" style={{ cursor: "pointer" }}>
                      <CustomTooltip
                        placement="top-start"
                        title={
                          route.route_type === "default"
                            ? "Distance + time"
                            : "Distance + Time + Amenities"
                        }
                      >
                        <RouteBadge $bgColor={colors.primary}>
                          {route.route_type === "default" ? "DT " : "DTA"}
                        </RouteBadge>
                      </CustomTooltip>
                    </TableCell>
                    <TableCell $align="right">
                      <ValueText>
                        {route.total_duration_min.toFixed(1)} min
                      </ValueText>
                    </TableCell>
                    <TableCell $align="right">
                      <ValueText>
                        {route.total_distance_km.toFixed(2)} km
                      </ValueText>
                    </TableCell>
                  </TableRow>
                );
              })}

              {showNoRoute && (
                <TableRow>
                  <TableCell colSpan={4}>
                    <EmptyRowText>
                      <SearchOffIcon style={{ fontSize: 16 }} />
                      No DT/DTA route found
                    </EmptyRowText>
                  </TableCell>
                </TableRow>
              )}

              {routesEsri.map((route) => {
                const colors = getRouteColor(route.rank);

                return (
                  <TableRow key={route.rank}>
                    <TableCell>
                      <RouteLabel>{route.rank}</RouteLabel>
                    </TableCell>
                    <TableCell $align="center" style={{ cursor: "pointer" }}>
                      <CustomTooltip
                        placement="top-start"
                        title={"Distance + time + amenities + congestion"}
                      >
                        <RouteBadge $bgColor={colors.primary}>DTAC</RouteBadge>
                      </CustomTooltip>
                    </TableCell>
                    <TableCell $align="right">
                      <ValueText>
                        {route.total_duration_min.toFixed(1)} min
                      </ValueText>
                    </TableCell>
                    <TableCell $align="right">
                      <ValueText>
                        {route.total_distance_km.toFixed(2)} km
                      </ValueText>
                    </TableCell>
                  </TableRow>
                );
              })}

              {showNoDtacRoute && (
                <TableRow>
                  <TableCell colSpan={4}>
                    <EmptyRowText>
                      <SearchOffIcon style={{ fontSize: 16 }} />
                      No DTAC route found
                    </EmptyRowText>
                  </TableCell>
                </TableRow>
              )}
            </tbody>
          </Table>
        </TableContainer>
      </TripDetailContainer>

      <br />

      <DirectionContainer>
        <DirectionTitle>Direction</DirectionTitle>

        <RoutesWrapper>
          {routes.map((route) => {
            const colors = getRouteColor(route.rank);
            const isExpanded = expandedRoutes.includes(route.rank);

            return (
              <RouteCard key={route.rank}>
                <RouteHeader
                  onClick={() => toggleRoute(route.rank)}
                  $bgColor={colors.light}
                  $borderColor={colors.primary}
                >
                  <RouteHeaderContent>
                    <RouteHeaderTop>
                      <RouteTitle>Route {route.rank}</RouteTitle>
                      <CustomTooltip
                        placement="top-start"
                        title={
                          route.route_type === "default"
                            ? "Distance + time"
                            : "Distance + Time + Amenities"
                        }
                      >
                        <RouteBadge $bgColor={colors.primary}>
                          {route.route_type === "default" ? "DT " : "DTA"}
                        </RouteBadge>
                      </CustomTooltip>
                    </RouteHeaderTop>
                    <RouteMeta>
                      {route.total_duration_min.toFixed(1)} min ·{" "}
                      {route.total_distance_km.toFixed(2)} km
                    </RouteMeta>
                  </RouteHeaderContent>
                  {isExpanded ? (
                    <ChevronUp style={{ color: colors.primary }} size={20} />
                  ) : (
                    <ChevronDown style={{ color: colors.primary }} size={20} />
                  )}
                </RouteHeader>

                {isExpanded && (
                  <DirectionsList>
                    {route?.features?.map((direction, index) => (
                      <DirectionItem
                        key={index}
                        $isFirst={index === 0}
                        $borderColor={colors.primary}
                      >
                        <StepCircle
                          $bgColor={colors.light}
                          $borderColor={colors.primary}
                          $color={colors.primary}
                        >
                          {index + 1}
                        </StepCircle>
                        <DirectionText>
                          {direction?.properties?.instruction}
                        </DirectionText>
                      </DirectionItem>
                    ))}
                  </DirectionsList>
                )}
              </RouteCard>
            );
          })}

          {routesEsri.map((route) => {
            const colors = getRouteColor(route.rank);
            const isExpanded = expandedRoutes.includes(route.rank);

            return (
              <RouteCard key={route.rank}>
                <RouteHeader
                  onClick={() => toggleRoute(route.rank)}
                  $bgColor={colors.light}
                  $borderColor={colors.primary}
                >
                  <RouteHeaderContent>
                    <RouteHeaderTop>
                      <RouteTitle>Route {route.rank}</RouteTitle>
                      <CustomTooltip
                        placement="top-start"
                        title={"  Distance + time + amenities + congestion"}
                      >
                        <RouteBadge $bgColor={colors.primary}>DTAC</RouteBadge>
                      </CustomTooltip>
                    </RouteHeaderTop>
                    <RouteMeta>
                      {route.total_duration_min.toFixed(1)} min ·{" "}
                      {route.total_distance_km.toFixed(2)} km
                    </RouteMeta>
                  </RouteHeaderContent>
                  {isExpanded ? (
                    <ChevronUp style={{ color: colors.primary }} size={20} />
                  ) : (
                    <ChevronDown style={{ color: colors.primary }} size={20} />
                  )}
                </RouteHeader>

                {isExpanded && (
                  <DirectionsList>
                    {route?.features?.map((direction, index) => (
                      <DirectionItem
                        key={index}
                        $isFirst={index === 0}
                        $borderColor={colors.primary}
                      >
                        <StepCircle
                          $bgColor={colors.light}
                          $borderColor={colors.primary}
                          $color={colors.primary}
                        >
                          {index + 1}
                        </StepCircle>
                        <DirectionText>
                          {direction?.properties?.instruction}
                        </DirectionText>
                      </DirectionItem>
                    ))}
                  </DirectionsList>
                )}
              </RouteCard>
            );
          })}
        </RoutesWrapper>
      </DirectionContainer>
      <br />

      <DirectionTitle>Point of Interest </DirectionTitle>
      <POIComponent routesEsri={routesEsri} routes={routes} />
    </Wrapper>
  );
};

export default Summary;
