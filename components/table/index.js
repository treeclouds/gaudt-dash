import Image from "next/image"
import styles from "./table.module.css"
import { useEffect, useState } from "react"
export const Table = ({ headers, data, page, setPage, totalPage, rowPage }) => {
  const [tempData, setTempData] = useState([])
  useEffect(() => {
    setTempData(data.slice(0, 5))
    console.log("DATA as", data)
  }, [data])

  function handleChangePage(_currentPage) {
    setPage(_currentPage)
    setTempData(data.slice((_currentPage-1)*rowPage, _currentPage*rowPage))
    console.log("DATA", tempData)
  }

  return (
    <div style={{ width: "100%" }}>
      <table className={`table table-borderless ${styles.box}`}>
        <thead>
          <tr>
            {headers.map((header, index) => (
              <td
                className={`${styles.head} ${
                  index === 2 ? styles.lastHeader : null
                }`}
                style={{
                  width: header.width,
                }}
                key={index}
              >
                {header.name}
              </td>
            ))}
          </tr>
        </thead>
        <tbody>
          {tempData !== undefined ? (
            tempData.map((item, index) => (
              <tr
                key={index}
                style={{ fontSize: "12px" }}
                className={`${index != data.length - 1 ? styles.test : null}`}
              >
                <td>
                  {item.rank}
                  <span className="text-success ms-2" style={{ fontSize: 10 }}>
                    <Image
                      style={{ marginRight: "3px" }}
                      alt={
                        item.status == "up"
                          ? "/icons/upgreen.svg"
                          : "/icons/downred.svg"
                      }
                      src={
                        item.status == "up"
                          ? "/icons/upgreen.svg"
                          : "/icons/downred.svg"
                      }
                      width={8}
                      height={8}
                    />
                    {item.rank_change}
                  </span>
                </td>
                <td>{item.streetName}</td>
                <td style={{ textAlign: "right" }}>{item.perHour} KM</td>
              </tr>
            ))
          ) : (
            <tr>no data</tr>
          )}
        </tbody>
      </table>
      <div className="d-flex justify-content-between">
        {page > 1 ? (
          <div
            onClick={() => {handleChangePage(page - 1)}}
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
            onClick={() => {handleChangePage(page + 1)}}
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
  )
}
