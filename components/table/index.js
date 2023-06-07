import Image from "next/image";
import styles from "./table.module.css";
export const Table = ({ headers, data, page, setPage }) => {
  return (
    <div style={{ width: "100%" }}>
      <table className={`table table-borderless ${styles.box}`}>
        <thead>
          <tr>
            {headers.map((header, index) => (
              <td
                className={`${styles.head}`}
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
          {data != undefined ? (
            data.map((item, index) => (
              <tr
                key={index}
                className={`${index != data.length - 1 ? styles.test : null}`}
              >
                <td>
                  {index}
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
                    1
                  </span>
                </td>
                <td>{item.streetName}</td>
                <td>{item.perHour}</td>
              </tr>
            ))
          ) : (
            <tr>no data</tr>
          )}
        </tbody>
      </table>
      <div className="d-flex justify-content-between">
        <div onClick={() => setPage(1)} className="border px-1 fw-bolder">
          {"<"}
        </div>
        <div className={`${styles.boxFooter}`}>
          {data.map((item, index) => (
            <span className={`${styles.btnFooter} fw-bolder`} key={index}>
              {index + 1}
            </span>
          ))}
        </div>
        <div onClick={() => setPage(2)} className="border px-1 fw-bolder">
          {">"}
        </div>
      </div>
    </div>
  );
};
