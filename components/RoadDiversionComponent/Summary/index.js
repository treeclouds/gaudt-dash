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
}) => {
  let end_address = direction?.features?.[0].properties?.end_address || "";
  let start_address = direction?.features?.[0].properties?.start_address || "";
  let Co2_details = direction?.features?.[0].properties?.co2_emissions || {};
  let geo_file = direction?.features?.[0].properties?.geojson_filename || "";
  let arrival_time =
    direction?.features?.[0].properties?.arrival_time?.text || "";
  let departure_time =
    direction?.features?.[0].properties?.departure_time?.text || "";
  let co2_tooltip =
    direction?.features?.[0].properties?.co2_emissions?.route_co2e?.text || "";
  let cost_tooltip =
    direction?.features?.[0].properties?.journey_summary.fare_standard || "";
  let co2_driving =
    direction?.features?.[0].properties?.co2_emissions?.route_co2e?.value +
      direction?.features?.[0].properties?.co2_emissions?.co2e_saved?.value +
      " g" || "";
  let cost_driving =
    direction?.features?.[0].properties?.baseline_driving?.fuel_cost_sedan ||
    "";
  const [routeData, setRouteData] = useState([]);
  useEffect(() => {
    const GetRouteJSON = async function () {
      let type = filter?.[0].value;
      console.log(geo_file);
      let deconded = geo_file?.replace(/\+/g, "%2B");
      let urlStandard =
        type === "transit"
          ? deconded + "&f=json"
          : deconded.replace("_transit.geojson", "_driving.geojson&f=json");
      let finalUrl = urlStandard.replace(".geojson", "");
      const result = await getDirectionDetailsTransitOrDrivingFunction(
        finalUrl
      );
      if (result.status === 200) {
        setRouteData(result?.data);
      }
    };

    GetRouteJSON();

    return () => {
      setRouteData(null);
    };
  }, [geo_file, filter]); // eslint-disable-line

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
              ? (start_address && shortenAddress(start_address)) ||
                "Point Start"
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
              ? (end_address && shortenAddress(end_address)) || "Point End"
              : labelsearchDestination || "Point End"}
          </p>
        </div>
      </div>
      <hr />
      <div>
        <p className="t14-bold">Public Transit vs Driving</p>
      </div>
      {Co2_details?.co2e_saved?.text ? (
        <CO2Wrapper>
          <div className="border-dotted">
            <div className="icon-label">
              <div>
                <Image
                  src={`/icons/co2.svg`}
                  width={24}
                  height={24}
                  alt="start-icon"
                />
              </div>
              <div className="wrap-summary-title">
                <label className="t14-semibold">Carbon Emission</label>
                <Tooltip
                  content={
                    <TooltipRoutePlan
                      type="co2_emission"
                      co2_public_trans={co2_tooltip}
                      co2_driving={co2_driving}
                    />
                  }
                >
                  <Image
                    src="/icons/info_1.svg"
                    alt="Info Icon"
                    width={14}
                    height={14}
                  />
                </Tooltip>
              </div>
            </div>
            {CheckWordCarbon(Co2_details?.co2e_saved?.text)}
          </div>
          <div className="border-dotted">
            <div className="icon-label">
              <div>
                <Image
                  src={`/icons/fuel.svg`}
                  width={16}
                  height={16}
                  alt="start-icon"
                />
              </div>
              <div className="wrap-summary-title">
                <label className="t14-semibold">Cost</label>
                <Tooltip
                  content={
                    <TooltipRoutePlan
                      type="cost"
                      cost_public_trans={cost_tooltip}
                      cost_driving={cost_driving}
                    />
                  }
                >
                  <Image
                    src="/icons/info_1.svg"
                    alt="Info Icon"
                    width={14}
                    height={14}
                  />
                </Tooltip>
              </div>
            </div>
            {CheckWordFuel(Co2_details?.cost_savings?.text)}
          </div>

          <div className="border-dotted">
            <div className="icon-label">
              <div>
                <Image
                  src={`/icons/distance.svg`}
                  width={24}
                  height={24}
                  alt="start-icon"
                />
              </div>
              <div>
                <label className="t14-semibold">Distance</label>
              </div>
            </div>
            {CheckWordDistance(Co2_details?.dist_saved?.text)}
          </div>

          <div>
            <div className="icon-label">
              <div>
                <Image
                  src={`/icons/time.svg`}
                  width={18}
                  height={18}
                  alt="start-icon"
                />
              </div>
              <div>
                <label className="t14-semibold">Total Time</label>
              </div>
            </div>
            {CheckWord(Co2_details?.time_saved?.text)}
          </div>
        </CO2Wrapper>
      ) : (
        <EmptyCO2>
          <label className="t14-regular">
            Sorry, your search appears to be outside our current coverage area
            for transit.
          </label>
        </EmptyCO2>
      )}

      <br />
      <p className="t14-bold">Trip detail</p>

      <SummaryMenu>
        <div
          className={filter[0].value === "transit" ? "active" : ""}
          onClick={() => setFilter([{ label: "Transit", value: "transit" }])}
        >
          <div className="header-summary">
            <Image
              src={`/icons/bus-grey.svg`}
              width={20}
              height={20}
              alt="about_filled"
            />
            <label>Transit</label>
          </div>
          <div className="summary-detail t12-regular">
            {direction?.features?.[0]?.properties?.duration?.text},{" "}
            {direction?.features?.[0]?.properties?.distance?.text}{" "}
          </div>
        </div>
        <div
          className={filter[0].value === "driving" ? "active" : ""}
          onClick={() => setFilter([{ label: "Driving", value: "driving" }])}
        >
          <div className="header-summary">
            <Image
              src={`/icons/car.svg`}
              width={20}
              height={20}
              alt="about_filled"
            />
            <label>Driving</label>
          </div>
          <div className="summary-detail t12-regular">
            {
              direction?.features?.[0]?.properties?.baseline_driving?.duration
                ?.text
            }
            ,{" "}
            {
              direction?.features?.[0]?.properties?.baseline_driving?.distance
                ?.text
            }
          </div>
        </div>
      </SummaryMenu>
      {routeData?.length > 0 &&
        routeData?.map((val, index) => {
          return (
            <TravelDetailWrapper key={index}>
              {val?.fare?.text ? (
                <EstimateWrapper>
                  <div>
                    <Image
                      src={`/icons/about_filled.svg`}
                      width={24}
                      height={24}
                      alt="about_filled"
                    />
                  </div>
                  <div>
                    <label className="t12-regular">Estimated Fare Cost</label>
                    <br />
                    <label className="t12-semibold">{val?.fare?.text}</label>
                  </div>
                </EstimateWrapper>
              ) : null}
              {val.legs.map((info, index2) => {
                return (
                  <div key={index2}>
                    <WalkingCardWrapper type={filter[0].value}>
                      {filter[0].value === "driving" ? (
                        <DrivingWrapperImage>
                          <img
                            src={`/icons/ic_origin2.svg`}
                            alt="origin-driving"
                          />
                        </DrivingWrapperImage>
                      ) : (
                        <Image
                          src={`/icons/start-point.svg`}
                          width={20}
                          height={20}
                          alt="start-icon"
                        />
                      )}
                      <p className="t14-regular">
                        {`Origin : ${shortenAddress(info?.start_address)}`}
                      </p>
                      <p className="t14-semibold">{departure_time}</p>
                    </WalkingCardWrapper>

                    {info.steps.map((steps, index3) => {
                      if (steps?.travel_mode === "WALKING") {
                        return (
                          <div key={index3}>
                            <Walking steps={steps} />
                          </div>
                        );
                      } else if (steps?.travel_mode === "DRIVING") {
                        return (
                          <div key={index3 + "_driving"}>
                            <Driving steps={steps} />
                          </div>
                        );
                      } else {
                        return (
                          <div key={index3 + "_transit"}>
                            <Transit steps={steps} />
                          </div>
                        );
                      }
                    })}

                    <WalkingCardWrapper>
                      {filter[0].value === "driving" ? (
                        <DrivingWrapperImage>
                          <Image
                            src={`/icons/anchor.svg`}
                            width={20}
                            height={20}
                          />
                        </DrivingWrapperImage>
                      ) : (
                        <Image
                          src={`/icons/anchor.svg`}
                          width={20}
                          height={20}
                          alt="start-icon"
                        />
                      )}

                      <p className="t14-regular">
                        {`Destination : ${shortenAddress(info?.end_address)}`}
                      </p>
                      <p className="t14-semibold">{arrival_time}</p>
                    </WalkingCardWrapper>
                  </div>
                );
              })}
            </TravelDetailWrapper>
          );
        })}
    </Wrapper>
  );
};

export default Summary;
