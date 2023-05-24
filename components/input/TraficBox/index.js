import style from "./TraficBox.module.css";
import Image from "next/image";
export const TraficBox = (
  { Title, data, desc = null, user, colorte = null,icon = "/icons/monitorActive.svg" }
) => {
  if (colorte) {
    colorte = "#12B76A";
  } else {
    colorte = "#6C63F0";
  }
  var paramcol;
  if (user != "B") {
    paramcol = "col";
  }
  return (
    <div className={`${paramcol}`}>
      <div className="border rounded py-2 ">
        <div
          className={`w-100 ms-3 mt-1 fw-bold title `}
          style={{ color: colorte, fontSize: "14px" }}
        >
          <Image
            alt={`${icon}`}
            src={`${icon}`}
            className={`${style.blue} me-1`}
            width={16}
            height={12}
          />
          <span className="fw-bolder">{Title}</span>
        </div>
        <div
          className={`w-100 ms-3 mt-1 fw-bold incmod ${style.box}`}
          style={{ fontSize: "18px" }}
        >
          {data}
          {colorte == true ? (
            <span
              className="ms-1"
              style={{
                fontSize: "12px",
                background: "#FEF3F2",
                fontWeight: "normal",
              }}
            >
              +40
              <Image
                className="border imageinc"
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
            </span>
          ) : "" ? (
            ""
          ) : (
            ""
          )}
        </div>

        <div className={`w-90 ms-3 mt-1  `} style={{ fontSize: "12px" }}>
          {desc}
        </div>
      </div>
    </div>
  );
};

export default TraficBox;
