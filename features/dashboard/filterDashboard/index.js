import Image from "next/image";
import React from "react";

export const FilterDashboard = () => {
  return (
    <div className="border-bottom py-3 ps-3 pe-0  d-flex justify-content-between ">
      <div className="d-flex justify-content-between">
        <div className="me-3 my-2">Data Layer</div>
        <div className="me-1 border rounded shadow-sm p-2 px-3 pt-1">
          <div className="d-flex  justify-content-center align-items-center mt-1">
            <Image
              alt="/icons/menu.svg"
              src={"/icons/location.png"}
              width={15}
              height={20}
              style={{ marginRight: 3 }}
            />
            DKI Jakarta Area, All Road
          </div>
        </div>
        <div className="me-1 border rounded shadow-sm  px-2">
          <div
            className="d-flex  justify-content-center "
            style={{ fontSize: 24 }}
          >
            +
          </div>
        </div>
      </div>
      <div className="me-3 my-2">
        <span className="fw-bolder">26 roads selected</span> in Jakarta Area
      </div>
    </div>
  );
};
