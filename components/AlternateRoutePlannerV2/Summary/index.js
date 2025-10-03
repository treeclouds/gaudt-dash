import Image from "next/image";
import React, { useEffect, useState } from "react";
import { getDirectionDetailsTransitOrDrivingFunction } from "../../../api/saga";
import { Tooltip } from "@nextui-org/react";

import Driving from "../Components/Driving";
import Transit from "../Components/Transit";
import Walking from "../Components/Walking";
import TooltipRoutePlan from "../Components/TooltipRoutePlan";
import {
  CO2Wrapper,
  EstimateWrapper,
  SummaryMenu,
  TravelDetailWrapper,
  WalkingCardWrapper,
  Wrapper,
  EmptyCO2,
  DrivingWrapperImage,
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

  const [routeData, setRouteData] = useState([]);

  function shortenAddress(longAddress) {
    if (longAddress === "") {
      return "Area outside coverage";
    }
    const words = longAddress.split(", ");

    if (words[0].length < 5) {
      return words[0] + ", " + words[1];
    } else {
      return words[0];
    }
  }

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
      <div className="bg-white rounded-xl w-full">
        <p className="t18-semibold">Trip Detail </p>

        <dl className="grid grid-cols-2 gap-y-3">
          <dt className="text-sm text-gray-500">Default Route</dt>
          <dd className="text-sm font-medium text-gray-900 text-right">
            {roadType}
          </dd>

          <dt className="text-sm text-gray-500">Travel Time</dt>
          <dd className="text-sm font-medium text-gray-900 text-right">
            {Number(travelTime).toFixed(1)} min
          </dd>

          <dt className="text-sm text-gray-500">Travel Distance</dt>
          <dd className="text-sm font-medium text-gray-900 text-right">
            {Number(travelDistance).toFixed(1)} km
          </dd>
        </dl>
      </div>

      <br />

      <div className="w-full">
        <h3 className="t18-semibold">Step by Step</h3>
        <ol className="list-decimal ml-5 space-y-3 text-sm">
          {summarySection?.geojson?.features?.map((f, i) => {
            const inst = f?.properties?.instruction;
            if (!inst) return null;
            return (
              <li
                key={i}
                className="text-gray-900"
                dangerouslySetInnerHTML={{
                  __html: inst.replace(/\n/g, "<br/>"),
                }}
              />
            );
          })}
        </ol>
      </div>
    </Wrapper>
  );
};

export default Summary;
