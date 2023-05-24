import Image from "next/image";
import React, { useState } from "react";
import { MonitorTable } from "../../../../../../dummy/monitorTable";
export const CongesTable = () => {
  const [page, setpage] = useState(1);
  const data = MonitorTable(page);
  return (
    <>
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
              {data != undefined ? (
                data.map((data, index) => (
                  <tr key={index}>
                    <td>
                      {index}
                      <span
                        className="text-success ms-2"
                        style={{ fontSize: 10 }}
                      >
                        <Image
                          alt={
                            data.status == "up"
                              ? "/icons/upgreen.svg"
                              : "/icons/downred.svg"
                          }
                          src={
                            data.status == "up"
                              ? "/icons/upgreen.svg"
                              : "/icons/downred.svg"
                          }
                          width={10}
                          height={10}
                        />
                        1
                      </span>
                    </td>
                    <td>Kalideres</td>
                    <td>20.000 KM</td>
                  </tr>
                ))
              ) : (
                <tr>no data</tr>
              )}
            </tbody>
          </table>
          <div className="d-flex justify-content-between">
            <div onClick={() => setpage(1)} className="border px-1 fw-bolder">
              {"<"}
            </div>
            <div>
              Show{" "}
              <span className="fw-bolder">
                {page == 1 ? <>1-5 from 10</> : <>6-10 from 10</>}
              </span>
            </div>
            <div onClick={() => setpage(2)} className="border px-1 fw-bolder">
              {">"}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
