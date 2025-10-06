import Image from "next/image";
import React, { useEffect, useState } from "react";
import { getDirectionDetailsTransitOrDrivingFunction } from "../../../api/saga";
import { Tooltip } from "@nextui-org/react";

import Driving from "../Components/Driving";
import Transit from "../Components/Transit";
import Walking from "../Components/Walking";
import TooltipRoutePlan from "../Components/TooltipRoutePlan";
import {
  Wrapper,
  TripDetailContainer,
  TripDetailHeader,
  TripDetailGrid,
  TripDetailItem,
  TripDetailLeft,
  IconWrapper,
  Label,
  Value,
  DetailChartWrapper,
} from "./element";

const Summary = ({
  direction,
  filter,
  setFilter,
  labelsearchOrigin,
  labelsearchDestination,
  isClick,
  summarySection,
}) => {
  const {
    Destination,
    Origin,
    route_type,
    total_duration_min,
    total_distance_km,
  } = summarySection?.geojson?.features[0]?.properties || {};

  let end_address = Destination;
  let start_address = Origin;
  let roadType = route_type;
  let travelTime = total_duration_min;
  let travelDistance = total_distance_km;

  const tripItems = [
    {
      icon: "/icons_maki/arrow.svg", // atau icon lain yang sesuai
      label: "Default Route",
      value: roadType,
      bgColor: "#dbeafe",
    },
    {
      icon: "/icons/time.svg", // ganti dengan clock icon kalau ada
      label: "Travel Time",
      value: `${Number(travelTime).toFixed(1)} min`,
      bgColor: "#fce7f3",
    },
    {
      icon: "/icons/bus-grey.svg",
      label: "Travel Distance",
      value: `${Number(travelDistance).toFixed(1)} km`,
      bgColor: "#f0fdf4",
    },
  ];

  const CheckWord = (word) => {
    return word.includes("-") ? (
      <p className="t14-bold">
        <span className="bad-result">
          {Math.abs(parseInt(word, 10))} minutes
        </span>{" "}
        slower
      </p>
    ) : (
      <p className="t14-bold">
        <span className="good-result">
          {Math.abs(parseInt(word, 10))} minutes
        </span>{" "}
        faster
      </p>
    );
  };

  const CheckWordDistance = (word) => {
    return word.includes("-") ? (
      <p className="t14-bold">
        <span className="bad-result">
          {Math.abs(parseFloat(word, 10).toFixed(1))} km
        </span>{" "}
        further
      </p>
    ) : (
      <p className="t14-bold">
        <span className="good-result">
          {Math.abs(parseFloat(word, 10).toFixed(1))} km
        </span>{" "}
        nearer
      </p>
    );
  };

  const CheckWordFuel = (word) => {
    return word.includes("-") ? (
      <p className="t14-bold">
        PT Cost
        <span className="bad-result">
          {" "}
          {Math.abs(parseInt(word, 10))}%
        </span>{" "}
        more
      </p>
    ) : (
      <p className="t14-bold">
        saved
        <span className="good-result"> {Math.abs(parseInt(word, 10))}%</span>
      </p>
    );
  };

  const CheckWordCarbon = (word) => {
    return word.includes("-") ? (
      <p className="t14-bold">
        <span className="bad-result">{Math.abs(parseInt(word, 10))} g</span>{" "}
        more
      </p>
    ) : (
      <p className="t14-bold">
        <span className="good-result">{Math.abs(parseInt(word, 10))} g</span>{" "}
        less
      </p>
    );
  };

  return (
    <Wrapper>
      <p className="t18-semibold">Summary </p>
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
        <TripDetailHeader>Trip Detail</TripDetailHeader>

        <TripDetailGrid>
          {tripItems.map((item, index) => (
            <TripDetailItem key={index}>
              <TripDetailLeft>
                <IconWrapper bgColor={item.bgColor}>
                  <img src={item.icon} alt={item.label} />
                </IconWrapper>
                <Label>{item.label}</Label>
              </TripDetailLeft>
              <Value>{item.value}</Value>
            </TripDetailItem>
          ))}
        </TripDetailGrid>
      </TripDetailContainer>

      <br />
      {console.log("--- IGNORE ---", summarySection, "--- IGNORE ---")}

      <div className="w-full">
        <h3 className="t18-semibold">Step by Step</h3>
        <ol className="list-decimal ml-5 space-y-3 text-sm">
          {summarySection?.geojson?.features?.map((f, i) => {
            const inst = f?.properties?.instruction;
            if (!inst) return null;
            return <Driving key={i} steps={inst} index={i} />;
          })}
        </ol>
      </div>

      <DetailChartWrapper>
        <div className="header">
          <div>POI</div>
          <div className="header-right">
            <div className="header-title">
              <div className="red-dot" />
              Area
            </div>
          </div>
        </div>
        <hr />

        {summarySection?.geojson?.features?.[0]?.properties
          ?.amenities_category &&
          Object.entries(
            summarySection.geojson.features[0].properties.amenities_category
          ).map(([category, count]) => (
            <div key={category} className="detail-row">
              <div className="category-label">
                <div>
                  <img
                    src={`/icons/amenitiesaccess/${category}_score.svg`}
                    alt={category}
                    onError={(e) => (e.currentTarget.src = "/icons/close.svg")}
                  />
                </div>
                {category
                  .split("_")
                  .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                  .join(" ")}
              </div>
              <div className="category-value dataA">{count ?? "-"}</div>
            </div>
          ))}
      </DetailChartWrapper>
    </Wrapper>
  );
};

export default Summary;
