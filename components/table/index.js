import Image from "next/image";
import styles from "./table.module.css";
import { useEffect, useState } from "react";
export const Table = ({ headers, data, page, setPage, totalPage, rowPage }) => {
  const [tempData, setTempData] = useState([]);
  useEffect(() => {
    setTempData(data.slice(0, 5));
    console.log("DATA as", data);
  }, [data]);

  function handleChangePage(_currentPage) {
    setPage(_currentPage);
    setTempData(
      data.slice((_currentPage - 1) * rowPage, _currentPage * rowPage)
    );
    console.log("DATA", tempData);
  }

  return (
    <div style={{ width: "100%" }}>
      <div className={`${styles.table}`}>
        <div className={`${styles.header}`}>
          {headers.map((header, index) => (
            <div
              className={`${styles.col}`}
              style={{
                width: header.width,
                textAlign: header.textAlign,
              }}
              key={index}
            >
              {header.name}
            </div>
          ))}
        </div>
        <div className={`${styles.dataTable}`}>
          {tempData.map((item, index) => (
            <div className={`${index === tempData.length - 1 ? styles.lastRowData : styles.rowData}`} key={index}>
              <div
                className={`${styles.colRank}`}
                style={{
                  width: headers[0].width,
                }}
              >
                <div className={`${styles.textRank}`}>{item.rank}</div>
                <span className={`${styles.params}`} style={{ fontSize: 10 }}>
                  {console.log("STATUS", item.status)}
                  {item.status === "down" ? (
                    <>
                      <Image
                        alt={"/icons/downred.svg"}
                        src={"/icons/downred.svg"}
                        width={6}
                        height={6}
                      />
                      <div className={`${styles.textdown}`}>
                        {item.rank_change}
                      </div>
                    </>
                  ) : item.status === "up" ? (
                    <>
                      <Image
                        style={{ marginRight: "3px" }}
                        alt={"/icons/upgreen.svg"}
                        src={"/icons/upgreen.svg"}
                        width={6}
                        height={6}
                      />
                      <div className={`${styles.textup}`}>
                        {item.rank_change}
                      </div>
                    </>
                  ) : (
                    <div className={`${styles.icon}`}>
                      <Image
                        alt={"/icons/neutral.svg"}
                        src={"/icons/neutral.svg"}
                        width={6}
                        height={6}
                      />
                    </div>
                  )}
                </span>
              </div>
              <div
                className={`${styles.colStreet}`}
                style={{
                  width: headers[1].width,
                }}
              >
                {item.streetName}
              </div>
              <div
                className={`${styles.colPerHour}`}
                style={{
                  width: headers[2].width,
                }}
              >
                {item.perHour} KM
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={`${styles.footer}`}>
        {page > 1 ? (
          <div
            onClick={() => {
              handleChangePage(page - 1);
            }}
            className={`${styles.btnPrev}`}
          >
            <Image
              alt="/icons/leftActive.svg"
              src={"/icons/leftActive.svg"}
              width={5}
              height={8}
            />
          </div>
        ) : (
          <div className={`${styles.btnPrevDisabled}`}>
            <Image
              alt="/icons/leftDisabled.svg"
              src={"/icons/leftDisabled.svg"}
              width={5}
              height={8}
            />
          </div>
        )}

        <div className={`${styles.boxFooter}`}>
          {[...Array(totalPage)].map((item, index) => (
            <div key={index}>
              {index + 1 === page ? (
                <span
                  className={`${styles.btnFooterActive} fw-bolder`}
                  key={item}
                >
                  {index + 1}
                </span>
              ) : (
                <span
                  className={`${styles.btnFooter} fw-bolder`}
                  key={item}
                  onClick={() => {
                    handleChangePage(index + 1);
                  }}
                >
                  {index + 1}
                </span>
              )}
            </div>
          ))}
        </div>
        {page < totalPage ? (
          <div
            onClick={() => {
              handleChangePage(page + 1);
            }}
            className={`${styles.btnPrev}`}
          >
            <Image
              alt="/icons/rightActive.svg"
              src={"/icons/rightActive.svg"}
              width={5}
              height={8}
            />
          </div>
        ) : (
          <div className={`${styles.btnPrevDisabled}`}>
            <Image
              alt="/icons/rightDisabled.svg"
              src={"/icons/rightDisabled.svg"}
              width={5}
              height={8}
            />
          </div>
        )}
      </div>
    </div>
  );
};
