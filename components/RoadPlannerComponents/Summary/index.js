import React, { useState, useEffect } from "react";
import { Wrapper, CO2Wrapper, TravelDetailWrapper } from "./element";
import Image from "next/image";
import Filter from "../../filter/components/layer";
import { getDirectionDetailsTransitOrDrivingFunction } from "../../../api/saga";

const Summary = ({ direction }) => {
  let end_address = direction?.features?.[0].properties?.end_address || "";
  let start_address = direction?.features?.[0].properties?.start_address || "";
  let Co2_details = direction?.features?.[0].properties?.co2_emissions || {};
  let geo_file = direction?.features?.[0].properties?.geojson_filename || "";


  const [routeData, setRouteData] = useState(null);
  useEffect(() => {
    const GetRouteJSON = async function () {
      let type = "transit";
      let deconded = geo_file?.replace(/\+/g, "%2B");
      let finalUrl =
        type === "transit"
          ? deconded+"&f=json"
          : deconded.replace(/_transit/, `_driving&f=json`);
      const result = await getDirectionDetailsTransitOrDrivingFunction(finalUrl);
    
    };

    GetRouteJSON();

    return () => {
      setRouteData(null);
    };
  }, [geo_file]); // eslint-disable-line
  const intialData = [
    { label: "Driving", value: "driving" },
    { label: "Walking", value: "walking" },
  ];
  const [filter, setFilter] = useState([
    { label: "Walking", value: "walking" },
  ]);
  return (
    <Wrapper>
      <p className="t18-semibold">Summary </p>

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
          <p> {`Saved ${Co2_details?.co2e_saved?.text}` || ""}</p>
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
            {`Saved ${Co2_details?.cost_savings?.text
              .replace(/^-/, "")
              .trim()}` || ""}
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
      <br />
      <p className="t14-bold">Trip detail</p>

      {console.log(direction)}
      {direction &&
        direction.features.map((val, index) => {
          return (
            <TravelDetailWrapper key={index}>
              <p>{val?.properties?.html_instructions || ""}</p>
              <p>{val?.properties?.travel_mode}</p>
            </TravelDetailWrapper>
          );
        })}
    </Wrapper>
  );
};

export default Summary;
