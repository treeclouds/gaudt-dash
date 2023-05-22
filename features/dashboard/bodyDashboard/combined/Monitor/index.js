import Image from "next/image";
import React, { useState } from "react";
import { MonitorTable } from "../../../../../dummy/monitorTable";
import TraficBox from "../../../../../components/input/TraficBox/index";
import style from "./monitor.module.css";

export const Monitor = () => {
  const [page, setpage] = useState(1);
  const data = MonitorTable(page);
  const congation = (con) => {
    if (con == "title"){
      const title2 = ["Titlepne","titletwo",'three']
      return title2
    }
    else if (con == "number") {
      const numver2 = ["25","7857",'3354']
      return numver2
    }
    else{
      const descb2 = ["test is no one", "test no two","test no twii"]
      return descb2
    }
  }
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
      <div className="mt-5 ">

        {congation().map((item,index) => (
          <TraficBox Title={congation('title')[index]} data={congation('number')[index]} desc={congation()[index]}/>
        ))}
      </div>
    </div>
  );
};
