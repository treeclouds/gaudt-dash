import Image from "next/image";
import React from "react";

export const Monitor = () => {
  return (
    <div className="container">
      <div className="row">
        <div className="col-10 fw-bold fs-6">Top Congested Road</div>
        <div className="col">
          <Image
            alt="/icons/options.svg"
            src={"/icons/options.svg"}
            width={20}
            height={20}
          />
        </div>
      </div>
      <div className="mt-3 ">
        <table className="table table-bordered">
          <thead className="table-light">
            <tr>
              <td>Pos</td>
              <td>Street Name</td>
              <td>Per Hour</td>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                1{" "}
                <span className="text-success ms-2" style={{ fontSize: 10 }}>
                  <Image
                    alt={"/icons/upgreen.svg"}
                    src={"/icons/upgreen.svg"}
                    width={10}
                    height={10}
                  />
                  1
                </span>
              </td>
              <td>Kalideres</td>
              <td>20.000 KM</td>
            </tr>
            <tr>
              <td>
                2{" "}
                <span className="text-danger ms-2" style={{ fontSize: 10 }}>
                  <Image
                    alt={"/icons/downred.svg"}
                    src={"/icons/downred.svg"}
                    width={10}
                    height={10}
                  />
                  2
                </span>
              </td>
              <td>Kalideres</td>
              <td>20.000 KM</td>
            </tr>
          </tbody>
        </table>
        <div className="d-flex justify-content-between">
          <div className="border px-1 fw-bolder">{"<"}</div>
          <div>
            Show <span className="fw-bolder">5 from 10</span>
          </div>
          <div className="border px-1 fw-bolder">{">"}</div>
        </div>
      </div>
    </div>
  );
};
