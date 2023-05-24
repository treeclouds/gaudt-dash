import Image from "next/image";
import React, { useState } from "react";
import { MonitorTable } from "../../../../../dummy/monitorTable";
import TraficBox from "../../../../../components/input/TraficBox/index";
import style from "./monitor.module.css";
import { DropDown } from "../../../../../components/input/dropDown";
export const Monitor = () => {
  const [page, setpage] = useState(1);
  const data = MonitorTable(page);
  const congation = (con) => {
    if (con == "title") {
      const title2 = ["Median Income", "Total Congested Cost"];
      return title2;
    } else if (con == "number") {
      const numver2 = ["256", "Rp601,487,373"];
      return numver2;
    } else {
      const descb2 = ["From Feb 20, 2022 - May 20, 2022", "Time: Day"];
      return descb2;
    }
  };
  const speed = (con) => {
    if (con == "title") {
      const title2 = ["Traffic"];
      return title2;
    } else if (con == "number") {
      const numver2 = ["25,2%"];
      return numver2;
    } else {
      const descb2 = [
        "Traffic congestion or other road obstacles causing delays.",
      ];
      return descb2;
    }
  };
  const SpeedTrafficBreakdown = (con) => {
    if (con == "title") {
      const title2 = ["Current Average Inbound Speed", "Free Flow Speed"];
      return title2;
    } else if (con == "number") {
      const numver2 = ["20,6 KM", "25,2 KM"];
      return numver2;
    } else {
      const descb2 = ["Per Hour", "Per Hour"];
      return descb2;
    }
  };
  const Volume = (con) => {
    if (con == "title") {
      const title2 = ["V/C Ratio"];
      return title2;
    } else if (con == "number") {
      const numver2 = ["0,96"];
      return numver2;
    } else {
      const descb2 = ["V/C Ratio ideal is less than 0,85"];
      return descb2;
    }
  };
  const VCRatioBreakdown = (con) => {
    if (con == "title") {
      const title2 = ["V/C Total Volume Vehicle","Total Volume Inbound","Total Volume Outbond","Maximum Road Capacity"];
      return title2;
    } else if (con == "number") {
      const numver2 = ["0,252,0 M","121,4 M","130,5 M","25,2%"];
      return numver2;
    }
    else{}
  };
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
      <div className=" container mt-1 overflow-auto " style={{ height: "40vh" }}>
        <div className={` mt-3  ${style.box}`}>
          <div className="fw-bold">Congestion Now</div>
          <div className="mt-3">
            {congation().map((item, index) => (
              <TraficBox
                Title={congation("title")[index]}
                data={congation("number")[index]}
                desc={congation()[index]}
              />
            ))}
          </div>
        </div>
        <div className={` mt-3  ${style.box}`}>
          
          <div className="fw-bold">Speed</div>
          <div className="mt-3">
            {speed().map((item, index) => (
              <TraficBox
                Title={speed("title")[index]}
                data={speed("number")[index]}
                desc={speed()[index]}
              />
            ))}
          </div>
        </div>
        <div className={` mt-3  ${style.box}`}>
          <div className="fw-bold">Speed Trafic Breakdown</div>
          <div className="col-12 ms-3 mt-2 mb-2">
            <DropDown name="inbound" />
          </div>
          <div className="mt-3">
            {SpeedTrafficBreakdown().map((item, index) => (
              <TraficBox
                Title={SpeedTrafficBreakdown("title")[index]}
                data={SpeedTrafficBreakdown("number")[index]}
                desc={SpeedTrafficBreakdown()[index]}
              />
            ))}
          </div>
        </div>
        <div className={` mt-3  ${style.box}`}>
          <div className="fw-bold">Volume</div>
          <div className="mt-3">
            {Volume().map((item, index) => (
              <TraficBox
                Title={Volume("title")[index]}
                data={Volume("number")[index]}
                desc={Volume()[index]}
              />
            ))}
          </div>
        </div>
        <div className={` mt-3  ${style.box}`}>
          <div className="fw-bold">VCRatioBreakdown</div>
          <div className="mt-3">
            {VCRatioBreakdown("title").map((item, index) => (
              <TraficBox
                Title={VCRatioBreakdown("title")[index]}
                data={VCRatioBreakdown("number")[index]}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
