import React, { useState } from "react";
import Image from "next/image";
import NavItem from "../../../../../components/navitem/index";
import { DateRange } from "../../../../../components/input/daterange";


export const Trend = () => {
  // Hook current position
  const [pos, setPos] = useState(1);
  // Static Variable
  const dataNav = ["Speed", "Volume", "Cost"];

  return (
    <div className="container">
      <div className="row">
        <div className="col-10 fw-bold">Conegestion Trend</div>
        <div className="col">
          <Image
            alt="/icons/options.svg"
            src={"/icons/options.svg"}
            width={20}
            height={20}
          />
        </div>
      </div>
      <div className="row fw-bold">
        {dataNav.map((item, index) => (
          <div className="col" key={index} onClick={() => setPos(index)}>
            {index === pos ? (
              <div className="col">
                <NavItem item={item} active={true} />
              </div>
            ) : (
              <div className="col">
                <NavItem item={item} active={false} />
              </div>
            )}
          </div>
        ))}
      </div>
    
      <div className="row mt-4">
        <DateRange/>
      </div>
    </div>
  );
};
