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
  var fonttitle;
  var fontnumver;
  var fontdecs;
  if (user != "B") {
    paramcol = "col";
    fonttitle = "16px"
    fontnumver = "30px"
    fontdecs = "14px"
  }
  else{
    fonttitle = "14px"
    fontnumver = "18px"
    fontdecs = "12px"
  }
  return (
    <div className={`${paramcol}`}>
      <div className="border rounded py-2 ">
        <div
          className={`w-100 ms-3 mt-1 fw-bold title `}
          style={{ color: colorte, fontSize: fonttitle }}
        >
          <span className="fw-bolder">{Title}</span>
        </div>
        <div
          className={`w-100 ms-3 mt-1 fw-bold d-flex align-items-center ${style.box}`}
          style={{ fontSize: fontnumver }}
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

        <div className={`w-90 ms-3 mt-1  `} style={{ fontSize: fontdecs }}>
          {desc}
        </div>
      </div>
    </div>
  );
};

export default TraficBox;
