import { sanitize } from "dompurify";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { getDirectionDetailsTransitOrDrivingFunction } from "../../../api/saga";
import Filter from "../../filter/components/layer";
import {
  CO2Wrapper, DrivingWrapper, EstimateWrapper,
  SummaryMenu, TransitCardWrapper, TravelDetailWrapper,
  WalkingCardWrapper, Wrapper
} from "./element";

const Summary = ({ direction, filter, setFilter }) => {
  let end_address = direction?.features?.[0].properties?.end_address || "";
  let start_address = direction?.features?.[0].properties?.start_address || "";
  let Co2_details = direction?.features?.[0].properties?.co2_emissions || {};
  let geo_file = direction?.features?.[0].properties?.geojson_filename || "";

  const [routeData, setRouteData] = useState([]);
  useEffect(() => {
    const GetRouteJSON = async function () {
      let type = filter?.[0].value;
      let deconded = geo_file?.replace(/\+/g, "%2B");
      let finalUrl =
        type === "transit"
          ? deconded + "&f=json"
          : deconded.replace(/_transit/, `_driving&f=json`);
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
  }, [geo_file]); // eslint-disable-line
  const intialData = [
    { label: "Driving", value: "driving" },
    { label: "Transit", value: "transit" },
  ];

  function shortenAddress(address) {
    const parts = address.split(", ");
    return parts[0];
  }
  return (
    <Wrapper>
      <p className="t18-semibold">Summary </p>
      <p>{routeData?.[0]?.warnings?.[0]}</p>

      <div className="current-destination">
        <div>
          <Image
            src={`/icons/blue-dot.svg`}
            width={12}
            height={12}
            alt="start-icon"
          />
          <span className="t14-semibold">{start_address || "Point Start"}</span>
        </div>
        <div>
          <spa>&#10140;</spa>
        </div>
        <div>
          <Image
            src={`/icons/anchor.svg`}
            width={14}
            height={14}
            alt="start-icon"
          />
          <span className="t14-semibold">{end_address || "Point End"}</span>
        </div>
      </div>
      <br />
      <div>
        <p className="t14-bold">Public Transit vs Driving</p>
      </div>
      <div>
        <Filter
          options={intialData}
          value={filter}
          setValue={setFilter}
          searchBar="hidden"
        />
      </div>
      <br />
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
            <div>
              <label className="t14-semibold">Carbon Emission</label>
            </div>
          </div>
          <p>
            {" "}
            {Co2_details?.co2e_saved?.text
              ? `Saved ${Co2_details?.co2e_saved?.text}`
              : null}
          </p>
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
            <div>
              <label className="t14-semibold">Fuel</label>
            </div>
          </div>
          <p>
            {Co2_details?.cost_savings
              ? `Saved ${Co2_details?.cost_savings?.text
                  .replace(/^-/, "")
                  .trim()}`
              : null}
          </p>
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
          <p>{Co2_details?.dist_saved?.text.replace(/^-/, "").trim() || ""}</p>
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
          <p>{Co2_details?.time_saved?.text?.replace(/^-/, "").trim() || ""}</p>
        </div>
      </CO2Wrapper>

      <br />
      <p className="t14-bold">Trip detail</p>

      <SummaryMenu>
        <div
          className={filter[0].value === "transit" ? "active" : ""}
          onClick={() => setFilter([{ label: "Transit", value: "transit" }])}
        >
          <div className="header-summary">
            <Image
              src={`/icons/bus.svg`}
              width={20}
              height={20}
              alt="about_filled"
            />
            <label>Transit</label>
          </div>
          {/* <div className="summary-detail">30 min, 9 Km</div> */}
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
          {/* <div className="summary-detail">30 min, 9 Km</div> */}
        </div>
      </SummaryMenu>

      {routeData?.length > 0 &&
        routeData?.map((val, index) => {
          return (
            <TravelDetailWrapper key={index}>
              {val?.fare?.text ? 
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
              :null}
              {val.legs.map((info, index2) => {
                return (
                  <div key={index2}>
                    <WalkingCardWrapper>
                      {" "}
                      <Image
                        src={`/icons/start-point.svg`}
                        width={24}
                        height={24}
                        alt="start-icon"
                      />{" "}
                      {`Origin : ${shortenAddress(info?.start_address)}`}
                    </WalkingCardWrapper>

                  
                        {info.steps.map((steps, index3) => {
                          if (steps?.travel_mode === "WALKING") {
                            return (
                              <WalkingCardWrapper key={index3}>
                                <Image
                                  src={`/icons/walking-icon.svg`}
                                  width={22}
                                  height={22}
                                  alt="start-icon"
                                />
                                <div
                                  dangerouslySetInnerHTML={{
                                    __html: sanitize(steps?.html_instructions),
                                  }}
                                />
                              </WalkingCardWrapper>
                            );
                          } else if (steps?.travel_mode === "DRIVING") {
                            return (
                              <DrivingWrapper>
                                  <ul class="direction-list">
                                    <li>
                                      <div
                                        dangerouslySetInnerHTML={{
                                          __html: sanitize(steps?.html_instructions),
                                        }}
                                      />
                                    </li>
                                  </ul>
                              </DrivingWrapper>
                            );
                          } else {
                            return (
                              <TransitCardWrapper>
                                <div>
                                  <Image
                                    src={`/icons/bus.svg`}
                                    width={20}
                                    height={20}
                                    alt="bus-icon"
                                  />
                                </div>
                                <div>
                                  <div
                                    dangerouslySetInnerHTML={{
                                      __html: sanitize(steps?.html_instructions),
                                    }}
                                  />
                                </div>
                              </TransitCardWrapper>
                            );
                          }
                        })}


                  

                    <WalkingCardWrapper>
                      {" "}
                      <Image
                        src={`/icons/anchor.svg`}
                        width={18}
                        height={18}
                        alt="start-icon"
                      />{" "}
                      {`Destination : ${shortenAddress(info?.end_address)}`}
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
