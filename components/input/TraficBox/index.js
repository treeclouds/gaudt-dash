import style from "./TraficBox.module.css";
import Image from "next/image";
import {UpIcon} from "./UpIcon/UpIcon"
export const TraficBox = (
  { Title, data, desc = null, user, colorte = null,icon = "/icons/monitorActive.svg",upicon }
) => {
  if (colorte) {
    colorte = colorte;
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
          className={`w-100 ms-3 mt-1 fw-bold d-flex align-items-center ${style.box}`}
          style={{ fontSize: "18px" }}
        >
          {data}
          {upicon == "true" ? (
            <UpIcon/>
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
